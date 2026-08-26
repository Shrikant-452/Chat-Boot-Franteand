import type { NextFunction, Request, Response } from 'express';
import { complaintsService } from './complaints.service.js';
import { raiseComplaintSchema, resolveComplaintSchema } from './complaints.validator.js';
import { AppError } from '../../utils/app-error.util.js';

export const complaintsController = {
  async raise(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const input = raiseComplaintSchema.parse(req.body);
      const complaint = await complaintsService.raise(
        { id: req.auth.sub, role: req.auth.role },
        input.booking_id,
        input.category,
        input.description
      );
      res.status(201).json({ success: true, complaint });
    } catch (err) {
      next(err);
    }
  },

  async resolve(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const input = resolveComplaintSchema.parse(req.body);
      const complaint = await complaintsService.resolve(
        req.params.id,
        { id: req.auth.sub, role: req.auth.role },
        input.status,
        input.resolution_notes,
        input.refund_amount_paise,
        input.co_approver_id
      );
      res.status(200).json({ success: true, complaint });
    } catch (err) {
      next(err);
    }
  },
};
