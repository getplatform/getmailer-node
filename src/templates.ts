import type { GetMailer } from './client.js';
import type {
  Template,
  TemplateListResponse,
  CreateTemplateRequest,
  UpdateTemplateRequest,
  ListParams,
} from './types.js';

/**
 * Template operations
 */
export class Templates {
  constructor(private readonly client: GetMailer) {}

  /**
   * List all templates
   */
  async list(params?: ListParams): Promise<TemplateListResponse> {
    return this.client.request<TemplateListResponse>('GET', '/api/templates', {
      query: params,
    });
  }

  /**
   * Get a single template by ID
   */
  async get(templateId: string): Promise<Template> {
    return this.client.request<Template>('GET', `/api/templates/${templateId}`);
  }

  /**
   * Create a new template
   */
  async create(request: CreateTemplateRequest): Promise<Template> {
    return this.client.request<Template>('POST', '/api/templates', {
      body: request,
    });
  }

  /**
   * Update an existing template
   */
  async update(request: UpdateTemplateRequest): Promise<Template> {
    return this.client.request<Template>('PUT', '/api/templates', {
      body: request,
    });
  }

  /**
   * Delete a template
   */
  async delete(templateId: string): Promise<{ success: boolean }> {
    return this.client.request<{ success: boolean }>('DELETE', '/api/templates', {
      query: { id: templateId },
    });
  }
}
