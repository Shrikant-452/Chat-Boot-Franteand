import { v4 as uuidv4 } from 'uuid';
import { AppError } from '../../utils/app-error.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { ledgerRepository } from './ledger.repository.js';
import { payoutsRepository } from './payouts.repository.js';

const MIN_PAYOUT_PAISE = 10000; // ₹100 threshold

export const payoutsService = {
  // Called by the weekly payout-cycle BullMQ worker. Every provider above
  // threshold gets exactly one payout row per cycle (idempotency key scoped
  // to provider+cycle, so re-running the job is always safe).
  async runWeeklyCycle(cycleId: string) {
    const payable = await ledgerRepository.listPayableProviders(MIN_PAYOUT_PAISE);
    const results = [];

    for (const p of payable) {
      const idempotencyKey = `payout:${cycleId}:${p.provider_id}`;
      const existing = await payoutsRepository.findByIdempotencyKey(idempotencyKey);
      if (existing) {
        results.push(existing);
        continue;
      }

      const payout = await payoutsRepository.create({
        providerId: p.provider_id,
        amountPaise: p.balance_after_paise,
        status: 'pending',
        idempotencyKey,
        scheduledFor: new Date(),
      });

      await ledgerRepository.appendEntry({
        providerId: p.provider_id,
        entryType: 'payout',
        amountPaise: -p.balance_after_paise, // debit — balance goes to zero
      });

      await writeAuditLog({
        actorRole: 'system',
        action: 'payout.scheduled',
        entityType: 'payout',
        entityId: payout.id,
        after: { provider_id: p.provider_id, amount_paise: p.balance_after_paise },
      });

      results.push(payout);
    }

    return results;
  },

  async markCompleted(payoutId: string, actor: { id?: string; role?: string }) {
    const payout = await payoutsRepository.markCompleted(payoutId);
    if (!payout) throw new AppError('NOT_FOUND', 'Payout not found');
    await writeAuditLog({
      actorId: actor.id,
      actorRole: actor.role,
      action: 'payout.completed',
      entityType: 'payout',
      entityId: payoutId,
    });
    return payout;
  },

  async listForProvider(providerId: string) {
    return payoutsRepository.listForProvider(providerId);
  },

  newCycleId(): string {
    return uuidv4();
  },
};
