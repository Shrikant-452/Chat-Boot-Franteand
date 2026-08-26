import { AppError } from '../../utils/app-error.util.js';
import { applyGst, applyMultiplier } from '../../utils/currency.util.js';
import { encodeGeohash } from '../../utils/geohash.util.js';
import { signQuoteToken } from '../../utils/quote-token.util.js';
import { env } from '../../config/env.js';
import { categoriesPricingRepository } from './categories-pricing.repository.js';
import type { PriceEstimateQuery } from './categories-pricing.validator.js';

export const categoriesPricingService = {
  async listCategories(citySlug?: string) {
    return categoriesPricingRepository.listActiveCategories(citySlug);
  },

  // The ONLY place price is computed. Client sends ids only; every number in
  // the response — and in the resulting quote_token — is server-derived.
  async priceEstimate(categoryId: string, query: PriceEstimateQuery) {
    const category = await categoriesPricingRepository.findActiveCategory(categoryId);
    if (!category) throw new AppError('NOT_FOUND', 'Category not found or inactive');

    const address = await categoriesPricingRepository.findAddress(query.address_id);
    if (!address) throw new AppError('NOT_FOUND', 'Address not found');

    const geohash = address.geohash || encodeGeohash(address.lat, address.lng);
    const surgeRule = await categoriesPricingRepository.findActiveSurgeRule(categoryId, geohash);
    const surgeMultiplier = surgeRule ? Number(surgeRule.multiplier) : 1.0;

    const basePricePaise = category.basePricePaise;
    const surgedBasePaise = applyMultiplier(basePricePaise, surgeMultiplier);
    const convenienceFeePaise = env.CONVENIENCE_FEE_PAISE;
    const gstPercent = Number(category.gstPercent ?? env.GST_PERCENT_DEFAULT);
    const gstPaise = applyGst(surgedBasePaise + convenienceFeePaise, gstPercent);
    const discountPaise = 0; // member-discount rules land with the subscriptions module
    const totalPricePaise = surgedBasePaise + convenienceFeePaise + gstPaise - discountPaise;

    const { token, expiresAt } = signQuoteToken({
      category_id: categoryId,
      address_id: query.address_id,
      base_price_paise: surgedBasePaise,
      surge_multiplier: surgeMultiplier,
      convenience_fee_paise: convenienceFeePaise,
      gst_percent: gstPercent,
      gst_paise: gstPaise,
      discount_paise: discountPaise,
      total_price_paise: totalPricePaise,
    });

    return {
      category_id: categoryId,
      base_price_paise: surgedBasePaise,
      surge_multiplier: surgeMultiplier,
      convenience_fee_paise: convenienceFeePaise,
      member_discount_paise: discountPaise,
      gst_percent: gstPercent,
      gst_paise: gstPaise,
      total_price_paise: totalPricePaise,
      breakdown_label: `₹${(surgedBasePaise / 100).toFixed(0)} service + ₹${(convenienceFeePaise / 100).toFixed(0)} convenience fee + ${gstPercent}% GST = ₹${(totalPricePaise / 100).toFixed(2)}`,
      surge_active: surgeMultiplier > 1.0,
      quote_token: token,
      quote_expires_at: expiresAt.toISOString(),
    };
  },
};
