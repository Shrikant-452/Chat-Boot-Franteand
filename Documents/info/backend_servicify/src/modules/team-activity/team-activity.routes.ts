import { Router } from 'express';
import { teamActivityController } from './team-activity.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/rbac.middleware.js';

export const teamActivityRouter = Router();

teamActivityRouter.get('/activity', authMiddleware, requireRole('admin', 'super_admin'), teamActivityController.recentActivity);
teamActivityRouter.get('/sessions', authMiddleware, requireRole('admin', 'super_admin'), teamActivityController.activeSessions);
teamActivityRouter.get('/audit-integrity', authMiddleware, requireRole('super_admin'), teamActivityController.verifyIntegrity);
