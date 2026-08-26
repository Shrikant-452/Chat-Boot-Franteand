import type { NextFunction, Request, Response } from 'express';
import { trackingService } from './tracking.service.js';
import { arrivedSchema, pingSchema } from './tracking.validator.js';
import { AppError } from '../../utils/app-error.util.js';

function requireProvider(req: Request) {
  if (!req.auth || req.auth.role !== 'provider') throw new AppError('FORBIDDEN_ROLE', 'Only providers can update trip status');
  return req.auth.sub;
}

export const trackingController = {
  async enroute(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const providerId = requireProvider(req);
      const booking = await trackingService.markEnroute(req.params.bookingId, providerId);
      res.status(200).json({ success: true, booking });
    } catch (err) {
      next(err);
    }
  },

  async arrived(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const providerId = requireProvider(req);
      const { lat, lng } = arrivedSchema.parse(req.body);
      const booking = await trackingService.markArrived(req.params.bookingId, providerId, lat, lng);
      res.status(200).json({ success: true, booking });
    } catch (err) {
      next(err);
    }
  },

  async ping(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const providerId = requireProvider(req);
      const { lat, lng } = pingSchema.parse(req.body);
      await trackingService.ingestPing(req.params.bookingId, providerId, lat, lng);
      res.status(200).json({ success: true });
    } catch (err) {
      next(err);
    }
  },

  async trail(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const trail = await trackingService.getRecentTrail(req.params.bookingId);
      res.status(200).json({ success: true, trail });
    } catch (err) {
      next(err);
    }
  },
};
