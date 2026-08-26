import type { NextFunction, Request, Response } from 'express';
import { notificationsService } from './notifications.service.js';
import { registerDeviceSchema } from './notifications.validator.js';
import { AppError } from '../../utils/app-error.util.js';

export const notificationsController = {
  async registerDevice(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const input = registerDeviceSchema.parse(req.body);
      await notificationsService.registerDevice(req.auth.sub, input.device_id, input.platform, input.fcm_token, req.ip);
      res.status(200).json({ success: true });
    } catch (err) {
      next(err);
    }
  },
};
