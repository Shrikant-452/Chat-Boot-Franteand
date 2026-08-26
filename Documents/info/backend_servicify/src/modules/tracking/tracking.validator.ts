import { z } from 'zod';

export const arrivedSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});

export const pingSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});
