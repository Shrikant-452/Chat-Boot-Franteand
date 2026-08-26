import { DeviceSessionModel, NotificationLogModel } from '../../db/mongo-models/index.js';

export const notificationsRepository = {
  async upsertDeviceSession(ownerId: string, deviceId: string, platform: string, fcmToken?: string, ip?: string) {
    await DeviceSessionModel.findOneAndUpdate(
      { ownerId, deviceId },
      { ownerId, deviceId, platform, fcmToken, ip, loginAt: new Date(), $unset: { logoutAt: 1 } },
      { upsert: true }
    );
  },

  async findActiveTokensForOwner(ownerId: string): Promise<string[]> {
    const sessions = await DeviceSessionModel.find({ ownerId, logoutAt: { $exists: false }, fcmToken: { $ne: null } }).lean();
    return (sessions as Array<{ fcmToken?: string }>).map((s) => s.fcmToken).filter((t): t is string => Boolean(t));
  },

  async logNotification(recipientId: string, channel: string, template: string, payload: unknown, status: string) {
    await NotificationLogModel.create({ recipientId, channel, template, payload, status, ts: new Date() });
  },
};
