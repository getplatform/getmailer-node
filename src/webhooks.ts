import type { GetMailer } from './client.js';
import type {
  Webhook,
  WebhookListResponse,
  CreateWebhookRequest,
  UpdateWebhookRequest,
} from './types.js';

/**
 * Webhook operations
 */
export class Webhooks {
  constructor(private readonly client: GetMailer) {}

  /**
   * List all webhooks
   */
  async list(): Promise<WebhookListResponse> {
    return this.client.request<WebhookListResponse>('GET', '/api/webhooks');
  }

  /**
   * Create a new webhook
   */
  async create(request: CreateWebhookRequest): Promise<Webhook & { secret: string }> {
    return this.client.request<Webhook & { secret: string }>('POST', '/api/webhooks', {
      body: request,
    });
  }

  /**
   * Update an existing webhook
   */
  async update(request: UpdateWebhookRequest): Promise<Webhook> {
    return this.client.request<Webhook>('PUT', '/api/webhooks', {
      body: request,
    });
  }

  /**
   * Delete a webhook
   */
  async delete(webhookId: string): Promise<{ success: boolean }> {
    return this.client.request<{ success: boolean }>('DELETE', '/api/webhooks', {
      query: { id: webhookId },
    });
  }
}
