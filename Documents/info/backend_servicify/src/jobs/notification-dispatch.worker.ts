import { Worker } from 'bullmq';
import { makeQueueConnection, notificationQueue } from './queues.js';
import { notificationsService } from '../modules/notifications/notifications.service.js';
import { logger } from '../config/logger.js';

interface NotificationJobData {
  recipientId: string;
  template: string;
  title: string;
  body: string;
  data?: Record<string, string>;
}

export function startNotificationDispatchWorker(): Worker<NotificationJobData> {
  const worker = new Worker<NotificationJobData>(
    'notification-dispatch',
    async (job) => {
      await notificationsService.send(job.data.recipientId, job.data.template, job.data.title, job.data.body, job.data.data);
    },
    { connection: makeQueueConnection() }
  );
  worker.on('failed', (job, err) => logger.error('notification-dispatch job failed', { jobId: job?.id, err: err.message }));
  return worker;
}

export async function enqueueNotification(data: NotificationJobData): Promise<void> {
  await notificationQueue.add('send', data);
}
