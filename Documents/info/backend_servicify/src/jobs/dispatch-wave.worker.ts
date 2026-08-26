import { Worker } from 'bullmq';
import { makeQueueConnection, dispatchWaveQueue } from './queues.js';
import { dispatchService } from '../modules/dispatch/dispatch.service.js';
import { dispatchRepository } from '../modules/dispatch/dispatch.repository.js';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

interface DispatchWaveJobData {
  bookingId: string;
  wave: 1 | 2;
}

export function startDispatchWaveWorker(): Worker<DispatchWaveJobData> {
  const worker = new Worker<DispatchWaveJobData>(
    'dispatch-wave',
    async (job) => {
      const { bookingId, wave } = job.data;
      const booking = await dispatchRepository.findBookingForDispatch(bookingId);

      if (!booking || booking.status !== 'dispatching') {
        logger.info('dispatch-wave: booking no longer dispatching, skipping', { bookingId, wave });
        return;
      }

      if (wave === 1) {
        await dispatchService.runWave(bookingId, 1);
        // Escalate to Wave 2 if still unassigned after the accept-timeout window.
        await dispatchWaveQueue.add(
          'wave-2',
          { bookingId, wave: 2 },
          { delay: env.DISPATCH_ACCEPT_TIMEOUT_SECONDS * 1000 }
        );
      } else {
        await dispatchService.runWave(bookingId, 2);
        logger.warn('dispatch-wave: escalating to staff after Wave 2', { bookingId });
        // Staff escalation surfaces via the admin-override module's queue/dashboard —
        // this worker's job ends at "flag for human attention".
      }
    },
    { connection: makeQueueConnection() }
  );

  worker.on('failed', (job, err) => logger.error('dispatch-wave job failed', { jobId: job?.id, err: err.message }));
  return worker;
}

export async function enqueueDispatchWave1(bookingId: string): Promise<void> {
  await dispatchWaveQueue.add('wave-1', { bookingId, wave: 1 });
}
