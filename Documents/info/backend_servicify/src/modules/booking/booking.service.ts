import { v4 as uuidv4 } from 'uuid';
import { AppError } from '../../utils/app-error.util.js';
import { verifyQuoteToken } from '../../utils/quote-token.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { env } from '../../config/env.js';
import { bookingRepository } from './booking.repository.js';
import { enqueueDispatchWave1 } from '../../jobs/dispatch-wave.worker.js';
import { enqueueBookingHardTimeout } from '../../jobs/booking-timeout.worker.js';
import { scheduleBookingReminder } from '../../jobs/reminder.worker.js';
import type { CreateBookingInput, CancelBookingInput } from './booking.validator.js';
import type { BookingStatus } from './booking.state-machine.js';
import { canTransition } from './booking.state-machine.js';

export const bookingService = {
  async create(userId: string, idempotencyKey: string, input: CreateBookingInput) {
    // Idempotency-Key replay is also handled by the global middleware, but we
    // additionally guard here since idempotency_key is a DB-level unique
    // constraint — belt and suspenders against races between two app pods.
    const existing = await bookingRepository.findByIdempotencyKey(idempotencyKey);
    if (existing) return existing;

    const activeCount = await bookingRepository.countActiveForUser(userId);
    if (activeCount >= env.MAX_ACTIVE_BOOKINGS_PER_USER) {
      throw new AppError('MAX_ACTIVE_BOOKINGS', `You already have ${env.MAX_ACTIVE_BOOKINGS_PER_USER} active bookings.`);
    }

    let quote;
    try {
      quote = verifyQuoteToken(input.quote_token);
    } catch {
      throw new AppError('QUOTE_EXPIRED', 'Price quote expired or invalid, please re-fetch the estimate');
    }

    if (quote.category_id !== input.category_id || quote.address_id !== input.address_id) {
      throw new AppError('QUOTE_EXPIRED', 'Quote does not match this category/address, please re-fetch the estimate');
    }

    const booking = await bookingRepository.create({
      userId,
      categoryId: input.category_id,
      addressId: input.address_id,
      status: 'dispatching', // booking creation immediately kicks off dispatch
      scheduledAt: input.scheduled_at ? new Date(input.scheduled_at) : null,
      basePricePaise: quote.base_price_paise,
      surgeMultiplier: quote.surge_multiplier.toString(),
      convenienceFeePaise: quote.convenience_fee_paise,
      gstPaise: quote.gst_paise,
      discountPaise: quote.discount_paise,
      totalPricePaise: quote.total_price_paise,
      paymentMethod: input.payment_method,
      idempotencyKey,
    });

    await writeAuditLog({
      actorId: userId,
      actorRole: 'user',
      action: 'booking.created',
      entityType: 'booking',
      entityId: booking.id,
      after: { status: booking.status, total_price_paise: booking.totalPricePaise },
    });

    await enqueueDispatchWave1(booking.id);
    await enqueueBookingHardTimeout(booking.id);
    if (booking.scheduledAt) {
      await scheduleBookingReminder(booking.id, booking.scheduledAt);
    }

    return booking;
  },

  async getById(bookingId: string) {
    const booking = await bookingRepository.findById(bookingId);
    if (!booking) throw new AppError('NOT_FOUND', 'Booking not found');
    return booking;
  },

  // Generic guarded transition — used by tracking/service-otp/complaints modules
  // for enroute/arrived/started/completed/disputed etc.
  async transition(
    bookingId: string,
    toStatus: BookingStatus,
    actor: { id?: string; role?: string },
    reason?: string
  ) {
    const booking = await this.getById(bookingId);
    const fromStatus = booking.status as BookingStatus;

    if (!canTransition(fromStatus, toStatus)) {
      throw new AppError('VALIDATION_ERROR', `Cannot transition booking from ${fromStatus} to ${toStatus}`);
    }

    const applied = await bookingRepository.transitionStatus(bookingId, fromStatus, toStatus, actor.id, actor.role, reason);
    if (!applied) {
      throw new AppError('VALIDATION_ERROR', 'Booking status changed concurrently, please retry');
    }

    await writeAuditLog({
      actorId: actor.id,
      actorRole: actor.role,
      action: `booking.${toStatus}`,
      entityType: 'booking',
      entityId: bookingId,
      before: { status: fromStatus },
      after: { status: toStatus },
    });

    return this.getById(bookingId);
  },

  async cancel(bookingId: string, actor: { id?: string; role?: string }, input: CancelBookingInput) {
    const booking = await this.getById(bookingId);
    const fromStatus = booking.status as BookingStatus;

    // Cancellation fee applies once a provider has already accepted (spec §2.2 timing rule).
    const feeApplies = !['created', 'dispatching'].includes(fromStatus);
    const applied = await bookingRepository.transitionStatus(
      bookingId,
      fromStatus,
      'cancelled',
      actor.id,
      actor.role,
      input.reason
    );
    if (!applied) throw new AppError('VALIDATION_ERROR', 'Booking status changed concurrently, please retry');

    await writeAuditLog({
      actorId: actor.id,
      actorRole: actor.role,
      action: 'booking.cancelled',
      entityType: 'booking',
      entityId: bookingId,
      before: { status: fromStatus },
      after: { status: 'cancelled', fee_applied: feeApplies },
    });

    return { ...(await this.getById(bookingId)), cancellation_fee_paise: feeApplies ? env.CANCELLATION_FEE_PAISE : 0 };
  },

  newIdempotencyKey(): string {
    return uuidv4();
  },
};
