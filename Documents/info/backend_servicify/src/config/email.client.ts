import { env } from './env.js';
import { logger } from './logger.js';

// Thin wrapper over Resend's email API. Plain fetch, no SDK dependency.
export async function sendEmail(to: string, subject: string, html: string): Promise<void> {
  if (!env.RESEND_API_KEY) {
    logger.warn('RESEND_API_KEY not set — email not sent', { to });
    throw new Error('Email provider not configured (RESEND_API_KEY missing)');
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    logger.error('Resend email send failed', { status: res.status, body });
    throw new Error('Failed to send email');
  }
}
