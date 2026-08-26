// Money is always stored/handled in paise (integer). Never use floats for money.

export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

export function paiseToRupeesLabel(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`;
}

export function applyGst(amountPaise: number, gstPercent: number): number {
  return Math.round((amountPaise * gstPercent) / 100);
}

export function applyMultiplier(amountPaise: number, multiplier: number): number {
  return Math.round(amountPaise * multiplier);
}
