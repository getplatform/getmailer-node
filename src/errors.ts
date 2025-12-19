/**
 * Base error class for all GetMailer SDK errors
 */
export class GetMailerError extends Error {
  public readonly status?: number;
  public readonly code?: string;
  public readonly details?: unknown;

  constructor(message: string, status?: number, code?: string, details?: unknown) {
    super(message);
    this.name = 'GetMailerError';
    this.status = status;
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, GetMailerError.prototype);
  }
}

/**
 * Authentication error (401)
 */
export class AuthenticationError extends GetMailerError {
  constructor(message = 'Authentication failed. Please check your API key.', details?: unknown) {
    super(message, 401, 'AUTHENTICATION_ERROR', details);
    this.name = 'AuthenticationError';
    Object.setPrototypeOf(this, AuthenticationError.prototype);
  }
}

/**
 * Rate limit error (429)
 */
export class RateLimitError extends GetMailerError {
  public readonly retryAfter?: number;

  constructor(message = 'Rate limit exceeded. Please try again later.', retryAfter?: number, details?: unknown) {
    super(message, 429, 'RATE_LIMIT_ERROR', details);
    this.name = 'RateLimitError';
    this.retryAfter = retryAfter;
    Object.setPrototypeOf(this, RateLimitError.prototype);
  }
}

/**
 * Validation error (400)
 */
export class ValidationError extends GetMailerError {
  constructor(message: string, details?: unknown) {
    super(message, 400, 'VALIDATION_ERROR', details);
    this.name = 'ValidationError';
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

/**
 * Not found error (404)
 */
export class NotFoundError extends GetMailerError {
  constructor(message: string, details?: unknown) {
    super(message, 404, 'NOT_FOUND', details);
    this.name = 'NotFoundError';
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}

/**
 * Server error (5xx)
 */
export class ServerError extends GetMailerError {
  constructor(message = 'An unexpected server error occurred.', status = 500, details?: unknown) {
    super(message, status, 'SERVER_ERROR', details);
    this.name = 'ServerError';
    Object.setPrototypeOf(this, ServerError.prototype);
  }
}

/**
 * Network error
 */
export class NetworkError extends GetMailerError {
  constructor(message = 'Network error occurred. Please check your connection.', details?: unknown) {
    super(message, undefined, 'NETWORK_ERROR', details);
    this.name = 'NetworkError';
    Object.setPrototypeOf(this, NetworkError.prototype);
  }
}
