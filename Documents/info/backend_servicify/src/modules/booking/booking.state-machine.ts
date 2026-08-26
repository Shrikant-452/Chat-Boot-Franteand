export type BookingStatus =
  | 'created'
  | 'dispatching'
  | 'assigned'
  | 'accepted'
  | 'enroute'
  | 'arrived'
  | 'started'
  | 'completed'
  | 'paid'
  | 'closed'
  | 'cancelled'
  | 'expired'
  | 'disputed';

const TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  created: ['dispatching', 'cancelled'],
  dispatching: ['assigned', 'expired', 'cancelled'],
  assigned: ['accepted', 'dispatching', 'cancelled'], // provider can also be re-dispatched on timeout
  accepted: ['enroute', 'cancelled'],
  enroute: ['arrived', 'cancelled'],
  arrived: ['started', 'cancelled'],
  started: ['completed', 'disputed'],
  completed: ['paid', 'disputed'],
  paid: ['closed', 'disputed'],
  closed: [],
  cancelled: [],
  expired: [],
  disputed: ['closed'],
};

export function canTransition(from: BookingStatus, to: BookingStatus): boolean {
  return TRANSITIONS[from]?.includes(to) ?? false;
}

export function assertTransition(from: BookingStatus, to: BookingStatus): void {
  if (!canTransition(from, to)) {
    throw new Error(`Invalid booking transition: ${from} -> ${to}`);
  }
}
