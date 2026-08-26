import { z } from 'zod';

export const sendOtpSchema = z.object({
  phone: z.string().regex(/^\+[1-9]\d{9,14}$/, 'Phone must be in E.164 format, e.g. +919876543210'),
  email: z.string().email().optional(),
});

export const verifyOtpSchema = z.object({
  phone: z.string().regex(/^\+[1-9]\d{9,14}$/),
  otp: z.string().length(6).regex(/^\d{6}$/, 'OTP must be 6 digits'),
  role: z.enum(['user', 'provider']).default('user'),
});

export const refreshTokenSchema = z.object({
  refresh_token: z.string().min(10),
});

export type SendOtpInput = z.infer<typeof sendOtpSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
