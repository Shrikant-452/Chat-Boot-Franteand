import { Queue } from 'bullmq';
import { Redis } from 'ioredis';
import { env } from '../config/env.js';

// BullMQ needs its own dedicated Redis connection per Queue/Worker (separate
// from the shared cache/rate-limit connection in config/redis.client.ts).
export function makeQueueConnection(): Redis {
  return new Redis(env.REDIS_URL, { maxRetriesPerRequest: null });
}

export const dispatchWaveQueue = new Queue('dispatch-wave', { connection: makeQueueConnection() });
export const bookingTimeoutQueue = new Queue('booking-timeout', { connection: makeQueueConnection() });
export const payoutCycleQueue = new Queue('payout-cycle', { connection: makeQueueConnection() });
export const notificationQueue = new Queue('notification-dispatch', { connection: makeQueueConnection() });
export const reconciliationQueue = new Queue('reconciliation', { connection: makeQueueConnection() });
export const reminderQueue = new Queue('reminder', { connection: makeQueueConnection() });
