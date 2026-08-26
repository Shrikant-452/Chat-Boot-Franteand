import { haversineKm } from './geohash.util.js';

const GEOFENCE_RADIUS_KM = 0.3; // ~300m tolerance around the booking address

export function isWithinGeofence(
  bookingLat: number,
  bookingLng: number,
  providerLat: number,
  providerLng: number,
  radiusKm: number = GEOFENCE_RADIUS_KM
): boolean {
  return haversineKm(bookingLat, bookingLng, providerLat, providerLng) <= radiusKm;
}
