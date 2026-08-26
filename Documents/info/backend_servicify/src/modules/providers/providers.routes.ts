import { Router } from 'express';
import { providersController } from './providers.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { standardApiLimiter } from '../../middlewares/rate-limit.middleware.js';

export const providersRouter = Router();

providersRouter.post('/register', standardApiLimiter, providersController.register);
providersRouter.get('/me', authMiddleware, providersController.me);
providersRouter.post('/me/online-status', authMiddleware, providersController.setOnlineStatus);
providersRouter.post('/me/location', authMiddleware, providersController.updateLocation);
