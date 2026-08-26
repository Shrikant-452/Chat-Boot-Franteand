import http from 'node:http';
import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { connectMongo, disconnectMongo } from './config/mongo.client.js';
import { redis } from './config/redis.client.js';

import { registerDispatchGateway } from './sockets/dispatch.gateway.js';
import { registerTrackingGateway } from './sockets/tracking.gateway.js';

import { startDispatchWaveWorker } from './jobs/dispatch-wave.worker.js';
import { startBookingTimeoutWorker } from './jobs/booking-timeout.worker.js';
import { startAutoOfflineWorker, scheduleAutoOffline } from './jobs/auto-offline.worker.js';
import { startPayoutCycleWorker, schedulePayoutCycle } from './jobs/payout-cycle.worker.js';
import { startNotificationDispatchWorker } from './jobs/notification-dispatch.worker.js';
import { startReconciliationWorker, scheduleReconciliation } from './jobs/reconciliation.worker.js';
import { startReminderWorker } from './jobs/reminder.worker.js';

async function main() {
  await connectMongo();

  const app = createApp();
  const httpServer = http.createServer(app);

  const io = new Server(httpServer, { cors: { origin: '*' } });
  io.adapter(createAdapter(redis.duplicate(), redis.duplicate()));
  registerDispatchGateway(io);
  registerTrackingGateway(io);

  const workers = [
    startDispatchWaveWorker(),
    startBookingTimeoutWorker(),
    startAutoOfflineWorker(),
    startPayoutCycleWorker(),
    startNotificationDispatchWorker(),
    startReconciliationWorker(),
    startReminderWorker(),
  ];

  await Promise.all([scheduleAutoOffline(), schedulePayoutCycle(), scheduleReconciliation()]);

  httpServer.listen(env.PORT, () => {
    logger.info(`servicify-backend listening on :${env.PORT} [${env.NODE_ENV}]`);
  });

  async function shutdown(signal: string) {
    logger.info(`Received ${signal}, shutting down gracefully...`);
    await Promise.all(workers.map((w) => w.close()));
    httpServer.close(async () => {
      await disconnectMongo();
      redis.disconnect();
      logger.info('Shutdown complete');
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  }

  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
}

main().catch((err) => {
  logger.error('Fatal boot error', { err: err instanceof Error ? err.message : String(err) });
  process.exit(1);
});
