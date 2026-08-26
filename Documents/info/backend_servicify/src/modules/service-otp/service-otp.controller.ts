import type { NextFunction, Request, Response } from 'express';
import { serviceOtpService } from './service-otp.service.js';
import { verifyServiceOtpSchema } from './service-otp.validator.js';
import { AppError } from '../../utils/app-error.util.js';

export const serviceOtpController = {
  async generate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const result = await serviceOtpService.generate(req.params.bookingId, { id: req.auth.sub, role: req.auth.role });
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },

  async verify(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth || req.auth.role !== 'provider') throw new AppError('FORBIDDEN_ROLE', 'Only providers can verify service OTP');
      const input = verifyServiceOtpSchema.parse(req.body);
      const booking = await serviceOtpService.verify(req.params.bookingId, req.auth.sub, input);
      res.status(200).json({ success: true, booking });
    } catch (err) {
      next(err);
    }
  },
};
