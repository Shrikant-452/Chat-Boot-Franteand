import { eq } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { payouts } from '../../db/schema.js';

export const payoutsRepository = {
  async create(values: typeof payouts.$inferInsert) {
    const rows = await db.insert(payouts).values(values).returning();
    return rows[0];
  },

  async findByIdempotencyKey(key: string) {
    const rows = await db.select().from(payouts).where(eq(payouts.idempotencyKey, key)).limit(1);
    return rows[0] ?? null;
  },

  async markCompleted(payoutId: string) {
    const rows = await db
      .update(payouts)
      .set({ status: 'completed', processedAt: new Date() })
      .where(eq(payouts.id, payoutId))
      .returning();
    return rows[0];
  },

  async listForProvider(providerId: string) {
    return db.select().from(payouts).where(eq(payouts.providerId, providerId));
  },
};
