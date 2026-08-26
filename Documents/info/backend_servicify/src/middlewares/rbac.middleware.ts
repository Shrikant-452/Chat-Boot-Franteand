import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/app-error.util.js';
import type { AuthRole } from './auth.middleware.js';

// Role gate — use for coarse checks ("must be a provider").
export function requireRole(...allowed: AuthRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.auth) return next(new AppError('UNAUTHENTICATED', 'Not authenticated'));
    if (!allowed.includes(req.auth.role)) {
      return next(new AppError('FORBIDDEN_ROLE', `Requires one of roles: ${allowed.join(', ')}`));
    }
    next();
  };
}

// Fine-grained permission gate — use for admin/staff routes backed by
// the rbac_permissions table (role -> permission_key), loaded into the JWT
// or fetched/cached per request by the auth module.
export function requirePermission(permissionKey: string) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.auth) return next(new AppError('UNAUTHENTICATED', 'Not authenticated'));
    if (!req.auth.permissions?.includes(permissionKey)) {
      return next(new AppError('FORBIDDEN_ROLE', `Missing permission: ${permissionKey}`));
    }
    next();
  };
}

// Segregation-of-duty guard — e.g. an inspector who uploaded a verification
// document cannot also be the one who reviews/approves it.
export function forbidSelfReview(actorField: (req: Request) => string | undefined, subjectField: (req: Request) => string | undefined) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const actor = actorField(req);
    const subject = subjectField(req);
    if (actor && subject && actor === subject) {
      return next(new AppError('SEGREGATION_OF_DUTY_VIOLATION', 'Same actor cannot propose and confirm this action'));
    }
    next();
  };
}
