import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/app-error.util.js';
import { logger } from '../config/logger.js';

// Attaches a request_id early in the chain (see request-id.middleware.ts),
// so every error response can be correlated with server-side logs.

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Resource not found' },
    request_id: req.requestId,
  });
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorMiddleware(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    if (err.status >= 500) {
      logger.error(err.message, { code: err.code, requestId: req.requestId, stack: err.stack });
    } else {
      logger.warn(err.message, { code: err.code, requestId: req.requestId });
    }
    res.status(err.status).json({
      success: false,
      error: { code: err.code, message: err.message, ...(err.details ? { details: err.details } : {}) },
      request_id: req.requestId,
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(422).json({
      success: false,
      error: { code: 'VALIDATION_ERROR', message: 'Invalid request', details: err.issues },
      request_id: req.requestId,
    });
    return;
  }

  // Unknown/unhandled error — fail loudly to engineers, gracefully to the user.
  logger.error('Unhandled error', {
    requestId: req.requestId,
    message: err instanceof Error ? err.message : String(err),
    stack: err instanceof Error ? err.stack : undefined,
  });
  res.status(500).json({
    success: false,
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong. Please try again.' },
    request_id: req.requestId,
  });
}
