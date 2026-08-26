import { and, eq, sql } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { providers, bookings, addresses } from '../../db/schema.js';
import { DispatchAttemptsLogModel } from '../../db/mongo-models/index.js';

export const dispatchRepository = {
  async findBookingForDispatch(bookingId: string) {
    const rows = await db.select().from(bookings).where(eq(bookings.id, bookingId)).limit(1);
    return rows[0] ?? null;
  },

  async findProviderById(providerId: string) {
    const rows = await db.select().from(providers).where(eq(providers.id, providerId)).limit(1);
    return rows[0] ?? null;
  },

  async findAddressById(addressId: string) {
    const rows = await db.select().from(addresses).where(eq(addresses.id, addressId)).limit(1);
    return rows[0] ?? null;
  },

  // Candidate providers online, serving this category, within a geohash-prefix
  // radius cell. Prefix match is a coarse filter — callers should re-check
  // with haversineKm before trusting "within radius".
  async findCandidateProviders(categoryPrefix: string, geohashPrefix: string, limit = 20) {
    return db
      .select()
      .from(providers)
      .where(
        and(
          eq(providers.onlineStatus, 'online'),
          eq(providers.status, 'active'),
          sql`${providers.currentGeohash} LIKE ${geohashPrefix + '%'}`,
          sql`${categoryPrefix} = ANY(${providers.categories})`
        )
      )
      .limit(limit);
  },

  async logDispatchAttempt(bookingId: string, waveNumber: number, radiusKm: number, providerIds: string[], outcome: string) {
    await DispatchAttemptsLogModel.create({
      bookingId,
      waveNumber,
      radiusKm,
      providersNotified: providerIds,
      outcome,
      ts: new Date(),
    });
  },

  async findLastDispatchAttempt(bookingId: string): Promise<{ providersNotified?: string[] } | null> {
    const doc = await DispatchAttemptsLogModel.findOne({ bookingId }).sort({ ts: -1 }).lean();
    return doc as { providersNotified?: string[] } | null;
  },
};
