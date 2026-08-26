import { eq } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { complaints } from '../../db/schema.js';
import { DisputeEvidenceSnapshotModel } from '../../db/mongo-models/index.js';

export const complaintsRepository = {
  async create(values: typeof complaints.$inferInsert) {
    const rows = await db.insert(complaints).values(values).returning();
    return rows[0];
  },

  async findById(id: string) {
    const rows = await db.select().from(complaints).where(eq(complaints.id, id)).limit(1);
    return rows[0] ?? null;
  },

  async resolve(
    id: string,
    resolvedBy: string,
    status: 'resolved' | 'escalated',
    resolutionNotes: string,
    refundAmountPaise: number
  ) {
    const rows = await db
      .update(complaints)
      .set({ status, resolvedBy, resolutionNotes, refundAmountPaise, resolvedAt: new Date() })
      .where(eq(complaints.id, id))
      .returning();
    return rows[0];
  },

  async snapshotEvidence(complaintId: string, snapshotType: string, data: unknown) {
    await DisputeEvidenceSnapshotModel.create({ complaintId, snapshotType, data, ts: new Date() });
  },
};
