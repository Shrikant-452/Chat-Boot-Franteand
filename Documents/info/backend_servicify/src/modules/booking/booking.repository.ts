import { and, eq, inArray, sql } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { bookings, bookingStateTransitions } from '../../db/schema.js';
import type { BookingStatus } from './booking.state-machine.js';

const ACTIVE_STATUSES: BookingStatus[] = [
  'created',
  'dispatching',
  'assigned',
  'accepted',
  'enroute',
  'arrived',
  'started',
];

export const bookingRepository = {
  async countActiveForUser(userId: string): Promise<number> {
    const rows = await db
      .select({ count: sql<number>`count(*)` })
      .from(bookings)
      .where(and(eq(bookings.userId, userId), inArray(bookings.status, ACTIVE_STATUSES)));
    return Number(rows[0]?.count ?? 0);
  },

  async findByIdempotencyKey(key: string) {
    const rows = await db.select().from(bookings).where(eq(bookings.idempotencyKey, key)).limit(1);
    return rows[0] ?? null;
  },

  async create(values: typeof bookings.$inferInsert) {
    const rows = await db.insert(bookings).values(values).returning();
    return rows[0];
  },

  async findById(id: string) {
    const rows = await db.select().from(bookings).where(eq(bookings.id, id)).limit(1);
    return rows[0] ?? null;
  },

  // THE single most important query in the whole backend (spec §21 A.5).
  // Atomically flips a `dispatching` booking to `assigned` for exactly one
  // provider — zero rows affected means the job was already taken.
  async atomicallyAssign(bookingId: string, providerId: string): Promise<boolean> {
    return db.transaction(async (tx) => {
      const rows = await tx
        .update(bookings)
        .set({ status: 'assigned', providerId, updatedAt: new Date() })
        .where(and(eq(bookings.id, bookingId), eq(bookings.status, 'dispatching')))
        .returning({ id: bookings.id });

      if (rows.length === 0) return false;

      await tx.insert(bookingStateTransitions).values({
        bookingId,
        fromStatus: 'dispatching',
        toStatus: 'assigned',
        changedBy: providerId,
        changedByRole: 'provider',
        reason: 'dispatch_accept',
      });
      return true;
    });
  },

  async transitionStatus(
    bookingId: string,
    fromStatus: BookingStatus,
    toStatus: BookingStatus,
    changedBy: string | undefined,
    changedByRole: string | undefined,
    reason?: string
  ): Promise<boolean> {
    return db.transaction(async (tx) => {
      const rows = await tx
        .update(bookings)
        .set({ status: toStatus, updatedAt: new Date() })
        .where(and(eq(bookings.id, bookingId), eq(bookings.status, fromStatus)))
        .returning({ id: bookings.id });

      if (rows.length === 0) return false;

      await tx.insert(bookingStateTransitions).values({
        bookingId,
        fromStatus,
        toStatus,
        changedBy,
        changedByRole,
        reason,
      });
      return true;
    });
  },
};
