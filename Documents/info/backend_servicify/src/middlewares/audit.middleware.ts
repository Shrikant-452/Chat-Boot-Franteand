import type { NextFunction, Request, Response } from 'express';
import { writeAuditLog } from '../utils/hash-chain.util.js';
import { logger } from '../config/logger.js';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

// Generic auto-logger for mutating requests. Modules with rich before/after
// state (booking transitions, payouts, verification decisions) should call
// writeAuditLog directly from their service layer with real before/after
// snapshots instead of relying solely on this coarse middleware.
export function auditMiddleware(req: Request, res: Response, next: NextFunction): void {
  if (!MUTATING_METHODS.has(req.method)) return next();

  res.on('finish', () => {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      writeAuditLog({
        actorId: req.auth?.sub,
        actorRole: req.auth?.role,
        action: `${req.method} ${req.route?.path ?? req.path}`,
        entityType: 'http_request',
        entityId: req.requestId,
        ip: req.ip,
        device: req.header('user-agent'),
      }).catch((err) => logger.error('audit log write failed', { err: err.message, requestId: req.requestId }));
    }
  });

  next();
}
