import { AppError } from '../../utils/app-error.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { ratingsRepository } from './ratings.repository.js';
import { bookingService } from '../booking/booking.service.js';

export const ratingsService = {
  async rate(bookingId: string, actor: { id: string; role: 'user' | 'provider' }, stars: number, comment?: string) {
    const booking = await bookingService.getById(bookingId);
    if (!['completed', 'paid', 'closed'].includes(booking.status)) {
      throw new AppError('VALIDATION_ERROR', 'You can only rate a booking after service is completed');
    }

    const ratedBy = actor.role === 'user' ? 'customer' : 'provider';
    const existing = await ratingsRepository.findExisting(bookingId, ratedBy);
    if (existing) throw new AppError('VALIDATION_ERROR', 'You have already rated this booking');

    let raterId: string;
    let rateeId: string;
    if (actor.role === 'user') {
      if (booking.userId !== actor.id) throw new AppError('FORBIDDEN_OWNERSHIP', 'This booking is not yours');
      raterId = actor.id;
      rateeId = booking.providerId!;
    } else {
      if (booking.providerId !== actor.id) throw new AppError('FORBIDDEN_OWNERSHIP', 'This booking is not assigned to you');
      raterId = actor.id;
      rateeId = booking.userId;
    }

    const rating = await ratingsRepository.create({ bookingId, ratedBy, raterId, rateeId, stars, comment });

    if (ratedBy === 'customer') {
      await ratingsRepository.recomputeProviderRating(rateeId);
    }

    await writeAuditLog({
      actorId: actor.id,
      actorRole: actor.role,
      action: 'rating.created',
      entityType: 'booking',
      entityId: bookingId,
      after: { stars, rated_by: ratedBy },
    });

    return rating;
  },
};
