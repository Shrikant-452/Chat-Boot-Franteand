import { desc, eq, sql } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { ledgerEntries, providers } from '../../db/schema.js';

export const ledgerRepository = {
  async getLastBalance(providerId: string): Promise<number> {
    const rows = await db
      .select({ balanceAfterPaise: ledgerEntries.balanceAfterPaise })
      .from(ledgerEntries)
      .where(eq(ledgerEntries.providerId, providerId))
      .orderBy(desc(ledgerEntries.createdAt))
      .limit(1);
    return rows[0]?.balanceAfterPaise ?? 0;
  },

  async appendEntry(values: Omit<typeof ledgerEntries.$inferInsert, 'balanceAfterPaise'>) {
    // Wrapped in a transaction so the read-last-balance + append is atomic
    // per provider — two concurrent bookings completing for the same
    // provider must not race on the running balance.
    return db.transaction(async (tx) => {
      const rows = await tx
        .select({ balanceAfterPaise: ledgerEntries.balanceAfterPaise })
        .from(ledgerEntries)
        .where(eq(ledgerEntries.providerId, values.providerId))
        .orderBy(desc(ledgerEntries.createdAt))
        .limit(1)
        .for('update');

      const lastBalance = rows[0]?.balanceAfterPaise ?? 0;
      const balanceAfterPaise = lastBalance + values.amountPaise;

      const inserted = await tx.insert(ledgerEntries).values({ ...values, balanceAfterPaise }).returning();
      return inserted[0];
    });
  },

  async listForProvider(providerId: string, limit = 50) {
    return db
      .select()
      .from(ledgerEntries)
      .where(eq(ledgerEntries.providerId, providerId))
      .orderBy(desc(ledgerEntries.createdAt))
      .limit(limit);
  },

  async findProviderById(providerId: string) {
    const rows = await db.select().from(providers).where(eq(providers.id, providerId)).limit(1);
    return rows[0] ?? null;
  },

  async listPayableProviders(minPayoutPaise: number) {
    // Providers whose running ledger balance exceeds the payout threshold —
    // computed via the most recent entry per provider.
    const rows = await db.execute(sql`
      SELECT DISTINCT ON (provider_id) provider_id, balance_after_paise
      FROM ledger_entries
      ORDER BY provider_id, created_at DESC
    `);
    return (rows as unknown as Array<{ provider_id: string; balance_after_paise: number }>).filter(
      (r) => r.balance_after_paise >= minPayoutPaise
    );
  },
};
