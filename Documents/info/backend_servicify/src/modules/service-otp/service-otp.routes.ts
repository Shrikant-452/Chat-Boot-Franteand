import { Router } from 'express';
import { serviceOtpController } from './service-otp.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';

export const serviceOtpRouter = Router();

serviceOtpRouter.post('/:bookingId/generate', authMiddleware, serviceOtpController.generate);
serviceOtpRouter.post('/:bookingId/verify', authMiddleware, serviceOtpController.verify);
