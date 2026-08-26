import { describe, expect, it } from 'vitest';
import { sendOtpSchema, verifyOtpSchema } from '../../src/modules/auth/auth.validator.js';

describe('auth validators', () => {
  it('accepts a valid E.164 phone number', () => {
    const result = sendOtpSchema.safeParse({ phone: '+919876543210' });
    expect(result.success).toBe(true);
  });

  it('rejects a phone number without a country code', () => {
    const result = sendOtpSchema.safeParse({ phone: '9876543210' });
    expect(result.success).toBe(false);
  });

  it('accepts a valid 6-digit OTP', () => {
    const result = verifyOtpSchema.safeParse({ phone: '+919876543210', otp: '482913', role: 'user' });
    expect(result.success).toBe(true);
  });

  it('rejects a non-numeric OTP', () => {
    const result = verifyOtpSchema.safeParse({ phone: '+919876543210', otp: 'abcdef', role: 'user' });
    expect(result.success).toBe(false);
  });

  it('rejects an OTP with the wrong length', () => {
    const result = verifyOtpSchema.safeParse({ phone: '+919876543210', otp: '123', role: 'user' });
    expect(result.success).toBe(false);
  });
});
