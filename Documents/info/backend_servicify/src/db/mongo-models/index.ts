import mongoose, { Schema } from 'mongoose';

// ============================================================================
// location_pings — GPS pings every 5-10s x thousands of providers. TTL 24h.
// ============================================================================
const locationPingSchema = new Schema(
  {
    bookingId: { type: String, required: true, index: true },
    providerId: { type: String, required: true, index: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    accuracy: Number,
    speed: Number,
    ts: { type: Date, default: Date.now, expires: 60 * 60 * 24 }, // TTL index: 24h
  },
  { collection: 'location_pings' }
);
export const LocationPingModel = mongoose.models.LocationPing ?? mongoose.model('LocationPing', locationPingSchema);

// ============================================================================
// dispatch_attempts_log — every radius-wave dispatch attempt.
// ============================================================================
const dispatchAttemptsLogSchema = new Schema(
  {
    bookingId: { type: String, required: true, index: true },
    waveNumber: { type: Number, required: true },
    radiusKm: { type: Number, required: true },
    providersNotified: { type: [String], default: [] },
    outcome: String, // accepted | timed_out | escalated
    ts: { type: Date, default: Date.now },
  },
  { collection: 'dispatch_attempts_log' }
);
export const DispatchAttemptsLogModel =
  mongoose.models.DispatchAttemptsLog ?? mongoose.model('DispatchAttemptsLog', dispatchAttemptsLogSchema);

// ============================================================================
// notification_log — every push/SMS/in-app notification sent.
// ============================================================================
const notificationLogSchema = new Schema(
  {
    recipientId: { type: String, required: true, index: true }, // user_id or provider_id
    channel: { type: String, required: true }, // fcm | web_push | sms | in_app
    template: String,
    payload: Schema.Types.Mixed,
    status: String, // sent | delivered | failed
    ts: { type: Date, default: Date.now },
  },
  { collection: 'notification_log' }
);
export const NotificationLogModel =
  mongoose.models.NotificationLog ?? mongoose.model('NotificationLog', notificationLogSchema);

// ============================================================================
// chat_messages — masked in-app chat between customer & provider.
// ============================================================================
const chatMessageSchema = new Schema(
  {
    bookingId: { type: String, required: true, index: true },
    senderId: { type: String, required: true },
    senderRole: { type: String, required: true }, // customer | provider
    text: { type: String, required: true },
    ts: { type: Date, default: Date.now },
    readAt: Date,
  },
  { collection: 'chat_messages' }
);
export const ChatMessageModel = mongoose.models.ChatMessage ?? mongoose.model('ChatMessage', chatMessageSchema);

// ============================================================================
// audit_logs — hash-chained, tamper-evident. See utils/hash-chain.util.ts
// for the writer/verifier; this file only defines the shape.
// ============================================================================
const auditLogSchema = new Schema(
  {
    actorId: String,
    actorRole: String,
    action: { type: String, required: true },
    entityType: { type: String, required: true },
    entityId: { type: String, required: true },
    before: Schema.Types.Mixed,
    after: Schema.Types.Mixed,
    ip: String,
    device: String,
    prevHash: { type: String, required: true },
    hash: { type: String, required: true },
    ts: { type: Date, default: Date.now },
  },
  { collection: 'audit_logs' }
);
export const AuditLogModel = mongoose.models.AuditLog ?? mongoose.model('AuditLog', auditLogSchema);

// ============================================================================
// analytics_events — generic business/product event stream.
// ============================================================================
const analyticsEventSchema = new Schema(
  {
    eventName: { type: String, required: true, index: true },
    actorId: String,
    actorRole: String,
    props: Schema.Types.Mixed,
    ts: { type: Date, default: Date.now },
  },
  { collection: 'analytics_events' }
);
export const AnalyticsEventModel =
  mongoose.models.AnalyticsEvent ?? mongoose.model('AnalyticsEvent', analyticsEventSchema);

// ============================================================================
// device_sessions — login/logout + FCM token per device, powers push + team-activity.
// ============================================================================
const deviceSessionSchema = new Schema(
  {
    ownerId: { type: String, required: true, index: true }, // user_id or provider_id
    deviceId: { type: String, required: true },
    platform: String, // web | android | ios
    fcmToken: String,
    loginAt: { type: Date, default: Date.now },
    logoutAt: Date,
    ip: String,
  },
  { collection: 'device_sessions' }
);
export const DeviceSessionModel =
  mongoose.models.DeviceSession ?? mongoose.model('DeviceSession', deviceSessionSchema);

// ============================================================================
// fraud_signal_events — trust-score/fraud engine inputs.
// ============================================================================
const fraudSignalEventSchema = new Schema(
  {
    entityType: { type: String, required: true }, // user | provider | booking
    entityId: { type: String, required: true, index: true },
    signalType: { type: String, required: true },
    score: Number,
    details: Schema.Types.Mixed,
    ts: { type: Date, default: Date.now },
  },
  { collection: 'fraud_signal_events' }
);
export const FraudSignalEventModel =
  mongoose.models.FraudSignalEvent ?? mongoose.model('FraudSignalEvent', fraudSignalEventSchema);

// ============================================================================
// dispute_evidence_snapshots — immutable evidence captured at dispute-open time.
// ============================================================================
const disputeEvidenceSnapshotSchema = new Schema(
  {
    complaintId: { type: String, required: true, index: true },
    snapshotType: { type: String, required: true }, // booking_timeline | chat_transcript | location_trail | payment_record
    data: Schema.Types.Mixed,
    ts: { type: Date, default: Date.now },
  },
  { collection: 'dispute_evidence_snapshots' }
);
export const DisputeEvidenceSnapshotModel =
  mongoose.models.DisputeEvidenceSnapshot ?? mongoose.model('DisputeEvidenceSnapshot', disputeEvidenceSnapshotSchema);
