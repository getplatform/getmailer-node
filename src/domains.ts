import type { GetMailer } from './client.js';
import type {
  Domain,
  DomainListResponse,
  AddDomainRequest,
  VerifyDomainRequest,
} from './types.js';

/**
 * Domain operations
 */
export class Domains {
  constructor(private readonly client: GetMailer) {}

  /**
   * List all domains
   */
  async list(): Promise<DomainListResponse> {
    return this.client.request<DomainListResponse>('GET', '/api/domains');
  }

  /**
   * Add a new domain
   */
  async add(request: AddDomainRequest): Promise<{ domain: Domain }> {
    return this.client.request<{ domain: Domain }>('POST', '/api/domains', {
      body: request,
    });
  }

  /**
   * Verify a domain
   */
  async verify(request: VerifyDomainRequest): Promise<{ domain: Domain }> {
    return this.client.request<{ domain: Domain }>('POST', '/api/domains/verify', {
      body: request,
    });
  }

  /**
   * Delete a domain
   */
  async delete(domainId: string): Promise<{ success: boolean }> {
    return this.client.request<{ success: boolean }>('DELETE', '/api/domains', {
      query: { id: domainId },
    });
  }
}
