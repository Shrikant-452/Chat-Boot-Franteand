import { Worker, Queue } from 'bullmq';
import { and, lt, eq } from 'drizzle-orm';
import { makeQueueConnection } from './queues.js';
import { db } from '../config/postgres.client.js';
import { providers } from '../db/schema.js';
import { logger } from '../config/logger.js';

const INACTIVITY_HOURS = 6;

export const autoOfflineQueue = new Queue('auto-offline', { connection: makeQueueConnection() });

export function startAutoOfflineWorker(): Worker {
  const worker = new Worker(
    'auto-offline',
    async () => {
      const cutoff = new Date(Date.now() - INACTIVITY_HOURS * 60 * 60 * 1000);
      const result = await db
        .update(providers)
        .set({ onlineStatus: 'offline' })
        .where(and(eq(providers.onlineStatus, 'online'), lt(providers.lastActiveAt, cutoff)))
        .returning({ id: providers.id });

      if (result.length > 0) logger.info('auto-offline: marked providers offline', { count: result.length });
    },
    { connection: makeQueueConnection() }
  );
  worker.on('failed', (job, err) => logger.error('auto-offline job failed', { jobId: job?.id, err: err.message }));
  return worker;
}

// Scheduler adds a repeatable job (e.g. every 15 min) at boot — see server.ts.
export async function scheduleAutoOffline(): Promise<void> {
  await autoOfflineQueue.add('sweep', {}, { repeat: { every: 15 * 60 * 1000 } });
}
