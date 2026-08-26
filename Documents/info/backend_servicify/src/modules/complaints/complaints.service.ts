import { AppError } from '../../utils/app-error.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { complaintsRepository } from './complaints.repository.js';
import { bookingService } from '../booking/booking.service.js';
import { LocationPingModel, ChatMessageModel } from '../../db/mongo-models/index.js';

const SLA_HOURS = 48;
const DUAL_APPROVAL_THRESHOLD_PAISE = 200000; // ₹2,000+ refunds need two approvers

export const complaintsService = {
  async raise(
    actor: { id: string; role: string },
    bookingId: string | undefined,
    category: string,
    description: string
  ) {
    const slaDueAt = new Date(Date.now() + SLA_HOURS * 60 * 60 * 1000);

    const complaint = await complaintsRepository.create({
      bookingId,
      raisedBy: actor.id,
      raisedByRole: actor.role,
      category,
      description,
      status: 'open',
      slaDueAt,
    });

    // Immutable evidence snapshot at open-time — booking timeline, chat, and
    // location trail can keep changing after this; the dispute record should not.
    if (bookingId) {
      const [transitions, chat, trail] = await Promise.all([
        bookingService.getById(bookingId).catch(() => null),
        ChatMessageModel.find({ bookingId }).lean(),
        LocationPingModel.find({ bookingId }).sort({ ts: -1 }).limit(200).lean(),
      ]);
      await complaintsRepository.snapshotEvidence(complaint.id, 'booking_timeline', transitions);
      await complaintsRepository.snapshotEvidence(complaint.id, 'chat_transcript', chat);
      await complaintsRepository.snapshotEvidence(complaint.id, 'location_trail', trail);
    }

    await writeAuditLog({
      actorId: actor.id,
      actorRole: actor.role,
      action: 'complaint.raised',
      entityType: 'complaint',
      entityId: complaint.id,
      after: { category, booking_id: bookingId },
    });

    return complaint;
  },

  async resolve(
    complaintId: string,
    resolver: { id: string; role: string },
    status: 'resolved' | 'escalated',
    resolutionNotes: string,
    refundAmountPaise: number,
    coApproverId?: string
  ) {
    const complaint = await complaintsRepository.findById(complaintId);
    if (!complaint) throw new AppError('NOT_FOUND', 'Complaint not found');

    if (refundAmountPaise >= DUAL_APPROVAL_THRESHOLD_PAISE) {
      if (!coApproverId || coApproverId === resolver.id) {
        throw new AppError(
          'SEGREGATION_OF_DUTY_VIOLATION',
          `Refunds of ₹${DUAL_APPROVAL_THRESHOLD_PAISE / 100}+ require a second approver`
        );
      }
    }

    const updated = await complaintsRepository.resolve(complaintId, resolver.id, status, resolutionNotes, refundAmountPaise);

    await writeAuditLog({
      actorId: resolver.id,
      actorRole: resolver.role,
      action: `complaint.${status}`,
      entityType: 'complaint',
      entityId: complaintId,
      after: { refund_amount_paise: refundAmountPaise, co_approver_id: coApproverId },
    });

    return updated;
  },
};
