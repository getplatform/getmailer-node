import type { GetMailer } from './client';
import type { ValidationResponse, BatchValidationResponse } from './types';

/**
 * Email validation operations
 */
export class Validation {
  constructor(private readonly client: GetMailer) {}

  /**
   * Validate a single email address
   */
  async verify(email: string): Promise<ValidationResponse> {
    return this.client.request<ValidationResponse>('POST', '/api/validation', {
      body: { email },
    });
  }

  /**
   * Validate multiple email addresses
   */
  async verifyBatch(emails: string[]): Promise<BatchValidationResponse> {
    return this.client.request<BatchValidationResponse>('POST', '/api/validation/batch', {
      body: { emails },
    });
  }
}
