import { z } from 'zod';

export const registerDeviceSchema = z.object({
  device_id: z.string().min(1),
  platform: z.enum(['web', 'android', 'ios']),
  fcm_token: z.string().optional(),
});

export type RegisterDeviceInput = z.infer<typeof registerDeviceSchema>;
