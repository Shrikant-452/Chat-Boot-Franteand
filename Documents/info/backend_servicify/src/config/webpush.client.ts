import webpush from 'web-push';
import { env } from './env.js';

let configured = false;

export function ensureWebPushConfigured(): void {
  if (configured) return;
  if (env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY) {
    webpush.setVapidDetails('mailto:ops@servicify.example', env.VAPID_PUBLIC_KEY, env.VAPID_PRIVATE_KEY);
  }
  configured = true;
}

export { webpush };
