import { z } from 'zod';

export const raiseComplaintSchema = z.object({
  booking_id: z.string().uuid().optional(),
  category: z.enum(['payment', 'quality', 'safety', 'no_show', 'other']),
  description: z.string().min(1).max(2000),
});

export const resolveComplaintSchema = z.object({
  status: z.enum(['resolved', 'escalated']),
  resolution_notes: z.string().min(1).max(2000),
  refund_amount_paise: z.number().int().min(0).default(0),
  co_approver_id: z.string().uuid().optional(),
});
