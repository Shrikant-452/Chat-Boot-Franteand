import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/app-error.util.js';

export type AuthRole = 'user' | 'provider' | 'admin' | 'staff' | 'inspector' | 'super_admin';

export interface AuthClaims {
  sub: string; // user/provider/admin id
  role: AuthRole;
  permissions?: string[];
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      auth?: AuthClaims;
    }
  }
}

// Bearer-token only — no session cookies. Identical for web fetch, React Native,
// and native Android/iOS HTTP clients (spec §1 principle 6).
export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const header = req.header('authorization');
  if (!header?.startsWith('Bearer ')) {
    return next(new AppError('UNAUTHENTICATED', 'Missing or malformed Authorization header'));
  }

  const token = header.slice('Bearer '.length);

  try {
    const decoded = jwt.verify(token, env.SUPABASE_JWT_SECRET) as jwt.JwtPayload;

    if (!decoded.sub || !decoded.role) {
      return next(new AppError('UNAUTHENTICATED', 'Token missing required claims'));
    }

    req.auth = {
      sub: decoded.sub,
      role: decoded.role as AuthRole,
      permissions: (decoded.permissions as string[] | undefined) ?? [],
    };
    next();
  } catch {
    next(new AppError('UNAUTHENTICATED', 'Invalid or expired token'));
  }
}

// Use on routes that work for a logged-in OR anonymous user (e.g. browsing categories).
export function optionalAuthMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const header = req.header('authorization');
  if (!header?.startsWith('Bearer ')) return next();

  try {
    const decoded = jwt.verify(header.slice('Bearer '.length), env.SUPABASE_JWT_SECRET) as jwt.JwtPayload;
    if (decoded.sub && decoded.role) {
      req.auth = {
        sub: decoded.sub,
        role: decoded.role as AuthRole,
        permissions: (decoded.permissions as string[] | undefined) ?? [],
      };
    }
  } catch {
    // ignore — treated as anonymous
  }
  next();
}
