import {
  pgTable,
  uuid,
  varchar,
  boolean,
  bigint,
  integer,
  numeric,
  text,
  timestamp,
  doublePrecision,
  primaryKey,
  unique,
} from 'drizzle-orm/pg-core';

// ============================================================================
// USERS & ADDRESSES
// ============================================================================

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  phone: varchar('phone', { length: 15 }).notNull().unique(),
  email: varchar('email', { length: 255 }).unique(),
  fullName: varchar('full_name', { length: 120 }),
  gender: varchar('gender', { length: 20 }), // used ONLY for women-priority dispatch matching
  isVerified: boolean('is_verified').default(false),
  walletBalancePaise: bigint('wallet_balance_paise', { mode: 'number' }).default(0),
  referralCode: varchar('referral_code', { length: 20 }).unique(),
  referredBy: uuid('referred_by'),
  status: varchar('status', { length: 20 }).default('active'), // active | suspended | deleted
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});

export const addresses = pgTable('addresses', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  label: varchar('label', { length: 30 }), // home/work/other
  line1: text('line1').notNull(),
  line2: text('line2'),
  city: varchar('city', { length: 60 }),
  state: varchar('state', { length: 60 }),
  pincode: varchar('pincode', { length: 10 }),
  lat: doublePrecision('lat').notNull(),
  lng: doublePrecision('lng').notNull(),
  geohash: varchar('geohash', { length: 12 }).notNull(), // indexed, used for dispatch radius queries
  isDefault: boolean('is_default').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// ============================================================================
// PROVIDERS
// ============================================================================

export const providers = pgTable('providers', {
  id: uuid('id').primaryKey().defaultRandom(),
  phone: varchar('phone', { length: 15 }).notNull().unique(),
  fullName: varchar('full_name', { length: 120 }).notNull(),
  gender: varchar('gender', { length: 20 }),
  categories: text('categories').array().notNull(), // ['electrician','plumber']
  status: varchar('status', { length: 20 }).default('pending_verification'), // pending_verification | active | suspended | rejected
  onlineStatus: varchar('online_status', { length: 10 }).default('offline'), // online | offline
  lastActiveAt: timestamp('last_active_at', { withTimezone: true }),
  currentLat: doublePrecision('current_lat'),
  currentLng: doublePrecision('current_lng'),
  currentGeohash: varchar('current_geohash', { length: 12 }),
  trustScore: numeric('trust_score', { precision: 4, scale: 2 }).default('50.0'),
  ratingAvg: numeric('rating_avg', { precision: 3, scale: 2 }).default('0'),
  ratingCount: integer('rating_count').default(0),
  acceptanceRate: numeric('acceptance_rate', { precision: 5, scale: 2 }).default('0'),
  commissionTier: varchar('commission_tier', { length: 20 }).default('new'), // new | established | top_rated | pro_subscriber
  bankAccountId: uuid('bank_account_id'), // FK to payout_accounts, restricted-access table
  homeCity: varchar('home_city', { length: 60 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});

// Separate, RLS-restricted table for sensitive bank data.
export const payoutAccounts = pgTable('payout_accounts', {
  id: uuid('id').primaryKey().defaultRandom(),
  providerId: uuid('provider_id').notNull().references(() => providers.id),
  accountNumberEncrypted: text('account_number_encrypted').notNull(),
  ifsc: varchar('ifsc', { length: 15 }).notNull(),
  upiId: varchar('upi_id', { length: 80 }),
  verified: boolean('verified').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// ============================================================================
// VERIFICATION (4-layer)
// ============================================================================

export const verificationDocuments = pgTable('verification_documents', {
  id: uuid('id').primaryKey().defaultRandom(),
  providerId: uuid('provider_id').notNull().references(() => providers.id),
  docType: varchar('doc_type', { length: 30 }).notNull(), // id_proof | address_proof | police_verification | skill_certificate
  storagePath: text('storage_path').notNull(),
  uploadedBy: uuid('uploaded_by'), // inspector_id if field-collected, else provider_id
  status: varchar('status', { length: 20 }).default('pending'), // pending | approved | rejected
  reviewedBy: uuid('reviewed_by'), // MUST NOT equal uploadedBy if it's an inspector (segregation of duty, enforced in service layer)
  reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
  remarks: text('remarks'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

export const skillTests = pgTable('skill_tests', {
  id: uuid('id').primaryKey().defaultRandom(),
  providerId: uuid('provider_id').notNull().references(() => providers.id),
  category: varchar('category', { length: 40 }),
  score: numeric('score', { precision: 5, scale: 2 }),
  passed: boolean('passed'),
  videoSubmissionPath: text('video_submission_path'),
  reviewedBy: uuid('reviewed_by'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// ============================================================================
// CATEGORIES & PRICING (server is source of truth for price)
// ============================================================================

export const categories = pgTable('categories', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 80 }).notNull(),
  slug: varchar('slug', { length: 80 }).unique(),
  iconUrl: text('icon_url'),
  basePricePaise: bigint('base_price_paise', { mode: 'number' }).notNull(),
  gstPercent: numeric('gst_percent', { precision: 4, scale: 2 }).default('18.0'),
  active: boolean('active').default(true),
  cityAvailability: text('city_availability').array(), // array of city slugs where offered
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// Surge, city-multiplier, etc — all server-evaluated.
export const pricingRules = pgTable('pricing_rules', {
  id: uuid('id').primaryKey().defaultRandom(),
  categoryId: uuid('category_id').references(() => categories.id),
  ruleType: varchar('rule_type', { length: 30 }), // surge | city_multiplier | member_discount
  multiplier: numeric('multiplier', { precision: 4, scale: 2 }),
  activeFrom: timestamp('active_from', { withTimezone: true }),
  activeTo: timestamp('active_to', { withTimezone: true }),
  geohashPrefix: varchar('geohash_prefix', { length: 8 }), // scope surge to a geographic cell
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// ============================================================================
// BOOKINGS (the core state machine)
// ============================================================================

export const bookings = pgTable('bookings', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  categoryId: uuid('category_id').notNull().references(() => categories.id),
  addressId: uuid('address_id').notNull().references(() => addresses.id),
  providerId: uuid('provider_id').references(() => providers.id), // null until assigned
  status: varchar('status', { length: 30 }).notNull().default('created'),
  // created -> dispatching -> assigned -> accepted -> enroute -> arrived -> started -> completed -> paid -> closed
  // (or) -> cancelled | expired | disputed at various points
  scheduledAt: timestamp('scheduled_at', { withTimezone: true }), // null = ASAP booking
  isRecurring: boolean('is_recurring').default(false),
  recurrenceRule: text('recurrence_rule'),
  basePricePaise: bigint('base_price_paise', { mode: 'number' }).notNull(),
  surgeMultiplier: numeric('surge_multiplier', { precision: 4, scale: 2 }).default('1.0'),
  convenienceFeePaise: bigint('convenience_fee_paise', { mode: 'number' }).notNull().default(1900),
  gstPaise: bigint('gst_paise', { mode: 'number' }).notNull(),
  discountPaise: bigint('discount_paise', { mode: 'number' }).default(0),
  totalPricePaise: bigint('total_price_paise', { mode: 'number' }).notNull(), // ALWAYS server-computed
  paymentMethod: varchar('payment_method', { length: 20 }), // online | cash
  idempotencyKey: varchar('idempotency_key', { length: 80 }).notNull().unique(),
  isWomenPriority: boolean('is_women_priority').default(false),
  cancelledBy: varchar('cancelled_by', { length: 10 }),
  cancellationReason: text('cancellation_reason'),
  cancellationFeePaise: bigint('cancellation_fee_paise', { mode: 'number' }).default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});

// Append-only, powers dispute evidence timeline.
export const bookingStateTransitions = pgTable('booking_state_transitions', {
  id: uuid('id').primaryKey().defaultRandom(),
  bookingId: uuid('booking_id').notNull().references(() => bookings.id),
  fromStatus: varchar('from_status', { length: 30 }),
  toStatus: varchar('to_status', { length: 30 }),
  changedBy: uuid('changed_by'),
  changedByRole: varchar('changed_by_role', { length: 20 }),
  reason: text('reason'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// ============================================================================
// PAYMENTS / PAYOUTS / LEDGER
// ============================================================================

export const payments = pgTable('payments', {
  id: uuid('id').primaryKey().defaultRandom(),
  bookingId: uuid('booking_id').notNull().references(() => bookings.id),
  gateway: varchar('gateway', { length: 20 }).default('razorpay'),
  gatewayOrderId: varchar('gateway_order_id', { length: 100 }),
  gatewayPaymentId: varchar('gateway_payment_id', { length: 100 }),
  amountPaise: bigint('amount_paise', { mode: 'number' }).notNull(),
  status: varchar('status', { length: 20 }).default('created'), // created|paid|failed|refunded
  idempotencyKey: varchar('idempotency_key', { length: 80 }).notNull().unique(),
  webhookVerified: boolean('webhook_verified').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// Append-only, provider's source of truth for earnings.
export const ledgerEntries = pgTable('ledger_entries', {
  id: uuid('id').primaryKey().defaultRandom(),
  providerId: uuid('provider_id').notNull().references(() => providers.id),
  bookingId: uuid('booking_id').references(() => bookings.id),
  entryType: varchar('entry_type', { length: 20 }), // earning | commission_deduction | bonus | penalty | payout
  amountPaise: bigint('amount_paise', { mode: 'number' }).notNull(), // signed: positive = credit, negative = debit
  balanceAfterPaise: bigint('balance_after_paise', { mode: 'number' }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

export const payouts = pgTable('payouts', {
  id: uuid('id').primaryKey().defaultRandom(),
  providerId: uuid('provider_id').notNull().references(() => providers.id),
  amountPaise: bigint('amount_paise', { mode: 'number' }).notNull(),
  status: varchar('status', { length: 20 }).default('pending'), // pending|processing|completed|failed
  idempotencyKey: varchar('idempotency_key', { length: 80 }).notNull().unique(),
  scheduledFor: timestamp('scheduled_for', { withTimezone: true }),
  processedAt: timestamp('processed_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// ============================================================================
// SUBSCRIPTIONS (Servicify Plus / Pro / AMC)
// ============================================================================

export const subscriptions = pgTable('subscriptions', {
  id: uuid('id').primaryKey().defaultRandom(),
  ownerId: uuid('owner_id').notNull(), // user_id or provider_id depending on plan_type
  ownerType: varchar('owner_type', { length: 10 }).notNull(), // user | provider
  planType: varchar('plan_type', { length: 20 }).notNull(), // plus | pro | amc
  categoryId: uuid('category_id').references(() => categories.id), // for AMC (tied to a service type)
  status: varchar('status', { length: 20 }).default('active'), // active | cancelled | expired
  visitsRemaining: integer('visits_remaining'), // for AMC bundles
  renewedAt: timestamp('renewed_at', { withTimezone: true }),
  expiresAt: timestamp('expires_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// ============================================================================
// RATINGS (two-sided)
// ============================================================================

export const ratings = pgTable(
  'ratings',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    bookingId: uuid('booking_id').notNull().references(() => bookings.id),
    ratedBy: varchar('rated_by', { length: 10 }).notNull(), // customer | provider
    raterId: uuid('rater_id').notNull(),
    rateeId: uuid('ratee_id').notNull(),
    stars: integer('stars').notNull(), // CHECK 1-5 enforced at DB level via migration
    comment: text('comment'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    uniqBookingRater: unique().on(table.bookingId, table.ratedBy),
  })
);

// ============================================================================
// COMPLAINTS / DISPUTES
// ============================================================================

export const complaints = pgTable('complaints', {
  id: uuid('id').primaryKey().defaultRandom(),
  bookingId: uuid('booking_id').references(() => bookings.id),
  raisedBy: uuid('raised_by').notNull(),
  raisedByRole: varchar('raised_by_role', { length: 10 }),
  category: varchar('category', { length: 30 }), // payment | quality | safety | no_show | other
  description: text('description'),
  status: varchar('status', { length: 20 }).default('open'), // open|investigating|resolved|escalated
  slaDueAt: timestamp('sla_due_at', { withTimezone: true }), // SLA timer
  resolvedBy: uuid('resolved_by'),
  resolutionNotes: text('resolution_notes'),
  refundAmountPaise: bigint('refund_amount_paise', { mode: 'number' }).default(0),
  requiresDualApproval: boolean('requires_dual_approval').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  resolvedAt: timestamp('resolved_at', { withTimezone: true }),
});

// ============================================================================
// RBAC
// ============================================================================

export const adminRoles = pgTable('admin_roles', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  role: varchar('role', { length: 20 }).notNull(), // super_admin|admin|staff|inspector
  department: varchar('department', { length: 30 }), // ops|finance|growth|support (for admin scoping)
  createdBy: uuid('created_by'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

export const rbacPermissions = pgTable(
  'rbac_permissions',
  {
    role: varchar('role', { length: 20 }).notNull(),
    permissionKey: varchar('permission_key', { length: 60 }).notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.role, table.permissionKey] }),
  })
);

// ============================================================================
// CORPORATE (Phase 3)
// ============================================================================

export const corporateAccounts = pgTable('corporate_accounts', {
  id: uuid('id').primaryKey().defaultRandom(),
  companyName: varchar('company_name', { length: 150 }),
  billingType: varchar('billing_type', { length: 20 }).default('po'), // po | prepaid
  creditLimitPaise: bigint('credit_limit_paise', { mode: 'number' }).default(0),
  contactEmail: varchar('contact_email', { length: 255 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});
