import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { redis } from '../config/redis.client.js';

// Tiered limiters, all sharing the same Redis instance so limits are correct
// across multiple app instances (horizontal scale).

function makeLimiter(windowMs: number, max: number, prefix: string) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    store: new RedisStore({
      sendCommand: (...args: string[]) =>
        redis.call(args[0], ...args.slice(1)) as Promise<import('rate-limit-redis').RedisReply>,
      prefix: `rl:${prefix}:`,
    }),
    handler: (_req, res) => {
      res.status(429).json({
        success: false,
        error: { code: 'RATE_LIMITED', message: 'Too many requests. Try again later.' },
      });
    },
  });
}

// Tight limiter for OTP send — the classic SMS-bombing vector.
export const otpSendLimiter = makeLimiter(10 * 60 * 1000, 5, 'otp-send');

// Slightly looser for OTP verify (needs a few retries for typos).
export const otpVerifyLimiter = makeLimiter(10 * 60 * 1000, 10, 'otp-verify');

// General authenticated API traffic.
export const standardApiLimiter = makeLimiter(60 * 1000, 120, 'api');

// Very tight — payment webhook + payout triggering endpoints.
export const sensitiveWriteLimiter = makeLimiter(60 * 1000, 20, 'sensitive');
