import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { AppError } from '../../utils/app-error.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { authRepository } from './auth.repository.js';
import { sendSms } from '../../config/sms.client.js';
import { sendEmail } from '../../config/email.client.js';
import { issueLoginOtp, verifyLoginOtp, canResendLoginOtp } from '../../utils/login-otp.util.js';
import type { SendOtpInput, VerifyOtpInput } from './auth.validator.js';
import type { TokenPair } from './auth.types.js';
import type { AuthRole } from '../../middlewares/auth.middleware.js';

if (env.OTP_MOCK_ENABLED && env.NODE_ENV === 'production') {
  // eslint-disable-next-line no-console
  console.warn('⚠️  OTP_MOCK_ENABLED=true in production — OTP verification is MOCKED. This should never happen.');
}

function signTokenPair(sub: string, role: AuthRole, permissions: string[] = []): TokenPair {
  const access_token = jwt.sign({ sub, role, permissions }, env.SUPABASE_JWT_SECRET, {
    expiresIn: env.JWT_ACCESS_TTL_SECONDS,
  });
  const refresh_token = jwt.sign({ sub, role, type: 'refresh' }, env.SUPABASE_JWT_SECRET, {
    expiresIn: env.JWT_REFRESH_TTL_SECONDS,
  });
  return { access_token, refresh_token, expires_in: env.JWT_ACCESS_TTL_SECONDS };
}

export const authService = {
  // Sends ONE OTP over every channel provided (SMS always, email if given).
  // Whichever channel the user actually reads it from, verifyOtp below
  // checks it against the same stored code — so it never matters where they
  // "got" the OTP from, only that they enter the right one.
  async sendOtp({ phone, email }: SendOtpInput): Promise<{ retry_after_seconds: number }> {
    if (env.OTP_MOCK_ENABLED) {
      // Mock mode: no real SMS/email provider needed. Any phone/email
      // "receives" the fixed OTP_MOCK_CODE. NEVER enable in prod.
      return { retry_after_seconds: 30 };
    }

    const canResend = await canResendLoginOtp(phone);
    if (!canResend) {
      throw new AppError('RATE_LIMITED', 'Please wait before requesting another OTP');
    }

    const otp = await issueLoginOtp(phone);

    // Fire both channels in parallel. If BOTH fail, the user has no way to
    // get the OTP, so that's a real error. If only one fails (e.g. email
    // not configured), don't block login over the SMS still going out.
    const results = await Promise.allSettled([
      sendSms(phone, otp),
      email
        ? sendEmail(
            email,
            'Your Servicify login OTP',
            `<p>Your OTP is <b>${otp}</b>. It is valid for ${Math.floor(env.LOGIN_OTP_TTL_SECONDS / 60)} minutes.</p>`,
          )
        : Promise.resolve(),
    ]);

    const allFailed = results.every((r) => r.status === 'rejected');
    if (allFailed) {
      throw new AppError('INTERNAL_ERROR', 'Failed to send OTP', {
        provider_error: results.map((r) => (r.status === 'rejected' ? String(r.reason) : 'ok')).join('; '),
      });
    }

    return { retry_after_seconds: 30 };
  },

  async verifyOtp({ phone, otp, role }: VerifyOtpInput) {
    const ok = env.OTP_MOCK_ENABLED ? otp === env.OTP_MOCK_CODE : await verifyLoginOtp(phone, otp);

    if (!ok) {
      throw new AppError('OTP_INVALID', 'Incorrect or expired OTP');
    }

    // Phase 1: only the `user` (customer) role is backed here — provider/admin
    // identity resolution lands with the `providers` / `admin-override` modules.
    if (role !== 'user') {
      throw new AppError('FORBIDDEN_ROLE', 'Provider/admin login is handled by their own onboarding flow');
    }

    const { user, isNew } = await authRepository.findOrCreateByPhone(phone);

    await writeAuditLog({
      actorId: user.id,
      actorRole: 'user',
      action: isNew ? 'user.registered' : 'user.login',
      entityType: 'user',
      entityId: user.id,
    });

    const tokens = signTokenPair(user.id, 'user');

    return {
      ...tokens,
      user: { id: user.id, phone: user.phone, is_new_user: isNew },
    };
  },

  async refresh(refreshToken: string): Promise<TokenPair> {
    let decoded: jwt.JwtPayload;
    try {
      decoded = jwt.verify(refreshToken, env.SUPABASE_JWT_SECRET) as jwt.JwtPayload;
    } catch {
      throw new AppError('UNAUTHENTICATED', 'Invalid or expired refresh token');
    }
    if (decoded.type !== 'refresh' || !decoded.sub || !decoded.role) {
      throw new AppError('UNAUTHENTICATED', 'Malformed refresh token');
    }
    return signTokenPair(decoded.sub, decoded.role as AuthRole);
  },
};
