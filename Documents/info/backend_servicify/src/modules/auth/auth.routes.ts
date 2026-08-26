import { Router } from 'express';
import { authController } from './auth.controller.js';
import { otpSendLimiter, otpVerifyLimiter } from '../../middlewares/rate-limit.middleware.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';

export const authRouter = Router();

authRouter.post('/otp/send', otpSendLimiter, authController.sendOtp);
authRouter.post('/otp/verify', otpVerifyLimiter, authController.verifyOtp);
authRouter.post('/refresh', authController.refresh);
authRouter.get('/me', authMiddleware, authController.me);
