import crypto from 'node:crypto';
import { AuditLogModel } from '../db/mongo-models/index.js';

// audit_logs collection — append-only, hash-chained so tampering is detectable.
// Each entry's `hash` covers its own content + the previous entry's hash.
// Schema lives in db/mongo-models/index.ts (single source of truth for all
// Mongo collections); this file only owns the hashing logic.

const GENESIS_HASH = '0'.repeat(64);

function computeHash(prevHash: string, payload: Record<string, unknown>): string {
  const canonical = JSON.stringify(payload, Object.keys(payload).sort());
  return crypto.createHash('sha256').update(prevHash + canonical).digest('hex');
}

export interface AuditEntryInput {
  actorId?: string;
  actorRole?: string;
  action: string;
  entityType: string;
  entityId: string;
  before?: unknown;
  after?: unknown;
  ip?: string;
  device?: string;
}

export async function writeAuditLog(entry: AuditEntryInput): Promise<void> {
  const last = await AuditLogModel.findOne().sort({ ts: -1 }).lean();
  const prevHash = (last as { hash?: string } | null)?.hash ?? GENESIS_HASH;

  const payload = {
    actorId: entry.actorId ?? null,
    actorRole: entry.actorRole ?? null,
    action: entry.action,
    entityType: entry.entityType,
    entityId: entry.entityId,
    before: entry.before ?? null,
    after: entry.after ?? null,
    ip: entry.ip ?? null,
    device: entry.device ?? null,
  };

  const hash = computeHash(prevHash, payload);

  await AuditLogModel.create({ ...payload, prevHash, hash, ts: new Date() });
}

// Verifies the full chain is unbroken — run as an admin/ops job, not on the hot path.
export async function verifyAuditChain(): Promise<{ valid: boolean; brokenAtId?: string }> {
  const entries = await AuditLogModel.find().sort({ ts: 1 }).lean();
  let expectedPrev = GENESIS_HASH;

  for (const e of entries as Array<Record<string, unknown> & { _id: unknown }>) {
    const { prevHash, hash, ...rest } = e as Record<string, unknown>;
    const payload = {
      actorId: rest.actorId,
      actorRole: rest.actorRole,
      action: rest.action,
      entityType: rest.entityType,
      entityId: rest.entityId,
      before: rest.before,
      after: rest.after,
      ip: rest.ip,
      device: rest.device,
    };
    if (prevHash !== expectedPrev || hash !== computeHash(expectedPrev, payload)) {
      return { valid: false, brokenAtId: String(e._id) };
    }
    expectedPrev = hash as string;
  }
  return { valid: true };
}
