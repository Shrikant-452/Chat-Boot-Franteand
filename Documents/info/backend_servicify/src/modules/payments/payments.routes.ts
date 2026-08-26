import { Router, raw } from 'express';
import { paymentsController } from './payments.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { sensitiveWriteLimiter } from '../../middlewares/rate-limit.middleware.js';

export const paymentsRouter = Router();

paymentsRouter.post('/orders', authMiddleware, sensitiveWriteLimiter, paymentsController.createOrder);

// Raw body required for HMAC verification — must NOT go through express.json().
export const paymentsWebhookRouter = Router();
paymentsWebhookRouter.post('/razorpay', raw({ type: 'application/json' }), paymentsController.webhook);
