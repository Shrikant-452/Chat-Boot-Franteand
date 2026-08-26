import { z } from 'zod';

export const registerProviderSchema = z.object({
  phone: z.string().regex(/^\+[1-9]\d{9,14}$/),
  full_name: z.string().min(2).max(120),
  gender: z.string().optional(),
  categories: z.array(z.string()).min(1),
  home_city: z.string().optional(),
});

export const setOnlineStatusSchema = z.object({
  status: z.enum(['online', 'offline']),
});

export const updateLocationSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});

export type RegisterProviderInput = z.infer<typeof registerProviderSchema>;
