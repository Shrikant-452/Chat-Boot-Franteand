import type { Server, Socket } from 'socket.io';
import { LocationPingModel } from '../db/mongo-models/index.js';
import { db } from '../config/postgres.client.js';
import { providers } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import { encodeGeohash } from '../utils/geohash.util.js';

interface PingPayload {
  bookingId: string;
  providerId: string;
  lat: number;
  lng: number;
  accuracy?: number;
  speed?: number;
}

export function registerTrackingGateway(io: Server): void {
  const namespace = io.of('/tracking');

  namespace.on('connection', (socket: Socket) => {
    // Customer app joins the room for a specific active booking to receive
    // live provider location; provider app joins to publish pings.
    socket.on('join_booking', (bookingId: string) => {
      socket.join(`booking:${bookingId}`);
    });

    socket.on('location_ping', async (payload: PingPayload) => {
      try {
        await LocationPingModel.create({
          bookingId: payload.bookingId,
          providerId: payload.providerId,
          lat: payload.lat,
          lng: payload.lng,
          accuracy: payload.accuracy,
          speed: payload.speed,
          ts: new Date(),
        });

        // Keep the provider's live position current for dispatch radius queries.
        await db
          .update(providers)
          .set({
            currentLat: payload.lat,
            currentLng: payload.lng,
            currentGeohash: encodeGeohash(payload.lat, payload.lng),
            lastActiveAt: new Date(),
          })
          .where(eq(providers.id, payload.providerId));

        namespace.to(`booking:${payload.bookingId}`).emit('provider_location', {
          lat: payload.lat,
          lng: payload.lng,
          ts: new Date().toISOString(),
        });
      } catch {
        // Location pings are high-volume and best-effort — never crash the
        // socket connection over one bad write.
      }
    });
  });
}
