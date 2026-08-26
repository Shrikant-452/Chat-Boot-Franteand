import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  API_BASE_URL: z.string().url().default('http://localhost:4000'),

  SUPABASE_URL: z.string().min(1, 'SUPABASE_URL is required'),
  SUPABASE_ANON_KEY: z.string().min(1, 'SUPABASE_ANON_KEY is required'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1, 'SUPABASE_SERVICE_ROLE_KEY is required'),
  SUPABASE_JWT_SECRET: z.string().min(1, 'SUPABASE_JWT_SECRET is required'),

  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  MONGO_URI: z.string().min(1, 'MONGO_URI is required'),
  REDIS_URL: z.string().min(1, 'REDIS_URL is required'),

  RAZORPAY_KEY_ID: z.string().optional().default(''),
  RAZORPAY_KEY_SECRET: z.string().optional().default(''),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional().default(''),

  // Toggle for local/testing use. 'false' => mock payment provider is used
  // (no real Razorpay calls, no paid API key needed) so the rest of the app
  // (auth, booking, etc.) can be tested end-to-end. 'true' => real Razorpay.
  PAYMENTS_ENABLED: z
    .string()
    .optional()
    .default('true')
    .transform((v) => v.trim().toLowerCase() !== 'false'),

  // Toggle for local/testing use. 'true' => OTP send/verify is mocked (no
  // real Supabase phone/SMS provider needed, fixed test OTP is used) so
  // auth can be tested end-to-end without a paid SMS gateway (Twilio/MSG91
  // configured in Supabase). 'false' => real Supabase phone-OTP flow.
  OTP_MOCK_ENABLED: z
    .string()
    .optional()
    .default('false')
    .transform((v) => v.trim().toLowerCase() === 'true'),

  // The fixed OTP accepted for every phone number when OTP_MOCK_ENABLED=true.
  OTP_MOCK_CODE: z.string().optional().default('123456'),

  SMS_PROVIDER: z.string().default('msg91'),
  MSG91_AUTH_KEY: z.string().optional().default(''),
  MSG91_SENDER_ID: z.string().optional().default('SRVCFY'),
  MSG91_OTP_TEMPLATE_ID: z.string().optional().default(''),

  EMAIL_PROVIDER: z.string().default('resend'),
  RESEND_API_KEY: z.string().optional().default(''),
  EMAIL_FROM: z.string().optional().default('Servicify <onboarding@resend.dev>'),

  LOGIN_OTP_TTL_SECONDS: z.coerce.number().default(300),

  FCM_PROJECT_ID: z.string().optional().default(''),
  FCM_PRIVATE_KEY: z.string().optional().default(''),
  FCM_CLIENT_EMAIL: z.string().optional().default(''),

  VAPID_PUBLIC_KEY: z.string().optional().default(''),
  VAPID_PRIVATE_KEY: z.string().optional().default(''),

  JWT_ACCESS_TTL_SECONDS: z.coerce.number().default(900),
  JWT_REFRESH_TTL_SECONDS: z.coerce.number().default(2592000),

  CONVENIENCE_FEE_PAISE: z.coerce.number().default(1900),
  GST_PERCENT_DEFAULT: z.coerce.number().default(18),
  CANCELLATION_FEE_PAISE: z.coerce.number().default(4900),
  NO_SHOW_FEE_PAISE: z.coerce.number().default(9900),
  DISPATCH_WAVE1_RADIUS_KM: z.coerce.number().default(5),
  DISPATCH_WAVE2_RADIUS_KM: z.coerce.number().default(8),
  DISPATCH_ACCEPT_TIMEOUT_SECONDS: z.coerce.number().default(90),
  DISPATCH_STAFF_ESCALATION_MINUTES: z.coerce.number().default(15),
  DISPATCH_HARD_TIMEOUT_MINUTES: z.coerce.number().default(20),
  MAX_ACTIVE_BOOKINGS_PER_USER: z.coerce.number().default(5),

  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  // Fail fast at boot — never start the server with a broken config.
  // eslint-disable-next-line no-console
  console.error('❌ Invalid environment configuration:');
  for (const issue of parsed.error.issues) {
    // eslint-disable-next-line no-console
    console.error(`  - ${issue.path.join('.')}: ${issue.message}`);
  }
  process.exit(1);
}

export const env = parsed.data;
export type Env = typeof env;
