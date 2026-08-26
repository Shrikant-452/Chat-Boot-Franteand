import type { NextFunction, Request, Response } from 'express';
import { dispatchService } from './dispatch.service.js';
import { AppError } from '../../utils/app-error.util.js';

export const dispatchController = {
  async trigger(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await dispatchService.runWave(req.params.bookingId, 1);
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },

  async accept(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth || req.auth.role !== 'provider') throw new AppError('FORBIDDEN_ROLE', 'Only providers can accept jobs');
      const booking = await dispatchService.accept(req.params.bookingId, req.auth.sub);
      res.status(200).json({
        success: true,
        booking_id: booking?.id,
        status: booking?.status,
      });
    } catch (err) {
      next(err);
    }
  },
};
