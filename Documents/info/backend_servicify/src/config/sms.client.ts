import { env } from './env.js';
import { logger } from './logger.js';

// MSG91's dedicated "SendOTP" API (matches the Templates/Logs section in
// their dashboard) — not the generic Flow API. It needs a pre-created OTP
// template (with an ##OTP## variable) and sends the OTP we generated
// ourselves via the `otp` query param, so the code is guaranteed to match
// what we store in Redis for verification.
export async function sendSms(phone: string, otp: string): Promise<void> {
  if (!env.MSG91_AUTH_KEY || !env.MSG91_OTP_TEMPLATE_ID) {
    logger.warn('MSG91 not configured — SMS not sent', { phone });
    throw new Error('SMS provider not configured (MSG91_AUTH_KEY / MSG91_OTP_TEMPLATE_ID missing)');
  }

  // MSG91 wants the number without the leading "+".
  const mobile = phone.replace(/^\+/, '');

  const url = new URL('https://control.msg91.com/api/v5/otp');
  url.searchParams.set('template_id', env.MSG91_OTP_TEMPLATE_ID);
  url.searchParams.set('mobile', mobile);
  url.searchParams.set('authkey', env.MSG91_AUTH_KEY);
  url.searchParams.set('otp', otp);

  const res = await fetch(url.toString(), { method: 'POST' });
  const body = await res.json().catch(() => ({}) as Record<string, unknown>);

  if (!res.ok || (body as { type?: string }).type === 'error') {
    logger.error('MSG91 SMS send failed', { status: res.status, body });
    throw new Error('Failed to send SMS');
  }
}

