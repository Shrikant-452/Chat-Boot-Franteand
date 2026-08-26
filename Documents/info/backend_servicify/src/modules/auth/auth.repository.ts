import { eq } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { users } from '../../db/schema.js';

export const authRepository = {
  async findUserByPhone(phone: string) {
    const rows = await db.select().from(users).where(eq(users.phone, phone)).limit(1);
    return rows[0] ?? null;
  },

  async createUser(phone: string) {
    const rows = await db.insert(users).values({ phone }).returning();
    return rows[0];
  },

  async findOrCreateByPhone(phone: string): Promise<{ user: typeof users.$inferSelect; isNew: boolean }> {
    const existing = await this.findUserByPhone(phone);
    if (existing) return { user: existing, isNew: false };
    const created = await this.createUser(phone);
    return { user: created, isNew: true };
  },
};
