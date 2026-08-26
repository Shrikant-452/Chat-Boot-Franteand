import { z } from 'zod';

export const uploadDocumentSchema = z.object({
  provider_id: z.string().uuid(),
  doc_type: z.enum(['id_proof', 'address_proof', 'police_verification', 'skill_certificate']),
  storage_path: z.string().min(1),
});

export const reviewDocumentSchema = z.object({
  status: z.enum(['approved', 'rejected']),
  remarks: z.string().max(500).optional(),
});

export const skillTestSchema = z.object({
  provider_id: z.string().uuid(),
  category: z.string().min(1),
  score: z.number().min(0).max(100),
  passed: z.boolean(),
  video_submission_path: z.string().optional(),
});
