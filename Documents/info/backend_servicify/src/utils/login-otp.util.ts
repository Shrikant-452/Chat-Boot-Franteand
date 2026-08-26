import { redis } from '../config/redis.client.js';
import { env } from '../config/env.js';
import { generateNumericOtp, hashOtp, verifyOtpHash } from './otp.util.js';

const otpKey = (phone: string) => `login_otp:${phone}`;
const cooldownKey = (phone: string) => `login_otp_cooldown:${phone}`;

// One OTP per phone, sent over every configured channel (SMS + email if
// provided). Verification checks against this single stored code — it makes
// no difference which channel the user actually read it from.
export async function issueLoginOtp(phone: string): Promise<string> {
  const otp = generateNumericOtp(6);
  await redis.set(otpKey(phone), hashOtp(otp), 'EX', env.LOGIN_OTP_TTL_SECONDS);
  await redis.set(cooldownKey(phone), '1', 'EX', 30, 'NX');
  return otp;
}

export async function canResendLoginOtp(phone: string): Promise<boolean> {
  const onCooldown = await redis.get(cooldownKey(phone));
  return !onCooldown;
}

export async function verifyLoginOtp(phone: string, otp: string): Promise<boolean> {
  const storedHash = await redis.get(otpKey(phone));
  if (!storedHash) return false;

  const ok = verifyOtpHash(otp, storedHash);
  if (ok) {
    await redis.del(otpKey(phone)); // one-time use
  }
  return ok;
}
