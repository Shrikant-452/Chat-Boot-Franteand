import { AppError } from '../../utils/app-error.util.js';
import { encodeGeohash, haversineKm } from '../../utils/geohash.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { env } from '../../config/env.js';
import { dispatchRepository } from './dispatch.repository.js';
import { bookingRepository } from '../booking/booking.repository.js';
import { pushJobOffer, notifyJobTaken } from '../../sockets/dispatch.gateway.js';

export const dispatchService = {
  // Manual dispatch (Phase-1 default per spec §20 step 7). Finds candidates in
  // the Wave-1 radius, logs the attempt, and pushes offers over the socket.
  // The BullMQ worker (jobs/dispatch-wave.worker.ts) escalates to Wave-2 /
  // staff after DISPATCH_ACCEPT_TIMEOUT_SECONDS with no accept.
  async runWave(bookingId: string, waveNumber: 1 | 2 = 1): Promise<{ candidatesNotified: number }> {
    const booking = await dispatchRepository.findBookingForDispatch(bookingId);
    if (!booking) throw new AppError('NOT_FOUND', 'Booking not found');
    if (booking.status !== 'dispatching') {
      return { candidatesNotified: 0 }; // already assigned/cancelled — nothing to do
    }

    const address = await dispatchRepository.findAddressById(booking.addressId);
    if (!address) throw new AppError('NOT_FOUND', 'Booking address not found');

    const radiusKm = waveNumber === 1 ? env.DISPATCH_WAVE1_RADIUS_KM : env.DISPATCH_WAVE2_RADIUS_KM;
    // Wave-2 uses a coarser (shorter) geohash prefix to widen the search cell.
    const prefixLength = waveNumber === 1 ? 6 : 5;
    const geohashPrefix = (address.geohash || encodeGeohash(address.lat, address.lng)).slice(0, prefixLength);

    const candidates = await dispatchRepository.findCandidateProviders(booking.categoryId, geohashPrefix, 30);
    const withinRadius = candidates.filter(
      (p) =>
        p.currentLat != null &&
        p.currentLng != null &&
        haversineKm(address.lat, address.lng, p.currentLat, p.currentLng) <= radiusKm
    );

    await dispatchRepository.logDispatchAttempt(
      bookingId,
      waveNumber,
      radiusKm,
      withinRadius.map((p) => p.id),
      withinRadius.length > 0 ? 'notified' : 'no_candidates'
    );

    pushJobOffer(
      withinRadius.map((p) => p.id),
      { booking_id: bookingId, category_id: booking.categoryId, total_price_paise: booking.totalPricePaise }
    );

    return { candidatesNotified: withinRadius.length };
  },

  // Spec §21 A.5 — the single most important endpoint in the backend.
  // Implementation: UPDATE bookings SET status='assigned', provider_id=$1
  // WHERE id=$2 AND status='dispatching' RETURNING id — zero rows = 409.
  async accept(bookingId: string, providerId: string) {
    const provider = await dispatchRepository.findProviderById(providerId);
    if (!provider) throw new AppError('NOT_FOUND', 'Provider not found');
    if (provider.status !== 'active') throw new AppError('FORBIDDEN_ROLE', 'Provider is not active');

    const won = await bookingRepository.atomicallyAssign(bookingId, providerId);

    if (!won) {
      throw new AppError('JOB_ALREADY_TAKEN', 'This job was just accepted by another provider.');
    }

    const booking = await bookingRepository.findById(bookingId);

    await writeAuditLog({
      actorId: providerId,
      actorRole: 'provider',
      action: 'dispatch.accepted',
      entityType: 'booking',
      entityId: bookingId,
      after: { status: 'assigned', provider_id: providerId },
    });

    // Best-effort: let the other providers who were offered this job know it's gone.
    const lastAttempt = await dispatchRepository.findLastDispatchAttempt(bookingId);
    const others = (lastAttempt?.providersNotified ?? []).filter((id: string) => id !== providerId);
    notifyJobTaken(others, bookingId);

    return booking;
  },
};
