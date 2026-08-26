import { AppError } from '../../utils/app-error.util.js';
import { ledgerRepository } from './ledger.repository.js';
import { paymentsRepository } from '../payments/payments.repository.js';

// Commission tiers per spec — lower cut for higher-trust providers.
const COMMISSION_PERCENT: Record<string, number> = {
  new: 25,
  established: 20,
  top_rated: 15,
  pro_subscriber: 10,
};

export const ledgerService = {
  async creditProviderForBooking(bookingId: string) {
    const booking = await paymentsRepository.findBookingById(bookingId);
    if (!booking?.providerId) throw new AppError('NOT_FOUND', 'Booking has no assigned provider');

    const provider = await ledgerRepository.findProviderById(booking.providerId);
    if (!provider) throw new AppError('NOT_FOUND', 'Provider not found');

    const commissionPercent = COMMISSION_PERCENT[provider.commissionTier ?? 'new'] ?? COMMISSION_PERCENT.new;
    const serviceAmountPaise = booking.basePricePaise; // convenience fee + GST are platform revenue, not provider earnings
    const commissionPaise = Math.round((serviceAmountPaise * commissionPercent) / 100);
    const earningPaise = serviceAmountPaise - commissionPaise;

    await ledgerRepository.appendEntry({
      providerId: provider.id,
      bookingId,
      entryType: 'earning',
      amountPaise: earningPaise,
    });

    return { earningPaise, commissionPaise, commissionPercent };
  },

  async listForProvider(providerId: string) {
    return ledgerRepository.listForProvider(providerId);
  },
};
