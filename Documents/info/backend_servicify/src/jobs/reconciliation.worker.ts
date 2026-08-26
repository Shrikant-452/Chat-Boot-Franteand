import { Worker } from 'bullmq';
import { and, eq, lt } from 'drizzle-orm';
import { makeQueueConnection, reconciliationQueue } from './queues.js';
import { db } from '../config/postgres.client.js';
import { bookings, payments } from '../db/schema.js';
import { logger } from '../config/logger.js';

export function startReconciliationWorker(): Worker {
  const worker = new Worker(
    'reconciliation',
    async () => {
      // Flags bookings marked online-pay that are 'completed' for >1h with no
      // matching paid payment row — a drift signal for the finance/ops team,
      // not an auto-fix (money bugs get a human, not a cron job, to resolve them).
      const cutoff = new Date(Date.now() - 60 * 60 * 1000);
      const staleCompleted = await db
        .select({ id: bookings.id })
        .from(bookings)
        .where(and(eq(bookings.status, 'completed'), eq(bookings.paymentMethod, 'online'), lt(bookings.updatedAt, cutoff)));

      let driftCount = 0;
      for (const b of staleCompleted) {
        const paymentRows = await db.select().from(payments).where(eq(payments.bookingId, b.id));
        const hasPaid = paymentRows.some((p) => p.status === 'paid');
        if (!hasPaid) driftCount++;
      }

      if (driftCount > 0) {
        logger.warn('reconciliation: found bookings with payment drift', { count: driftCount });
      }
    },
    { connection: makeQueueConnection() }
  );
  worker.on('failed', (job, err) => logger.error('reconciliation job failed', { jobId: job?.id, err: err.message }));
  return worker;
}

export async function scheduleReconciliation(): Promise<void> {
  await reconciliationQueue.add('nightly', {}, { repeat: { pattern: '0 2 * * *' } }); // 2am daily
}
