import { AppError } from '../../utils/app-error.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { verificationRepository } from './verification.repository.js';

const REQUIRED_DOC_TYPES = ['id_proof', 'address_proof', 'police_verification'];

export const verificationService = {
  async uploadDocument(providerId: string, docType: string, storagePath: string, uploadedBy: string) {
    const doc = await verificationRepository.createDocument({
      providerId,
      docType,
      storagePath,
      uploadedBy,
      status: 'pending',
    });
    await writeAuditLog({
      actorId: uploadedBy,
      action: 'verification.document_uploaded',
      entityType: 'verification_document',
      entityId: doc.id,
      after: { doc_type: docType },
    });
    return doc;
  },

  // Segregation of duty: the inspector who FIELD-COLLECTED a document (uploaded_by)
  // must never be the same person who APPROVES it (reviewed_by). Self-review is
  // the classic fraud vector in field-verification systems.
  async reviewDocument(docId: string, reviewerId: string, status: 'approved' | 'rejected', remarks?: string) {
    const doc = await verificationRepository.findDocumentById(docId);
    if (!doc) throw new AppError('NOT_FOUND', 'Verification document not found');

    if (doc.uploadedBy && doc.uploadedBy === reviewerId) {
      throw new AppError('SEGREGATION_OF_DUTY_VIOLATION', 'You cannot review a document you personally collected/uploaded');
    }

    const updated = await verificationRepository.reviewDocument(docId, reviewerId, status, remarks);

    await writeAuditLog({
      actorId: reviewerId,
      action: `verification.document_${status}`,
      entityType: 'verification_document',
      entityId: docId,
      before: { status: doc.status },
      after: { status },
    });

    if (status === 'approved') {
      await this.checkAndActivate(doc.providerId);
    }

    return updated;
  },

  async recordSkillTest(providerId: string, category: string, score: number, passed: boolean, videoPath?: string, reviewedBy?: string) {
    const result = await verificationRepository.recordSkillTest({
      providerId,
      category,
      score: score.toString(),
      passed,
      videoSubmissionPath: videoPath,
      reviewedBy,
    });

    if (passed) await this.checkAndActivate(providerId);
    return result;
  },

  async checkAndActivate(providerId: string) {
    const docsOk = await verificationRepository.allRequiredDocsApproved(providerId, REQUIRED_DOC_TYPES);
    if (!docsOk) return null;

    const provider = await verificationRepository.activateProvider(providerId);
    if (provider) {
      await writeAuditLog({
        actorRole: 'system',
        action: 'provider.activated',
        entityType: 'provider',
        entityId: providerId,
      });
    }
    return provider;
  },

  async listDocumentsForProvider(providerId: string) {
    return verificationRepository.listDocumentsForProvider(providerId);
  },
};
