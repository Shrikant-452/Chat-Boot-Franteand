import { Worker } from 'bullmq';
import { makeQueueConnection, bookingTimeoutQueue } from './queues.js';
import { bookingRepository } from '../modules/booking/booking.repository.js';
import type { BookingStatus } from '../modules/booking/booking.state-machine.js';
import { writeAuditLog } from '../utils/hash-chain.util.js';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

interface BookingTimeoutJobData {
  bookingId: string;
}

export function startBookingTimeoutWorker(): Worker<BookingTimeoutJobData> {
  const worker = new Worker<BookingTimeoutJobData>(
    'booking-timeout',
    async (job) => {
      const { bookingId } = job.data;
      const booking = await bookingRepository.findById(bookingId);
      if (!booking) return;

      // Only hard-terminate if it never got past dispatching/assigned into an
      // active-service state — once accepted, the provider owns the timeline.
      if (!['created', 'dispatching', 'assigned'].includes(booking.status)) return;

      const applied = await bookingRepository.transitionStatus(
        bookingId,
        booking.status as BookingStatus,
        'expired',
        undefined,
        'system',
        'hard_timeout_20min'
      );

      if (applied) {
        logger.warn('booking-timeout: hard-terminated unassigned booking', { bookingId });
        await writeAuditLog({
          actorRole: 'system',
          action: 'booking.expired',
          entityType: 'booking',
          entityId: bookingId,
          before: { status: booking.status },
          after: { status: 'expired' },
        });
      }
    },
    { connection: makeQueueConnection() }
  );

  worker.on('failed', (job, err) => logger.error('booking-timeout job failed', { jobId: job?.id, err: err.message }));
  return worker;
}

export async function enqueueBookingHardTimeout(bookingId: string): Promise<void> {
  await bookingTimeoutQueue.add(
    'hard-timeout',
    { bookingId },
    { delay: env.DISPATCH_HARD_TIMEOUT_MINUTES * 60 * 1000 }
  );
}
