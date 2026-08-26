import crypto from 'node:crypto';
import { v4 as uuidv4 } from 'uuid';
import { AppError } from '../../utils/app-error.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { env } from '../../config/env.js';
import { activePaymentProvider } from '../../config/razorpay.client.js';
import { redis } from '../../config/redis.client.js';
import { paymentsRepository } from './payments.repository.js';
import { bookingService } from '../booking/booking.service.js';
import { ledgerService } from '../payouts/ledger.service.js';

export const paymentsService = {
  async createOrder(userId: string, bookingId: string) {
    const booking = await paymentsRepository.findBookingById(bookingId);
    if (!booking) throw new AppError('NOT_FOUND', 'Booking not found');
    if (booking.userId !== userId) throw new AppError('FORBIDDEN_OWNERSHIP', 'This booking is not yours');
    if (booking.paymentMethod !== 'online') throw new AppError('VALIDATION_ERROR', 'This booking is not set for online payment');

    const idempotencyKey = uuidv4();
    const { orderId } = await activePaymentProvider.createOrder(booking.totalPricePaise, bookingId);

    const payment = await paymentsRepository.create({
      bookingId,
      gatewayOrderId: orderId,
      amountPaise: booking.totalPricePaise,
      status: 'created',
      idempotencyKey,
    });

    return {
      payment_id: payment.id,
      gateway_order_id: orderId,
      amount_paise: booking.totalPricePaise,
      currency: 'INR',
      key_id: env.RAZORPAY_KEY_ID,
    };
  },

  // Spec A.6 — verify HMAC with crypto.timingSafeEqual, dedupe on gateway
  // event id (never trust a webhook you haven't independently verified).
  async handleWebhook(rawBody: string, signature: string, eventId: string) {
    if (env.PAYMENTS_ENABLED) {
      const expected = crypto.createHmac('sha256', env.RAZORPAY_WEBHOOK_SECRET).update(rawBody).digest('hex');
      const expectedBuf = Buffer.from(expected);
      const signatureBuf = Buffer.from(signature || '');

      if (expectedBuf.length !== signatureBuf.length || !crypto.timingSafeEqual(expectedBuf, signatureBuf)) {
        throw new AppError('VALIDATION_ERROR', 'Invalid webhook signature');
      }
    }
    // PAYMENTS_ENABLED=false (mock mode): skip real HMAC verification since
    // there's no real gateway/secret in local testing — see activePaymentProvider.

    const dedupeKey = `webhook:razorpay:${eventId}`;
    const firstSeen = await redis.set(dedupeKey, '1', 'EX', 60 * 60 * 24, 'NX');
    if (!firstSeen) {
      return { deduped: true }; // already processed this exact event
    }

    const event = JSON.parse(rawBody) as {
      event: string;
      payload: { payment: { entity: { id: string; order_id: string; status: string } } };
    };

    if (event.event !== 'payment.captured') return { ignored: true };

    const entity = event.payload.payment.entity;
    const payment = await paymentsRepository.findByGatewayOrderId(entity.order_id);
    if (!payment) throw new AppError('NOT_FOUND', 'Payment record not found for this order');

    await paymentsRepository.markPaid(payment.id, entity.id);
    await bookingService.transition(payment.bookingId, 'paid', { role: 'system' }, 'payment_webhook_captured');
    await ledgerService.creditProviderForBooking(payment.bookingId);

    await writeAuditLog({
      actorRole: 'system',
      action: 'payment.captured',
      entityType: 'payment',
      entityId: payment.id,
      after: { status: 'paid', gateway_payment_id: entity.id },
    });

    return { processed: true };
  },
};
