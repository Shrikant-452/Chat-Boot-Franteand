import { z } from 'zod';

export const createPaymentOrderSchema = z.object({
  booking_id: z.string().uuid(),
});

export type CreatePaymentOrderInput = z.infer<typeof createPaymentOrderSchema>;
