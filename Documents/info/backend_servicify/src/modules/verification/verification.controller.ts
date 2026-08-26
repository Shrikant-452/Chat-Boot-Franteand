import type { NextFunction, Request, Response } from 'express';
import { verificationService } from './verification.service.js';
import { uploadDocumentSchema, reviewDocumentSchema, skillTestSchema } from './verification.validator.js';
import { AppError } from '../../utils/app-error.util.js';

export const verificationController = {
  async upload(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const input = uploadDocumentSchema.parse(req.body);
      const doc = await verificationService.uploadDocument(input.provider_id, input.doc_type, input.storage_path, req.auth.sub);
      res.status(201).json({ success: true, document: doc });
    } catch (err) {
      next(err);
    }
  },

  async review(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const input = reviewDocumentSchema.parse(req.body);
      const doc = await verificationService.reviewDocument(req.params.docId, req.auth.sub, input.status, input.remarks);
      res.status(200).json({ success: true, document: doc });
    } catch (err) {
      next(err);
    }
  },

  async recordSkillTest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.auth) throw new AppError('UNAUTHENTICATED', 'Not authenticated');
      const input = skillTestSchema.parse(req.body);
      const result = await verificationService.recordSkillTest(
        input.provider_id,
        input.category,
        input.score,
        input.passed,
        input.video_submission_path,
        req.auth.sub
      );
      res.status(201).json({ success: true, skill_test: result });
    } catch (err) {
      next(err);
    }
  },

  async listForProvider(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const docs = await verificationService.listDocumentsForProvider(req.params.providerId);
      res.status(200).json({ success: true, documents: docs });
    } catch (err) {
      next(err);
    }
  },
};
