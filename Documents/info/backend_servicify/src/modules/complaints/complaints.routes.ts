import { Router } from 'express';
import { complaintsController } from './complaints.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/rbac.middleware.js';

export const complaintsRouter = Router();

complaintsRouter.post('/', authMiddleware, complaintsController.raise);
complaintsRouter.post('/:id/resolve', authMiddleware, requireRole('admin', 'super_admin', 'staff'), complaintsController.resolve);
