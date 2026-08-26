import { z } from 'zod';

export const priceEstimateQuerySchema = z.object({
  address_id: z.string().uuid(),
  scheduled_at: z.string().datetime().optional().nullable(),
});

export const listCategoriesQuerySchema = z.object({
  city: z.string().optional(),
});

export type PriceEstimateQuery = z.infer<typeof priceEstimateQuerySchema>;
