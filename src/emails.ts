import type { GetMailer } from './client.js';
import type {
  SendEmailRequest,
  SendTemplateEmailRequest,
  SendBatchEmailRequest,
  EmailResponse,
  Email,
  EmailListResponse,
  BatchResponse,
  BatchListResponse,
  Batch,
  ListParams,
  SimulateEventRequest,
  SimulateEventResponse,
} from './types.js';

/**
 * Email operations
 */
export class Emails {
  constructor(private readonly client: GetMailer) {}

  /**
   * Send a single email
   */
  async send(request: SendEmailRequest): Promise<EmailResponse> {
    return this.client.request<EmailResponse>('POST', '/api/emails', {
      body: request,
    });
  }

  /**
   * Send an email using a template
   */
  async sendTemplate(request: SendTemplateEmailRequest): Promise<EmailResponse> {
    return this.client.request<EmailResponse>('POST', '/api/emails', {
      body: request,
    });
  }

  /**
   * Send batch emails
   */
  async sendBatch(request: SendBatchEmailRequest): Promise<BatchResponse> {
    return this.client.request<BatchResponse>('POST', '/api/batch', {
      body: request,
    });
  }

  /**
   * Get a single email by ID
   */
  async get(emailId: string): Promise<Email> {
    return this.client.request<Email>('GET', `/api/emails/${emailId}`);
  }

  /**
   * List sent emails
   */
  async list(params?: ListParams): Promise<EmailListResponse> {
    return this.client.request<EmailListResponse>('GET', '/api/emails', {
      query: params,
    });
  }

  /**
   * List batch jobs
   */
  async listBatches(params?: ListParams): Promise<BatchListResponse> {
    return this.client.request<BatchListResponse>('GET', '/api/batch', {
      query: params,
    });
  }

  /**
   * Get batch details
   */
  async getBatch(batchId: string): Promise<Batch> {
    return this.client.request<Batch>('GET', `/api/batch/${batchId}`);
  }

  /**
   * Cancel a batch
   */
  async cancelBatch(batchId: string): Promise<{ success: boolean }> {
    return this.client.request<{ success: boolean }>('DELETE', `/api/batch`, {
      query: { id: batchId },
    });
  }

  /**
   * Simulate an event for a test mode email
   *
   * Use this to test your webhook integrations without sending real emails.
   * Only works for emails sent with testMode: true.
   *
   * @example
   * ```ts
   * // Send a test email
   * const email = await mailer.emails.send({
   *   from: 'sender@example.com',
   *   to: 'recipient@example.com',
   *   subject: 'Test',
   *   html: '<p>Test</p>',
   *   testMode: true,
   * });
   *
   * // Simulate delivery event (triggers webhook)
   * await mailer.emails.simulate(email.id, { event: 'delivered' });
   *
   * // Simulate open event
   * await mailer.emails.simulate(email.id, { event: 'opened' });
   *
   * // Simulate click event
   * await mailer.emails.simulate(email.id, { event: 'clicked' });
   * ```
   */
  async simulate(emailId: string, request: SimulateEventRequest): Promise<SimulateEventResponse> {
    return this.client.request<SimulateEventResponse>('POST', `/api/emails/${emailId}/simulate`, {
      body: request,
    });
  }
}
