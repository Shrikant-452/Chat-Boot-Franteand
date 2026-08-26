import { z } from 'zod';

export const createBookingSchema = z.object({
  category_id: z.string().uuid(),
  address_id: z.string().uuid(),
  scheduled_at: z.string().datetime().nullable().optional(),
  payment_method: z.enum(['online', 'cash']),
  quote_token: z.string().min(10),
});

export const cancelBookingSchema = z.object({
  reason: z.string().min(1).max(500),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type CancelBookingInput = z.infer<typeof cancelBookingSchema>;
