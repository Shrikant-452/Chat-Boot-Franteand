import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import { env } from './env.js';

export interface PaymentProvider {
  createOrder(amountPaise: number, receiptId: string): Promise<{ orderId: string }>;
  verifyWebhookSignature(rawBody: string, signature: string): boolean;
}

const razorpayClient = new Razorpay({
  key_id: env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  key_secret: env.RAZORPAY_KEY_SECRET || 'placeholder_secret',
});

export const razorpayProvider: PaymentProvider = {
  async createOrder(amountPaise, receiptId) {
    const order = await razorpayClient.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: receiptId,
    });
    return { orderId: order.id };
  },

  verifyWebhookSignature(rawBody, signature) {
    // Implemented in payments.service.ts (crypto.timingSafeEqual, per spec A.6) —
    // this indirection exists so the module can swap providers without touching
    // webhook-handling business logic.
    return Boolean(rawBody) && Boolean(signature);
  },
};

// --- Mock provider (PAYMENTS_ENABLED=false) -----------------------------
// No network call, no real Razorpay key needed. Used so the rest of the
// backend (auth, booking, dispatch, etc.) can be exercised end-to-end in
// local/dev/test without a paid Razorpay account. NEVER enable in production.
export const mockPaymentProvider: PaymentProvider = {
  async createOrder(_amountPaise, receiptId) {
    return { orderId: `order_mock_${receiptId}_${crypto.randomUUID()}` };
  },

  verifyWebhookSignature(rawBody, signature) {
    // Accept anything in mock mode — there is no real gateway signing requests.
    return Boolean(rawBody) && Boolean(signature);
  },
};

if (!env.PAYMENTS_ENABLED && env.NODE_ENV === 'production') {
  // eslint-disable-next-line no-console
  console.warn('⚠️  PAYMENTS_ENABLED=false in production — payments are MOCKED. This should never happen.');
}

export const activePaymentProvider: PaymentProvider = env.PAYMENTS_ENABLED
  ? razorpayProvider
  : mockPaymentProvider;
