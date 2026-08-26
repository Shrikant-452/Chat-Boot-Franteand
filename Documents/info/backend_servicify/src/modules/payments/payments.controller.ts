import type { NextFunction, Request, Response } from 'express';
import { paymentsService } from './payments.service.js';
import { createPaymentOrderSchema } from './payments.validator.js';
import { AppError } from '../../utils/app-error.util.js';

export const paymentsController = {
  async createOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const { booking_id } = createPaymentOrderSchema.parse(req.body);
      const order = await paymentsService.createOrder(req.auth.sub, booking_id);
      res.status(201).json({ success: true, ...order });
    } catch (err) {
      next(err);
    }
  },

  // Razorpay webhooks are unauthenticated by design (verified via HMAC signature
  // instead) — mounted with express.raw() so rawBody matches exactly what
  // Razorpay signed. See app.ts.
  async webhook(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const signature = req.header('x-razorpay-signature') ?? '';
      const eventId = req.header('x-razorpay-event-id') ?? req.body.toString().slice(0, 64);
      const rawBody = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : JSON.stringify(req.body);
      const result = await paymentsService.handleWebhook(rawBody, signature, eventId);
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },
};
