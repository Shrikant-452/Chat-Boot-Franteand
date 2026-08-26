import { describe, expect, it } from 'vitest';
import { applyGst, applyMultiplier, rupeesToPaise } from '../../src/utils/currency.util.js';

describe('currency util', () => {
  it('converts rupees to paise', () => {
    expect(rupeesToPaise(199)).toBe(19900);
  });

  it('applies GST correctly', () => {
    expect(applyGst(10000, 18)).toBe(1800);
  });

  it('applies a surge multiplier and rounds to the nearest paisa', () => {
    expect(applyMultiplier(10000, 1.5)).toBe(15000);
    expect(applyMultiplier(999, 1.33)).toBe(Math.round(999 * 1.33));
  });
});
