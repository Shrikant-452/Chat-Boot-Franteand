import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export interface QuotePayload {
  category_id: string;
  address_id: string;
  base_price_paise: number;
  surge_multiplier: number;
  convenience_fee_paise: number;
  gst_percent: number;
  gst_paise: number;
  discount_paise: number;
  total_price_paise: number;
}

const QUOTE_TTL_SECONDS = 5 * 60;

export function signQuoteToken(payload: QuotePayload): { token: string; expiresAt: Date } {
  const token = jwt.sign(payload, env.SUPABASE_JWT_SECRET, { expiresIn: QUOTE_TTL_SECONDS });
  return { token, expiresAt: new Date(Date.now() + QUOTE_TTL_SECONDS * 1000) };
}

export function verifyQuoteToken(token: string): QuotePayload {
  // Throws (caught by caller) if expired/tampered — that's the whole point:
  // the client cannot forge or extend a price quote.
  return jwt.verify(token, env.SUPABASE_JWT_SECRET) as unknown as QuotePayload;
}
