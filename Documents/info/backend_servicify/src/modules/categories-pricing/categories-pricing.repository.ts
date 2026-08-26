import { and, eq } from 'drizzle-orm';
import { db } from '../../config/postgres.client.js';
import { categories, pricingRules, addresses } from '../../db/schema.js';

export const categoriesPricingRepository = {
  async findActiveCategory(categoryId: string) {
    const rows = await db.select().from(categories).where(and(eq(categories.id, categoryId), eq(categories.active, true))).limit(1);
    return rows[0] ?? null;
  },

  async findAddress(addressId: string) {
    const rows = await db.select().from(addresses).where(eq(addresses.id, addressId)).limit(1);
    return rows[0] ?? null;
  },

  async findActiveSurgeRule(categoryId: string, geohashPrefix: string) {
    const now = new Date();
    const rules = await db.select().from(pricingRules).where(
      and(eq(pricingRules.categoryId, categoryId), eq(pricingRules.ruleType, 'surge'))
    );
    // Scope to geohash cell + active time window — done in app code since the
    // geohash match is a prefix comparison, not an exact one.
    return (
      rules.find(
        (r) =>
          (!r.geohashPrefix || geohashPrefix.startsWith(r.geohashPrefix)) &&
          (!r.activeFrom || r.activeFrom <= now) &&
          (!r.activeTo || r.activeTo >= now)
      ) ?? null
    );
  },

  async listActiveCategories(citySlug?: string) {
    const rows = await db.select().from(categories).where(eq(categories.active, true));
    if (!citySlug) return rows;
    return rows.filter((c) => !c.cityAvailability || c.cityAvailability.includes(citySlug));
  },
};
