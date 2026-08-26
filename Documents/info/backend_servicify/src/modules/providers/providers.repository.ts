import { eq } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { providers } from '../../db/schema.js';

export const providersRepository = {
  async findByPhone(phone: string) {
    const rows = await db.select().from(providers).where(eq(providers.phone, phone)).limit(1);
    return rows[0] ?? null;
  },

  async findById(id: string) {
    const rows = await db.select().from(providers).where(eq(providers.id, id)).limit(1);
    return rows[0] ?? null;
  },

  async create(values: typeof providers.$inferInsert) {
    const rows = await db.insert(providers).values(values).returning();
    return rows[0];
  },

  async setOnlineStatus(providerId: string, status: 'online' | 'offline') {
    const rows = await db
      .update(providers)
      .set({ onlineStatus: status, lastActiveAt: new Date() })
      .where(eq(providers.id, providerId))
      .returning();
    return rows[0];
  },

  async updateStatus(providerId: string, status: string) {
    const rows = await db.update(providers).set({ status, updatedAt: new Date() }).where(eq(providers.id, providerId)).returning();
    return rows[0];
  },
};
