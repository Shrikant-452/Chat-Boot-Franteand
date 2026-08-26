import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { pinoHttp } from 'pino-http';

import { requestIdMiddleware } from './middlewares/request-id.middleware.js';
import { auditMiddleware } from './middlewares/audit.middleware.js';
import { errorMiddleware, notFoundHandler } from './middlewares/error.middleware.js';
import { standardApiLimiter } from './middlewares/rate-limit.middleware.js';
import { isPostgresHealthy } from './config/postgres.client.js';
import { isMongoHealthy } from './config/mongo.client.js';
import { isRedisHealthy } from './config/redis.client.js';

import { authRouter } from './modules/auth/auth.routes.js';
import { categoriesPricingRouter } from './modules/categories-pricing/categories-pricing.routes.js';
import { bookingRouter } from './modules/booking/booking.routes.js';
import { dispatchRouter } from './modules/dispatch/dispatch.routes.js';
import { serviceOtpRouter } from './modules/service-otp/service-otp.routes.js';
import { trackingRouter } from './modules/tracking/tracking.routes.js';
import { paymentsRouter, paymentsWebhookRouter } from './modules/payments/payments.routes.js';
import { payoutsRouter } from './modules/payouts/payouts.routes.js';
import { providersRouter } from './modules/providers/providers.routes.js';
import { verificationRouter } from './modules/verification/verification.routes.js';
import { notificationsRouter } from './modules/notifications/notifications.routes.js';
import { ratingsRouter } from './modules/ratings/ratings.routes.js';
import { complaintsRouter } from './modules/complaints/complaints.routes.js';
import { teamActivityRouter } from './modules/team-activity/team-activity.routes.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(compression());
  app.use(cookieParser());

  // Webhook routes need the RAW request body for HMAC verification — they
  // must be mounted before express.json() or the body would already be
  // parsed/re-serialized (breaking signature verification) by the time it
  // gets there.
  app.use('/api/v1/payments/webhooks', paymentsWebhookRouter);

  app.use(express.json({ limit: '2mb' }));
  app.use(requestIdMiddleware);
  app.use(pinoHttp({ genReqId: (req: express.Request) => req.requestId }));
  app.use(auditMiddleware);

  // Readiness probe checks real dependency connectivity, not just "process is up".
  app.get('/api/v1/health', async (_req, res) => {
    const [postgresOk, mongoOk] = await Promise.all([isPostgresHealthy(), Promise.resolve(isMongoHealthy())]);
    const redisOk = isRedisHealthy();
    const healthy = postgresOk && mongoOk && redisOk;
    res.status(healthy ? 200 : 503).json({
      success: healthy,
      dependencies: { postgres: postgresOk, mongo: mongoOk, redis: redisOk },
    });
  });

  app.use('/api/v1/auth', standardApiLimiter, authRouter);
  app.use('/api/v1/categories', standardApiLimiter, categoriesPricingRouter);
  app.use('/api/v1/bookings', standardApiLimiter, bookingRouter);
  app.use('/api/v1/dispatch', standardApiLimiter, dispatchRouter);
  app.use('/api/v1/service-otp', standardApiLimiter, serviceOtpRouter);
  app.use('/api/v1/tracking', standardApiLimiter, trackingRouter);
  app.use('/api/v1/payments', standardApiLimiter, paymentsRouter);
  app.use('/api/v1/payouts', standardApiLimiter, payoutsRouter);
  app.use('/api/v1/providers', standardApiLimiter, providersRouter);
  app.use('/api/v1/verification', standardApiLimiter, verificationRouter);
  app.use('/api/v1/notifications', standardApiLimiter, notificationsRouter);
  app.use('/api/v1/bookings', standardApiLimiter, ratingsRouter); // POST /bookings/:bookingId/rate
  app.use('/api/v1/complaints', standardApiLimiter, complaintsRouter);
  app.use('/api/v1/team', standardApiLimiter, teamActivityRouter);

  app.use(notFoundHandler);
  app.use(errorMiddleware);

  return app;
}
