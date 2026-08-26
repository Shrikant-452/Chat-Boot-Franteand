import type { NextFunction, Request, Response } from 'express';
import crypto from 'node:crypto';
import { redis } from '../config/redis.client.js';
import { AppError } from '../utils/app-error.util.js';

const IDEMPOTENCY_TTL_SECONDS = 24 * 60 * 60;

function hashBody(body: unknown): string {
  return crypto.createHash('sha256').update(JSON.stringify(body ?? {})).digest('hex');
}

// Wraps res.json to capture and cache the response the first time a key is used,
// and to short-circuit with the cached response on replay.
export function idempotencyMiddleware(req: Request, res: Response, next: NextFunction): void {
  const key = req.header('idempotency-key');
  if (!key) {
    return next(new AppError('VALIDATION_ERROR', 'Idempotency-Key header is required for this operation'));
  }

  const redisKey = `idem:${req.auth?.sub ?? 'anon'}:${key}`;
  const bodyHash = hashBody(req.body);

  void (async () => {
    try {
      const existing = await redis.get(redisKey);
      if (existing) {
        const parsed = JSON.parse(existing) as { bodyHash: string; status: number; payload: unknown };
        if (parsed.bodyHash !== bodyHash) {
          return next(new AppError('DUPLICATE_IDEMPOTENCY_KEY', 'Idempotency-Key reused with a different payload'));
        }
        res.status(parsed.status).json(parsed.payload);
        return;
      }

      const originalJson = res.json.bind(res);
      res.json = ((payload: unknown) => {
        void redis.set(
          redisKey,
          JSON.stringify({ bodyHash, status: res.statusCode, payload }),
          'EX',
          IDEMPOTENCY_TTL_SECONDS
        );
        return originalJson(payload);
      }) as typeof res.json;

      next();
    } catch (err) {
      next(err);
    }
  })();
}
