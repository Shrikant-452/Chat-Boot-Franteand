import type { NextFunction, Request, Response } from 'express';
import { payoutsService } from './payouts.service.js';
import { ledgerService } from './ledger.service.js';
import { AppError } from '../../utils/app-error.util.js';

export const payoutsController = {
  async myLedger(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth || req.auth.role !== 'provider') throw new AppError('FORBIDDEN_ROLE', 'Providers only');
      const entries = await ledgerService.listForProvider(req.auth.sub);
      res.status(200).json({ success: true, entries });
    } catch (err) {
      next(err);
    }
  },

  async myPayouts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth || req.auth.role !== 'provider') throw new AppError('FORBIDDEN_ROLE', 'Providers only');
      const list = await payoutsService.listForProvider(req.auth.sub);
      res.status(200).json({ success: true, payouts: list });
    } catch (err) {
      next(err);
    }
  },

  async triggerCycle(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycleId = payoutsService.newCycleId();
      const results = await payoutsService.runWeeklyCycle(cycleId);
      res.status(200).json({ success: true, cycle_id: cycleId, payouts_created: results.length });
    } catch (err) {
      next(err);
    }
  },

  async markCompleted(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const payout = await payoutsService.markCompleted(req.params.id, { id: req.auth.sub, role: req.auth.role });
      res.status(200).json({ success: true, payout });
    } catch (err) {
      next(err);
    }
  },
};
