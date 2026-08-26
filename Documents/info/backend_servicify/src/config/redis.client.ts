import { Redis } from 'ioredis';
import { env } from './env.js';
import { logger } from './logger.js';

// Single shared connection for cache/rate-limit/idempotency.
// BullMQ workers should create their own dedicated connections (see jobs/*).
export const redis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: null,
});

redis.on('error', (err: Error) => logger.error('Redis error', { err: err.message }));
redis.on('connect', () => logger.info('Redis connected'));

export function isRedisHealthy(): boolean {
  return redis.status === 'ready';
}
