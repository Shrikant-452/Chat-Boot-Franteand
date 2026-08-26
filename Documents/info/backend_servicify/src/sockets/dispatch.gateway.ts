import type { Server } from 'socket.io';

let ioRef: Server | null = null;

export function registerDispatchGateway(io: Server): void {
  ioRef = io;
  io.of('/dispatch').on('connection', (socket) => {
    // Provider apps join a room keyed by their own provider id after auth.
    socket.on('join', (providerId: string) => {
      socket.join(`provider:${providerId}`);
    });
  });
}

// Called by dispatch.service after finding candidates for a wave — fire-and-forget,
// the source of truth for "who was offered this job" is dispatch_attempts_log, not
// socket delivery (sockets can drop; the DB log can't).
export function pushJobOffer(providerIds: string[], payload: Record<string, unknown>): void {
  if (!ioRef) return;
  const namespace = ioRef.of('/dispatch');
  for (const providerId of providerIds) {
    namespace.to(`provider:${providerId}`).emit('job_offer', payload);
  }
}

export function notifyJobTaken(providerIds: string[], bookingId: string): void {
  if (!ioRef) return;
  const namespace = ioRef.of('/dispatch');
  for (const providerId of providerIds) {
    namespace.to(`provider:${providerId}`).emit('job_taken', { booking_id: bookingId });
  }
}
