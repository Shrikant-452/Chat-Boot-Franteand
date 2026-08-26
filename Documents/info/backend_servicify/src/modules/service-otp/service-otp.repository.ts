import { redis } from '../../config/redis.client.js';

const OTP_TTL_SECONDS = 10 * 60;
const MAX_ATTEMPTS = 5;

function otpKey(bookingId: string): string {
  return `service-otp:${bookingId}`;
}

function attemptsKey(bookingId: string): string {
  return `service-otp-attempts:${bookingId}`;
}

export const serviceOtpRepository = {
  async store(bookingId: string, otpHash: string): Promise<void> {
    await redis.set(otpKey(bookingId), otpHash, 'EX', OTP_TTL_SECONDS);
    await redis.del(attemptsKey(bookingId));
  },

  async get(bookingId: string): Promise<string | null> {
    return redis.get(otpKey(bookingId));
  },

  async incrementAttempts(bookingId: string): Promise<number> {
    const attempts = await redis.incr(attemptsKey(bookingId));
    await redis.expire(attemptsKey(bookingId), OTP_TTL_SECONDS);
    return attempts;
  },

  async remainingAttempts(bookingId: string): Promise<number> {
    const attempts = Number((await redis.get(attemptsKey(bookingId))) ?? 0);
    return Math.max(0, MAX_ATTEMPTS - attempts);
  },

  async clear(bookingId: string): Promise<void> {
    await redis.del(otpKey(bookingId), attemptsKey(bookingId));
  },

  maxAttempts: MAX_ATTEMPTS,
};
