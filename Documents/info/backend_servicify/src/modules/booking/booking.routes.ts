import { Router } from 'express';
import { bookingController } from './booking.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { idempotencyMiddleware } from '../../middlewares/idempotency.middleware.js';

export const bookingRouter = Router();

bookingRouter.post('/', authMiddleware, idempotencyMiddleware, bookingController.create);
bookingRouter.get('/:id', authMiddleware, bookingController.getById);
bookingRouter.post('/:id/cancel', authMiddleware, bookingController.cancel);
