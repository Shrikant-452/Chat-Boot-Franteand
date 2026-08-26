import ngeohash from 'ngeohash';

const PRECISION = 9; // matches varchar(12) columns comfortably, ~5m cells

export function encodeGeohash(lat: number, lng: number): string {
  return ngeohash.encode(lat, lng, PRECISION);
}

export function geohashNeighbors(hash: string): string[] {
  return [hash, ...ngeohash.neighbors(hash)];
}

// Haversine distance in km — used to double-check candidates returned by the
// geohash-prefix query before trusting them for dispatch radius / geofencing.
export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
