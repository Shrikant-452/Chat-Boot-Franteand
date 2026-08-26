import type { NextFunction, Request, Response } from 'express';
import { teamActivityService } from './team-activity.service.js';

export const teamActivityController = {
  async recentActivity(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const role = typeof req.query.role === 'string' ? req.query.role : undefined;
      const activity = await teamActivityService.recentActivity(role);
      res.status(200).json({ success: true, activity });
    } catch (err) {
      next(err);
    }
  },

  async activeSessions(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ownerId = typeof req.query.owner_id === 'string' ? req.query.owner_id : undefined;
      const sessions = await teamActivityService.activeSessions(ownerId);
      res.status(200).json({ success: true, sessions });
    } catch (err) {
      next(err);
    }
  },

  async verifyIntegrity(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await teamActivityService.verifyIntegrity();
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },
};
