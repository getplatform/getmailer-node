import type { GetMailer } from './client.js';
import type {
  Audience,
  AudienceListResponse,
  CreateAudienceRequest,
  Contact,
  ContactListResponse,
  AddContactRequest,
  AddContactsBulkRequest,
  AddContactsBulkResponse,
  RemoveContactsRequest,
  ListParams,
  ContactListParams,
} from './types.js';

/**
 * Audience contact operations
 */
export class AudienceContacts {
  constructor(
    private readonly client: GetMailer,
    private readonly audienceId: string
  ) {}

  /**
   * List contacts in the audience
   */
  async list(params?: ContactListParams): Promise<ContactListResponse> {
    return this.client.request<ContactListResponse>(
      'GET',
      `/api/audiences/${this.audienceId}/contacts`,
      { query: params }
    );
  }

  /**
   * Add a single contact to the audience
   */
  async add(contact: AddContactRequest): Promise<AddContactsBulkResponse> {
    return this.client.request<AddContactsBulkResponse>(
      'POST',
      `/api/audiences/${this.audienceId}/contacts`,
      {
        body: { contacts: [contact] },
      }
    );
  }

  /**
   * Add multiple contacts to the audience (bulk)
   */
  async addBulk(request: AddContactsBulkRequest): Promise<AddContactsBulkResponse> {
    return this.client.request<AddContactsBulkResponse>(
      'POST',
      `/api/audiences/${this.audienceId}/contacts`,
      {
        body: request,
      }
    );
  }

  /**
   * Remove contacts from the audience
   */
  async remove(request: RemoveContactsRequest): Promise<{ success: boolean; deleted: number }> {
    return this.client.request<{ success: boolean; deleted: number }>(
      'DELETE',
      `/api/audiences/${this.audienceId}/contacts`,
      {
        body: request,
      }
    );
  }
}

/**
 * Audience operations
 */
export class Audiences {
  constructor(private readonly client: GetMailer) {}

  /**
   * List all audiences
   */
  async list(params?: ListParams): Promise<AudienceListResponse> {
    return this.client.request<AudienceListResponse>('GET', '/api/audiences', {
      query: params,
    });
  }

  /**
   * Get a single audience by ID
   */
  async get(audienceId: string): Promise<Audience> {
    return this.client.request<Audience>('GET', `/api/audiences/${audienceId}`);
  }

  /**
   * Create a new audience
   */
  async create(request: CreateAudienceRequest): Promise<{ audience: Audience }> {
    return this.client.request<{ audience: Audience }>('POST', '/api/audiences', {
      body: request,
    });
  }

  /**
   * Delete an audience
   */
  async delete(audienceId: string): Promise<{ success: boolean }> {
    return this.client.request<{ success: boolean }>('DELETE', `/api/audiences/${audienceId}`);
  }

  /**
   * Get contact operations for a specific audience
   */
  contacts(audienceId: string): AudienceContacts {
    return new AudienceContacts(this.client, audienceId);
  }
}
