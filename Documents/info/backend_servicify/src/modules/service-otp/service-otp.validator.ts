import { z } from 'zod';

export const generateServiceOtpParamsSchema = z.object({
  bookingId: z.string().uuid(),
});

export const verifyServiceOtpSchema = z.object({
  otp: z.string().length(6).regex(/^\d{6}$/),
  lat: z.number(),
  lng: z.number(),
});

export type VerifyServiceOtpInput = z.infer<typeof verifyServiceOtpSchema>;
