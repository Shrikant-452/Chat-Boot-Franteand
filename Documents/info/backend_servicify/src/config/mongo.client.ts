import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from './logger.js';

export async function connectMongo(): Promise<void> {
  mongoose.set('strictQuery', true);
  await mongoose.connect(env.MONGO_URI);
  logger.info('MongoDB connected');
}

export async function disconnectMongo(): Promise<void> {
  await mongoose.disconnect();
}

export function isMongoHealthy(): boolean {
  return mongoose.connection.readyState === 1;
}
