import { Router } from 'express';
import { trackingController } from './tracking.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';

export const trackingRouter = Router();

trackingRouter.post('/:bookingId/enroute', authMiddleware, trackingController.enroute);
trackingRouter.post('/:bookingId/arrived', authMiddleware, trackingController.arrived);
trackingRouter.post('/:bookingId/ping', authMiddleware, trackingController.ping);
trackingRouter.get('/:bookingId/trail', authMiddleware, trackingController.trail);
