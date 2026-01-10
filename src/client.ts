import type { GetMailerConfig } from './types.js';
import {
  GetMailerError,
  AuthenticationError,
  RateLimitError,
  ValidationError,
  NotFoundError,
  ServerError,
  NetworkError,
} from './errors.js';
import { Emails } from './emails.js';
import { Domains } from './domains.js';
import { Templates } from './templates.js';
import { Audiences } from './audiences.js';
import { Webhooks } from './webhooks.js';
import { Validation } from './validation.js';

/**
 * GetMailer API Client
 */
export class GetMailer {
  private readonly config: Required<GetMailerConfig>;

  /** Email operations */
  public readonly emails: Emails;

  /** Domain operations */
  public readonly domains: Domains;

  /** Template operations */
  public readonly templates: Templates;

  /** Audience operations */
  public readonly audiences: Audiences;

  /** Webhook operations */
  public readonly webhooks: Webhooks;

  /** Email validation operations */
  public readonly validation: Validation;

  constructor(config: GetMailerConfig) {
    if (!config.apiKey) {
      throw new ValidationError('API key is required');
    }

    if (!config.apiKey.startsWith('gm_')) {
      throw new ValidationError('Invalid API key format. API keys should start with "gm_"');
    }

    this.config = {
      apiKey: config.apiKey,
      baseUrl: config.baseUrl || 'https://api.getmailer.co',
      timeout: config.timeout || 30000,
      maxRetries: config.maxRetries ?? 3,
      debug: config.debug || false,
    };

    // Initialize resource classes
    this.emails = new Emails(this);
    this.domains = new Domains(this);
    this.templates = new Templates(this);
    this.audiences = new Audiences(this);
    this.webhooks = new Webhooks(this);
    this.validation = new Validation(this);
  }

  /**
   * Make an HTTP request to the GetMailer API
   * @internal
   */
  async request<T>(
    method: string,
    path: string,
    options: {
      body?: unknown;
      query?: Record<string, string | number | boolean | undefined>;
      headers?: Record<string, string>;
      idempotencyKey?: string;
    } = {}
  ): Promise<T> {
    const url = new URL(path, this.config.baseUrl);

    // Add query parameters
    if (options.query) {
      Object.entries(options.query).forEach(([key, value]) => {
        if (value !== undefined) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const headers: Record<string, string> = {
      'Authorization': `Bearer ${this.config.apiKey}`,
      'Content-Type': 'application/json',
      'User-Agent': '@getmailer/sdk/0.1.0',
      ...options.headers,
    };

    // Add idempotency key if provided
    if (options.idempotencyKey) {
      headers['Idempotency-Key'] = options.idempotencyKey;
    }

    const requestOptions: RequestInit = {
      method,
      headers,
      signal: AbortSignal.timeout(this.config.timeout),
    };

    if (options.body) {
      requestOptions.body = JSON.stringify(options.body);
    }

    let lastError: Error | undefined;
    let attempt = 0;

    while (attempt <= this.config.maxRetries) {
      try {
        if (this.config.debug) {
          console.log(`[GetMailer] ${method} ${url.toString()}`, options.body);
        }

        const response = await fetch(url.toString(), requestOptions);

        // Parse response
        const text = await response.text();
        let data: unknown;

        try {
          data = text ? JSON.parse(text) : null;
        } catch {
          data = text;
        }

        if (this.config.debug) {
          console.log(`[GetMailer] Response:`, { status: response.status, data });
        }

        // Handle successful responses
        if (response.ok) {
          return data as T;
        }

        // Handle error responses
        const errorData = data as { error?: string; details?: unknown; retryAfter?: number };
        const errorMessage = errorData?.error || `Request failed with status ${response.status}`;

        // Don't retry client errors (except rate limits)
        if (response.status >= 400 && response.status < 500 && response.status !== 429) {
          throw this.createError(response.status, errorMessage, errorData?.details);
        }

        // Handle rate limits
        if (response.status === 429) {
          const retryAfter = errorData?.retryAfter ||
            parseInt(response.headers.get('X-RateLimit-Reset') || '60', 10);

          // Don't retry if this is the last attempt
          if (attempt >= this.config.maxRetries) {
            throw new RateLimitError(errorMessage, retryAfter, errorData?.details);
          }

          // Wait before retrying
          await this.sleep(retryAfter * 1000);
          attempt++;
          continue;
        }

        // Retry server errors
        if (response.status >= 500) {
          lastError = this.createError(response.status, errorMessage, errorData?.details);

          if (attempt >= this.config.maxRetries) {
            throw lastError;
          }

          // Exponential backoff: 1s, 2s, 4s
          await this.sleep(Math.pow(2, attempt) * 1000);
          attempt++;
          continue;
        }

        // Other errors
        throw this.createError(response.status, errorMessage, errorData?.details);
      } catch (error) {
        // Handle network errors
        if (error instanceof TypeError || (error as Error).name === 'AbortError') {
          lastError = new NetworkError(
            `Network error: ${(error as Error).message}`,
            error
          );

          if (attempt >= this.config.maxRetries) {
            throw lastError;
          }

          await this.sleep(Math.pow(2, attempt) * 1000);
          attempt++;
          continue;
        }

        // Re-throw GetMailer errors
        if (error instanceof GetMailerError) {
          throw error;
        }

        // Wrap other errors
        throw new GetMailerError(
          `Unexpected error: ${(error as Error).message}`,
          undefined,
          undefined,
          error
        );
      }
    }

    // This should never happen, but TypeScript requires it
    throw lastError || new GetMailerError('Max retries exceeded');
  }

  /**
   * Create appropriate error based on status code
   * @internal
   */
  private createError(status: number, message: string, details?: unknown): GetMailerError {
    switch (status) {
      case 401:
        return new AuthenticationError(message, details);
      case 404:
        return new NotFoundError(message, details);
      case 400:
        return new ValidationError(message, details);
      case 429:
        return new RateLimitError(message, undefined, details);
      default:
        return status >= 500
          ? new ServerError(message, status, details)
          : new GetMailerError(message, status, undefined, details);
    }
  }

  /**
   * Sleep helper for retries
   * @internal
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Get configuration (for use by resource classes)
   * @internal
   */
  getConfig(): Required<GetMailerConfig> {
    return this.config;
  }
}
