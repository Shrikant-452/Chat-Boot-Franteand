import { Router } from 'express';
import { payoutsController } from './payouts.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/rbac.middleware.js';

export const payoutsRouter = Router();

payoutsRouter.get('/ledger', authMiddleware, requireRole('provider'), payoutsController.myLedger);
payoutsRouter.get('/', authMiddleware, requireRole('provider'), payoutsController.myPayouts);
payoutsRouter.post('/cycle/trigger', authMiddleware, requireRole('admin', 'super_admin'), payoutsController.triggerCycle);
payoutsRouter.post('/:id/complete', authMiddleware, requireRole('admin', 'super_admin', 'staff'), payoutsController.markCompleted);
