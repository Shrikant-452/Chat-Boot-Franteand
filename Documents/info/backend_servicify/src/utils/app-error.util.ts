// Error code catalog — Appendix B of the spec. Keep in sync across all modules.
export const ErrorCodes = {
  UNAUTHENTICATED: 401,
  OTP_INVALID: 401,
  OTP_EXPIRED: 401,
  FORBIDDEN_ROLE: 403,
  FORBIDDEN_OWNERSHIP: 403,
  SEGREGATION_OF_DUTY_VIOLATION: 403,
  NOT_FOUND: 404,
  VALIDATION_ERROR: 422,
  JOB_ALREADY_TAKEN: 409,
  DUPLICATE_IDEMPOTENCY_KEY: 409,
  MAX_ACTIVE_BOOKINGS: 409,
  QUOTE_EXPIRED: 409,
  GEOFENCE_MISMATCH: 409,
  RATE_LIMITED: 429,
  PAYMENT_GATEWAY_ERROR: 502,
  INTERNAL_ERROR: 500,
} as const;

export type ErrorCode = keyof typeof ErrorCodes;

export class AppError extends Error {
  code: ErrorCode;
  status: number;
  details?: unknown;

  constructor(code: ErrorCode, message: string, details?: unknown) {
    super(message);
    this.code = code;
    this.status = ErrorCodes[code];
    this.details = details;
  }
}
