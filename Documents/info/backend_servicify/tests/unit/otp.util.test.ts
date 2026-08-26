import { describe, expect, it } from 'vitest';
import { generateNumericOtp, hashOtp, verifyOtpHash } from '../../src/utils/otp.util.js';

describe('otp util', () => {
  it('generates a 6-digit numeric OTP', () => {
    const otp = generateNumericOtp(6);
    expect(otp).toMatch(/^\d{6}$/);
  });

  it('verifies a correct OTP against its hash', () => {
    const otp = generateNumericOtp(6);
    const hash = hashOtp(otp);
    expect(verifyOtpHash(otp, hash)).toBe(true);
  });

  it('rejects an incorrect OTP against a stored hash', () => {
    const hash = hashOtp('123456');
    expect(verifyOtpHash('654321', hash)).toBe(false);
  });
});
