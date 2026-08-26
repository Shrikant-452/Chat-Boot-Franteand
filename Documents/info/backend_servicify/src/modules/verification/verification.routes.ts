import { Router } from 'express';
import { verificationController } from './verification.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/rbac.middleware.js';

export const verificationRouter = Router();

verificationRouter.post('/documents', authMiddleware, requireRole('provider', 'inspector', 'admin', 'super_admin'), verificationController.upload);
verificationRouter.post('/documents/:docId/review', authMiddleware, requireRole('inspector', 'admin', 'super_admin'), verificationController.review);
verificationRouter.post('/skill-tests', authMiddleware, requireRole('inspector', 'admin', 'super_admin'), verificationController.recordSkillTest);
verificationRouter.get('/providers/:providerId/documents', authMiddleware, requireRole('admin', 'super_admin', 'staff', 'inspector'), verificationController.listForProvider);
