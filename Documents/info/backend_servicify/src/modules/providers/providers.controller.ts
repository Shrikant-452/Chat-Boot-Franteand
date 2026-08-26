import type { NextFunction, Request, Response } from 'express';
import { providersService } from './providers.service.js';
import { registerProviderSchema, setOnlineStatusSchema, updateLocationSchema } from './providers.validator.js';
import { AppError } from '../../utils/app-error.util.js';

export const providersController = {
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = registerProviderSchema.parse(req.body);
      const provider = await providersService.register(input);
      res.status(201).json({ success: true, provider_id: provider.id, status: provider.status });
    } catch (err) {
      next(err);
    }
  },

  async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const provider = await providersService.getById(req.auth.sub);
      res.status(200).json({ success: true, provider });
    } catch (err) {
      next(err);
    }
  },

  async setOnlineStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth || req.auth.role !== 'provider') throw new AppError('FORBIDDEN_ROLE', 'Providers only');
      const { status } = setOnlineStatusSchema.parse(req.body);
      const provider = await providersService.setOnlineStatus(req.auth.sub, status);
      res.status(200).json({ success: true, provider });
    } catch (err) {
      next(err);
    }
  },

  async updateLocation(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth || req.auth.role !== 'provider') throw new AppError('FORBIDDEN_ROLE', 'Providers only');
      const { lat, lng } = updateLocationSchema.parse(req.body);
      await providersService.updateLocation(req.auth.sub, lat, lng);
      res.status(200).json({ success: true });
    } catch (err) {
      next(err);
    }
  },
};
