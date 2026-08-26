# Servicify Backend

Node 20 + TypeScript + Express + Supabase (Postgres) + MongoDB + Redis + BullMQ.
Built from `02_SERVICIFY_BACKEND_PROMPT.md`, following its own §20 build order.

## Status: all Phase-1 modules built

**Full database layer — all tables/collections from §4 of the spec:**
- Postgres (Drizzle): all **19 tables**, with FKs, unique constraints, the
  `ratings.stars BETWEEN 1 AND 5` check, and the geohash/status indexes the spec
  calls out. Checked-in migration at `drizzle/0000_sweet_morg.sql`.
- MongoDB (Mongoose): all **9 collections** in `src/db/mongo-models/index.ts`.

**All 14 business modules, each with routes/controller/service/repository/validator:**

| Module | Covers |
|---|---|
| `auth` | Supabase phone OTP, custom JWT (role + permissions claims), refresh |
| `categories-pricing` | Category listing, server-computed price estimate + signed quote token |
| `booking` | State machine, idempotent creation, cancellation w/ fee logic |
| `dispatch` | Manual wave dispatch, **the atomic accept-race endpoint** (§21 A.5) |
| `service-otp` | In-person OTP + geofence gate before service can start |
| `tracking` | Socket.IO live location, enroute/arrived transitions, REST ping fallback |
| `payments` | Razorpay order creation, webhook HMAC verification + Redis event dedupe |
| `payouts` | Append-only ledger (commission tiers), weekly idempotent payout cycle |
| `providers` | Registration, online/offline, live location updates |
| `verification` | 4-layer docs + skill tests, **segregation-of-duty enforced** on reviews |
| `notifications` | Device/FCM-token registration, push send w/ logging fallback |
| `ratings` | Two-sided (customer↔provider), one rating per booking per side |
| `complaints` | SLA timer, immutable evidence snapshot, dual-approval on ₹2000+ refunds |
| `team-activity` | Admin views: recent audit activity, active sessions, hash-chain integrity check |

**Cross-cutting infrastructure:**
- Middlewares: `auth`, `rbac` (role + permission + segregation-of-duty guards),
  `rate-limit` (Redis, tiered), `idempotency` (replay-safe), `audit` (auto-logs
  mutations), `error` (standard envelope), `request-id`.
- `utils/hash-chain.util.ts`: tamper-evident audit log writer + chain verifier.
- `utils/quote-token.util.ts`: signed JWT binding a displayed price to booking creation.
- `utils/geohash.util.ts` / `geofence.util.ts`: dispatch radius + arrival verification.
- 7 BullMQ workers (`jobs/`): dispatch-wave (Wave1→Wave2→staff escalation),
  booking-timeout (20-min hard terminate), auto-offline (6h inactivity sweep),
  payout-cycle (weekly), notification-dispatch, reconciliation (nightly drift
  check), reminder (scheduled-booking 1h-before push).
- 2 Socket.IO gateways (`sockets/`): dispatch (job offers) and tracking (live
  location + Redis adapter for horizontal scale).
- `docker-compose.yml`, production `Dockerfile`, GitHub Actions CI.

**Verified in this environment:** `npm run typecheck` passes clean across all 107
source files, `npm run migrate:generate` produces the same 19-table migration with
no drift, and `npm run test:unit` passes (17 tests: auth validators, booking state
machine, currency math, OTP hashing).

**Not verified here (no outbound network access in this sandbox):** actually booting
against a live Supabase project / Postgres / Mongo / Redis / Razorpay. Fill in `.env`
from `.env.example`, run `docker compose up -d`, `npm run migrate`, then `npm run dev`
to smoke-test end to end.

## What's genuinely still missing (be aware before you treat this as done)

- **Integration/e2e tests** — only unit tests for pure functions exist. The
  concurrent-accept race condition, webhook flow, and full booking lifecycle have
  no automated test coverage yet.
- **OpenAPI/Swagger docs** — `swagger-jsdoc`/`swagger-ui-express` are installed
  but no spec has been written.
- **Circuit breaker (`opossum`) / `p-limit`** — installed per the spec's library
  list but not yet wired around the Razorpay/FCM/SMS calls.
- **Admin-override module** (staff manually reassigning/cancelling on a stuck
  booking) — referenced by the dispatch worker's Wave-2 escalation comment but
  not built as its own module.
- **Corporate/subscriptions billing logic** — tables exist; no service layer yet
  (Phase 3 per the spec).
- **React frontend** — this zip is backend-only, per the original ask.

## Local setup

```bash
cp .env.example .env   # fill in Supabase project + DB URLs
docker compose up -d   # local Postgres/Mongo/Redis
npm install
npm run migrate        # push Drizzle schema to Postgres
npm run dev            # tsx watch, http://localhost:4000
```

## Scripts

- `npm run dev` — dev server with hot reload
- `npm run build` / `npm start` — production build + run
- `npm run typecheck` / `npm run lint`
- `npm run test:unit` / `npm run test:integration`
- `npm run migrate` — push schema (dev) / `npm run migrate:generate` — generate SQL migration files
