import { createClient } from '@supabase/supabase-js';
import { env } from './env.js';

// Service-role client — server-side only, never exposed to any client app.
// Used for admin-level Supabase Auth operations (OTP issuance/verification)
// and Storage access to private buckets.
export const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});
