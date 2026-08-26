import { Worker } from 'bullmq';
import { makeQueueConnection, payoutCycleQueue } from './queues.js';
import { payoutsService } from '../modules/payouts/payouts.service.js';
import { logger } from '../config/logger.js';

export function startPayoutCycleWorker(): Worker {
  const worker = new Worker(
    'payout-cycle',
    async (job) => {
      const cycleId = (job.data as { cycleId?: string }).cycleId ?? payoutsService.newCycleId();
      const results = await payoutsService.runWeeklyCycle(cycleId);
      logger.info('payout-cycle: completed', { cycleId, payoutsCreated: results.length });
    },
    { connection: makeQueueConnection() }
  );
  worker.on('failed', (job, err) => logger.error('payout-cycle job failed', { jobId: job?.id, err: err.message }));
  return worker;
}

// Scheduled weekly at boot — see server.ts.
export async function schedulePayoutCycle(): Promise<void> {
  await payoutCycleQueue.add('weekly', {}, { repeat: { pattern: '0 3 * * 1' } }); // Monday 3am
}
