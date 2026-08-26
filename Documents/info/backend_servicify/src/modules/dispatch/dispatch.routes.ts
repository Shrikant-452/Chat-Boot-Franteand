import { Router } from 'express';
import { dispatchController } from './dispatch.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/rbac.middleware.js';

export const dispatchRouter = Router();

dispatchRouter.post('/:bookingId/trigger', authMiddleware, requireRole('admin', 'staff', 'super_admin'), dispatchController.trigger);
dispatchRouter.post('/:bookingId/accept', authMiddleware, requireRole('provider'), dispatchController.accept);
