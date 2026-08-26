import { AppError } from '../../utils/app-error.util.js';
import { generateNumericOtp, hashOtp, verifyOtpHash } from '../../utils/otp.util.js';
import { isWithinGeofence } from '../../utils/geofence.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { serviceOtpRepository } from './service-otp.repository.js';
import { bookingService } from '../booking/booking.service.js';
import { dispatchRepository } from '../dispatch/dispatch.repository.js';
import { NotificationLogModel } from '../../db/mongo-models/index.js';

export const serviceOtpService = {
  // Generated once the provider has arrived — customer reads it out to the
  // provider in person as proof of physical presence (spec: OTP-gated service delivery).
  async generate(bookingId: string, actor: { id?: string; role?: string }) {
    const booking = await bookingService.getById(bookingId);
    if (booking.status !== 'arrived') {
      throw new AppError('VALIDATION_ERROR', 'OTP can only be generated once the provider has arrived');
    }

    const otp = generateNumericOtp(6);
    await serviceOtpRepository.store(bookingId, hashOtp(otp));

    // In production this goes out via SMS/push (notifications module); logged here
    // for the audit trail regardless of delivery channel.
    await NotificationLogModel.create({
      recipientId: booking.userId,
      channel: 'sms',
      template: 'service_otp',
      payload: { booking_id: bookingId }, // OTP itself is never logged in plaintext
      status: 'sent',
      ts: new Date(),
    });

    await writeAuditLog({
      actorId: actor.id,
      actorRole: actor.role,
      action: 'service_otp.generated',
      entityType: 'booking',
      entityId: bookingId,
    });

    return { message: 'OTP sent to customer', retry_after_seconds: 30 };
  },

  async verify(bookingId: string, providerId: string, input: { otp: string; lat: number; lng: number }) {
    const booking = await bookingService.getById(bookingId);
    if (booking.status !== 'arrived') {
      throw new AppError('VALIDATION_ERROR', 'Booking is not awaiting service-start OTP');
    }
    if (booking.providerId !== providerId) {
      throw new AppError('FORBIDDEN_OWNERSHIP', 'This booking is not assigned to you');
    }

    const address = await dispatchRepository.findAddressById(booking.addressId);
    if (!address) throw new AppError('NOT_FOUND', 'Booking address not found');

    if (!isWithinGeofence(address.lat, address.lng, input.lat, input.lng)) {
      throw new AppError('GEOFENCE_MISMATCH', 'You must be at the customer location to start the service');
    }

    const remaining = await serviceOtpRepository.remainingAttempts(bookingId);
    if (remaining <= 0) {
      throw new AppError('OTP_INVALID', 'Too many incorrect attempts, ask the customer to regenerate the OTP');
    }

    const storedHash = await serviceOtpRepository.get(bookingId);
    if (!storedHash) throw new AppError('OTP_EXPIRED', 'OTP expired, please regenerate');

    if (!verifyOtpHash(input.otp, storedHash)) {
      const attempts = await serviceOtpRepository.incrementAttempts(bookingId);
      throw new AppError('OTP_INVALID', 'Incorrect OTP', { attempts_remaining: serviceOtpRepository.maxAttempts - attempts });
    }

    await serviceOtpRepository.clear(bookingId);

    const updated = await bookingService.transition(bookingId, 'started', { id: providerId, role: 'provider' }, 'service_otp_verified');

    return updated;
  },
};
