import { Worker } from 'bullmq';
import { makeQueueConnection, reminderQueue } from './queues.js';
import { enqueueNotification } from './notification-dispatch.worker.js';
import { bookingService } from '../modules/booking/booking.service.js';
import { logger } from '../config/logger.js';

interface ReminderJobData {
  bookingId: string;
}

export function startReminderWorker(): Worker<ReminderJobData> {
  const worker = new Worker<ReminderJobData>(
    'reminder',
    async (job) => {
      const booking = await bookingService.getById(job.data.bookingId);
      if (booking.status === 'cancelled' || booking.status === 'expired') return;

      await enqueueNotification({
        recipientId: booking.userId,
        template: 'booking_reminder',
        title: 'Your service is coming up',
        body: 'Your scheduled Servicify booking starts in 1 hour.',
        data: { booking_id: booking.id },
      });
    },
    { connection: makeQueueConnection() }
  );
  worker.on('failed', (job, err) => logger.error('reminder job failed', { jobId: job?.id, err: err.message }));
  return worker;
}

// Called when a scheduled (non-ASAP) booking is created — fires 1h before scheduled_at.
export async function scheduleBookingReminder(bookingId: string, scheduledAt: Date): Promise<void> {
  const delay = scheduledAt.getTime() - Date.now() - 60 * 60 * 1000;
  if (delay <= 0) return; // already within the reminder window, skip
  await reminderQueue.add('booking-reminder', { bookingId }, { delay });
}
