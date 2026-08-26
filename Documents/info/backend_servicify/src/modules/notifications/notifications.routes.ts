import { Router } from 'express';
import { notificationsController } from './notifications.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';

export const notificationsRouter = Router();

notificationsRouter.post('/devices', authMiddleware, notificationsController.registerDevice);
