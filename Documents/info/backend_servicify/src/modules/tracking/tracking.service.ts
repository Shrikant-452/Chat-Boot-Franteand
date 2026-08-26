import { AppError } from '../../utils/app-error.util.js';
import { isWithinGeofence } from '../../utils/geofence.util.js';
import { bookingService } from '../booking/booking.service.js';
import { dispatchRepository } from '../dispatch/dispatch.repository.js';
import { LocationPingModel } from '../../db/mongo-models/index.js';

export const trackingService = {
  async markEnroute(bookingId: string, providerId: string) {
    const booking = await bookingService.getById(bookingId);
    if (booking.providerId !== providerId) throw new AppError('FORBIDDEN_OWNERSHIP', 'This booking is not assigned to you');
    return bookingService.transition(bookingId, 'enroute', { id: providerId, role: 'provider' });
  },

  async markArrived(bookingId: string, providerId: string, lat: number, lng: number) {
    const booking = await bookingService.getById(bookingId);
    if (booking.providerId !== providerId) throw new AppError('FORBIDDEN_OWNERSHIP', 'This booking is not assigned to you');

    const address = await dispatchRepository.findAddressById(booking.addressId);
    if (!address) throw new AppError('NOT_FOUND', 'Booking address not found');

    if (!isWithinGeofence(address.lat, address.lng, lat, lng)) {
      throw new AppError('GEOFENCE_MISMATCH', 'You must be near the customer address to mark arrival');
    }

    return bookingService.transition(bookingId, 'arrived', { id: providerId, role: 'provider' });
  },

  // REST fallback for clients without a live socket connection.
  async ingestPing(bookingId: string, providerId: string, lat: number, lng: number) {
    await LocationPingModel.create({ bookingId, providerId, lat, lng, ts: new Date() });
  },

  async getRecentTrail(bookingId: string, limit = 50) {
    return LocationPingModel.find({ bookingId }).sort({ ts: -1 }).limit(limit).lean();
  },
};
