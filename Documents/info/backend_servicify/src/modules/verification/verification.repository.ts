import { and, eq } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { verificationDocuments, skillTests, providers } from '../../db/schema.js';

export const verificationRepository = {
  async createDocument(values: typeof verificationDocuments.$inferInsert) {
    const rows = await db.insert(verificationDocuments).values(values).returning();
    return rows[0];
  },

  async findDocumentById(id: string) {
    const rows = await db.select().from(verificationDocuments).where(eq(verificationDocuments.id, id)).limit(1);
    return rows[0] ?? null;
  },

  async reviewDocument(id: string, reviewedBy: string, status: 'approved' | 'rejected', remarks?: string) {
    const rows = await db
      .update(verificationDocuments)
      .set({ status, reviewedBy, reviewedAt: new Date(), remarks })
      .where(eq(verificationDocuments.id, id))
      .returning();
    return rows[0];
  },

  async listDocumentsForProvider(providerId: string) {
    return db.select().from(verificationDocuments).where(eq(verificationDocuments.providerId, providerId));
  },

  async allRequiredDocsApproved(providerId: string, requiredTypes: string[]): Promise<boolean> {
    const docs = await this.listDocumentsForProvider(providerId);
    return requiredTypes.every((type) => docs.some((d) => d.docType === type && d.status === 'approved'));
  },

  async recordSkillTest(values: typeof skillTests.$inferInsert) {
    const rows = await db.insert(skillTests).values(values).returning();
    return rows[0];
  },

  async hasPassedSkillTest(providerId: string, category: string): Promise<boolean> {
    const rows = await db
      .select()
      .from(skillTests)
      .where(and(eq(skillTests.providerId, providerId), eq(skillTests.category, category), eq(skillTests.passed, true)));
    return rows.length > 0;
  },

  async activateProvider(providerId: string) {
    const rows = await db.update(providers).set({ status: 'active', updatedAt: new Date() }).where(eq(providers.id, providerId)).returning();
    return rows[0];
  },
};
