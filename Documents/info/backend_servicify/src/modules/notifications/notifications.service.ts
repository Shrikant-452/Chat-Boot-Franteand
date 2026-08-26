import { getMessaging } from 'firebase-admin/messaging';
import { getFcmApp } from '../../config/fcm.client.js';
import { env } from '../../config/env.js';
import { logger } from '../../config/logger.js';
import { notificationsRepository } from './notifications.repository.js';

export const notificationsService = {
  async registerDevice(ownerId: string, deviceId: string, platform: string, fcmToken?: string, ip?: string) {
    await notificationsRepository.upsertDeviceSession(ownerId, deviceId, platform, fcmToken, ip);
  },

  async send(recipientId: string, template: string, title: string, body: string, data: Record<string, string> = {}) {
    const tokens = await notificationsRepository.findActiveTokensForOwner(recipientId);

    if (tokens.length === 0 || !env.FCM_PROJECT_ID) {
      // No device registered, or FCM not configured in this environment —
      // still log the attempt so the notification is auditable.
      await notificationsRepository.logNotification(recipientId, 'fcm', template, { title, body, data }, 'skipped_no_token');
      return { sent: 0 };
    }

    try {
      const messaging = getMessaging(getFcmApp());
      const result = await messaging.sendEachForMulticast({
        tokens,
        notification: { title, body },
        data,
      });
      await notificationsRepository.logNotification(
        recipientId,
        'fcm',
        template,
        { title, body, data },
        result.failureCount === 0 ? 'sent' : 'partial_failure'
      );
      return { sent: result.successCount };
    } catch (err) {
      logger.error('FCM send failed', { err: err instanceof Error ? err.message : String(err) });
      await notificationsRepository.logNotification(recipientId, 'fcm', template, { title, body }, 'failed');
      return { sent: 0 };
    }
  },
};
