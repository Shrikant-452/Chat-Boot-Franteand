import type { NextFunction, Request, Response } from 'express';
import { authService } from './auth.service.js';
import { sendOtpSchema, verifyOtpSchema, refreshTokenSchema } from './auth.validator.js';

export const authController = {
  async sendOtp(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = sendOtpSchema.parse(req.body);
      const result = await authService.sendOtp(input);
      res.status(200).json({ success: true, message: 'OTP sent', ...result });
    } catch (err) {
      next(err);
    }
  },

  async verifyOtp(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = verifyOtpSchema.parse(req.body);
      const result = await authService.verifyOtp(input);
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },

  async refresh(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = refreshTokenSchema.parse(req.body);
      const tokens = await authService.refresh(input.refresh_token);
      res.status(200).json({ success: true, ...tokens });
    } catch (err) {
      next(err);
    }
  },

  // Trivial endpoint proving authMiddleware works end-to-end.
  async me(req: Request, res: Response): Promise<void> {
    res.status(200).json({ success: true, auth: req.auth });
  },
};
