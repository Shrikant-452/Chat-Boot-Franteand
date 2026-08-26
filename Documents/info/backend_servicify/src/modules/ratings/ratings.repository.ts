import { and, eq, sql } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { ratings, providers } from '../../db/schema.js';

export const ratingsRepository = {
  async findExisting(bookingId: string, ratedBy: string) {
    const rows = await db.select().from(ratings).where(and(eq(ratings.bookingId, bookingId), eq(ratings.ratedBy, ratedBy))).limit(1);
    return rows[0] ?? null;
  },

  async create(values: typeof ratings.$inferInsert) {
    const rows = await db.insert(ratings).values(values).returning();
    return rows[0];
  },

  async recomputeProviderRating(providerId: string) {
    const result = await db
      .select({ avg: sql<number>`avg(${ratings.stars})`, count: sql<number>`count(*)` })
      .from(ratings)
      .where(and(eq(ratings.rateeId, providerId), eq(ratings.ratedBy, 'customer')));

    const avg = Number(result[0]?.avg ?? 0);
    const count = Number(result[0]?.count ?? 0);

    await db
      .update(providers)
      .set({ ratingAvg: avg.toFixed(2), ratingCount: count })
      .where(eq(providers.id, providerId));

    return { avg, count };
  },
};
