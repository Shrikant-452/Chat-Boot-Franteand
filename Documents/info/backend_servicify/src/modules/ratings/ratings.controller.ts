import type { NextFunction, Request, Response } from 'express';
import { ratingsService } from './ratings.service.js';
import { rateBookingSchema } from './ratings.validator.js';
import { AppError } from '../../utils/app-error.util.js';

export const ratingsController = {
  async rate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth || (req.auth.role !== 'user' && req.auth.role !== 'provider')) {
        throw new AppError('FORBIDDEN_ROLE', 'Only the customer or provider on this booking can rate it');
      }
      const { stars, comment } = rateBookingSchema.parse(req.body);
      const rating = await ratingsService.rate(req.params.bookingId, { id: req.auth.sub, role: req.auth.role }, stars, comment);
      res.status(201).json({ success: true, rating });
    } catch (err) {
      next(err);
    }
  },
};
