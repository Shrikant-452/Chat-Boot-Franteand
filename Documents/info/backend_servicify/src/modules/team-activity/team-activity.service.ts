import { DeviceSessionModel, AuditLogModel } from '../../db/mongo-models/index.js';
import { verifyAuditChain } from '../../utils/hash-chain.util.js';

export const teamActivityService = {
  async recentActivity(actorRole?: string, limit = 100) {
    const query = actorRole ? { actorRole } : {};
    return AuditLogModel.find(query).sort({ ts: -1 }).limit(limit).lean();
  },

  async activeSessions(ownerId?: string) {
    const query: Record<string, unknown> = { logoutAt: { $exists: false } };
    if (ownerId) query.ownerId = ownerId;
    return DeviceSessionModel.find(query).sort({ loginAt: -1 }).lean();
  },

  async verifyIntegrity() {
    return verifyAuditChain();
  },
};
