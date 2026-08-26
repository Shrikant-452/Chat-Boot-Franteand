import { describe, expect, it } from 'vitest';
import { canTransition } from '../../src/modules/booking/booking.state-machine.js';

describe('booking state machine', () => {
  it('allows dispatching -> assigned', () => {
    expect(canTransition('dispatching', 'assigned')).toBe(true);
  });

  it('allows assigned -> accepted', () => {
    expect(canTransition('assigned', 'accepted')).toBe(true);
  });

  it('rejects skipping straight from created to started', () => {
    expect(canTransition('created', 'started')).toBe(false);
  });

  it('rejects any transition out of a closed booking', () => {
    expect(canTransition('closed', 'accepted')).toBe(false);
  });

  it('allows started -> completed and completed -> paid', () => {
    expect(canTransition('started', 'completed')).toBe(true);
    expect(canTransition('completed', 'paid')).toBe(true);
  });

  it('rejects paid -> started (no going backwards)', () => {
    expect(canTransition('paid', 'started')).toBe(false);
  });
});
