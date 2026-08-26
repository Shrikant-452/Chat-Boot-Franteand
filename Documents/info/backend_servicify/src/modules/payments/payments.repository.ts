import { eq } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { payments, bookings } from '../../db/schema.js';

export const paymentsRepository = {
  async findByIdempotencyKey(key: string) {
    const rows = await db.select().from(payments).where(eq(payments.idempotencyKey, key)).limit(1);
    return rows[0] ?? null;
  },

  async create(values: typeof payments.$inferInsert) {
    const rows = await db.insert(payments).values(values).returning();
    return rows[0];
  },

  async findByGatewayOrderId(orderId: string) {
    const rows = await db.select().from(payments).where(eq(payments.gatewayOrderId, orderId)).limit(1);
    return rows[0] ?? null;
  },

  async markPaid(paymentId: string, gatewayPaymentId: string) {
    const rows = await db
      .update(payments)
      .set({ status: 'paid', gatewayPaymentId, webhookVerified: true })
      .where(eq(payments.id, paymentId))
      .returning();
    return rows[0];
  },

  async findBookingById(bookingId: string) {
    const rows = await db.select().from(bookings).where(eq(bookings.id, bookingId)).limit(1);
    return rows[0] ?? null;
  },
};
