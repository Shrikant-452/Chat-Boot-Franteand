import { Router } from 'express';
import { ratingsController } from './ratings.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';

export const ratingsRouter = Router();

ratingsRouter.post('/:bookingId/rate', authMiddleware, ratingsController.rate);
