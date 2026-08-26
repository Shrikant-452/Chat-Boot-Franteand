import { AppError } from '../../utils/app-error.util.js';
import { encodeGeohash } from '../../utils/geohash.util.js';
import { writeAuditLog } from '../../utils/hash-chain.util.js';
import { db } from '../../config/postgres.client.js';
import { providers } from '../../db/schema.js';
import { eq } from 'drizzle-orm';
import { providersRepository } from './providers.repository.js';
import type { RegisterProviderInput } from './providers.validator.js';

export const providersService = {
  // Registration alone does NOT grant `active` status — that's earned via the
  // verification module's 4-layer flow (id proof, address, police check, skill test).
  async register(input: RegisterProviderInput) {
    const existing = await providersRepository.findByPhone(input.phone);
    if (existing) throw new AppError('VALIDATION_ERROR', 'A provider with this phone number already exists');

    const provider = await providersRepository.create({
      phone: input.phone,
      fullName: input.full_name,
      gender: input.gender,
      categories: input.categories,
      homeCity: input.home_city,
      status: 'pending_verification',
    });

    await writeAuditLog({
      actorId: provider.id,
      actorRole: 'provider',
      action: 'provider.registered',
      entityType: 'provider',
      entityId: provider.id,
    });

    return provider;
  },

  async getById(providerId: string) {
    const provider = await providersRepository.findById(providerId);
    if (!provider) throw new AppError('NOT_FOUND', 'Provider not found');
    return provider;
  },

  async setOnlineStatus(providerId: string, status: 'online' | 'offline') {
    const provider = await this.getById(providerId);
    if (status === 'online' && provider.status !== 'active') {
      throw new AppError('FORBIDDEN_ROLE', 'Only fully verified providers can go online');
    }
    return providersRepository.setOnlineStatus(providerId, status);
  },

  async updateLocation(providerId: string, lat: number, lng: number) {
    await db
      .update(providers)
      .set({ currentLat: lat, currentLng: lng, currentGeohash: encodeGeohash(lat, lng), lastActiveAt: new Date() })
      .where(eq(providers.id, providerId));
  },
};
