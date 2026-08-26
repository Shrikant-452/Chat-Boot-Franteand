import type { NextFunction, Request, Response } from 'express';
import { bookingService } from './booking.service.js';
import { createBookingSchema, cancelBookingSchema } from './booking.validator.js';
import { AppError } from '../../utils/app-error.util.js';
import { env } from '../../config/env.js';

export const bookingController = {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const idempotencyKey = req.header('idempotency-key');
      if (!idempotencyKey) throw new AppError('VALIDATION_ERROR', 'Idempotency-Key header is required');

      const input = createBookingSchema.parse(req.body);
      const booking = await bookingService.create(req.auth.sub, idempotencyKey, input);

      res.status(201).json({
        booking_id: booking.id,
        status: booking.status,
        total_price_paise: booking.totalPricePaise,
        estimated_dispatch_time_seconds: env.DISPATCH_ACCEPT_TIMEOUT_SECONDS,
      });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const booking = await bookingService.getById(req.params.id);
      res.status(200).json({ success: true, booking });
    } catch (err) {
      next(err);
    }
  },

  async cancel(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const input = cancelBookingSchema.parse(req.body);
      const result = await bookingService.cancel(req.params.id, { id: req.auth.sub, role: req.auth.role }, input);
      res.status(200).json({ success: true, booking: result });
    } catch (err) {
      next(err);
    }
  },
};
