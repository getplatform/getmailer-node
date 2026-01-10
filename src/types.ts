/**
 * Configuration options for the GetMailer client
 */
export interface GetMailerConfig {
  /**
   * Your GetMailer API key (starts with gm_)
   */
  apiKey: string;

  /**
   * Base URL for the API
   * @default 'https://api.getmailer.co'
   */
  baseUrl?: string;

  /**
   * Request timeout in milliseconds
   * @default 30000
   */
  timeout?: number;

  /**
   * Maximum number of retries for failed requests
   * @default 3
   */
  maxRetries?: number;

  /**
   * Enable debug logging
   * @default false
   */
  debug?: boolean;
}

/**
 * Email sending options
 */
export interface SendEmailRequest {
  /** Sender email address */
  from: string;

  /** Recipient email address(es) */
  to: string | string[];

  /** Email subject */
  subject: string;

  /** HTML content */
  html?: string;

  /** Plain text content */
  text?: string;

  /** CC recipients */
  cc?: string | string[];

  /** BCC recipients */
  bcc?: string | string[];

  /** Reply-To address */
  replyTo?: string;

  /** Custom headers */
  headers?: Record<string, string>;

  /** Tags for categorization */
  tags?: string[];

  /** Schedule email for later (ISO 8601 date string) */
  scheduledAt?: string;

  /** Enable test mode (email won't actually be sent) */
  testMode?: boolean;
}

/**
 * Template email sending options
 */
export interface SendTemplateEmailRequest {
  /** Sender email address */
  from: string;

  /** Recipient email address(es) */
  to: string | string[];

  /** Template ID */
  templateId: string;

  /** Template variables */
  variables?: Record<string, string>;

  /** CC recipients */
  cc?: string | string[];

  /** BCC recipients */
  bcc?: string | string[];

  /** Reply-To address */
  replyTo?: string;

  /** Custom headers */
  headers?: Record<string, string>;

  /** Tags for categorization */
  tags?: string[];

  /** Schedule email for later (ISO 8601 date string) */
  scheduledAt?: string;

  /** Enable test mode (email won't actually be sent) */
  testMode?: boolean;
}

/**
 * Email response
 */
export interface EmailResponse {
  id: string;
  from: string;
  to: string[];
  subject: string;
  status: 'sent' | 'scheduled' | 'queued' | 'failed';
  scheduledAt?: string;
  tags?: string[];
  suppressedRecipients?: string[];
  testMode?: boolean;
}

/**
 * Email details
 */
export interface Email {
  id: string;
  from: string;
  to: string[];
  subject: string;
  status: 'QUEUED' | 'SENT' | 'DELIVERED' | 'BOUNCED' | 'COMPLAINED' | 'FAILED' | 'PENDING';
  createdAt: string;
  sentAt?: string;
}

/**
 * Email list response
 */
export interface EmailListResponse {
  emails: Email[];
  nextCursor: string | null;
}

/**
 * Batch recipient
 */
export interface BatchRecipient {
  to: string;
  variables?: Record<string, string>;
}

/**
 * Batch email request
 */
export interface SendBatchEmailRequest {
  /** Batch name (optional) */
  name?: string;

  /** Sender email address */
  from: string;

  /** Email subject (or use template) */
  subject?: string;

  /** HTML content (or use template) */
  html?: string;

  /** Plain text content (or use template) */
  text?: string;

  /** Template ID (instead of subject/html/text) */
  templateId?: string;

  /** Recipients with optional per-recipient variables */
  recipients: (string | BatchRecipient)[];

  /** Reply-To address */
  replyTo?: string;
}

/**
 * Batch response
 */
export interface BatchResponse {
  id: string;
  name?: string;
  status: string;
  totalCount: number;
  createdAt: string;
}

/**
 * Batch details
 */
export interface Batch {
  id: string;
  name?: string;
  status: string;
  totalCount: number;
  sentCount: number;
  failedCount: number;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
}

/**
 * Batch list response
 */
export interface BatchListResponse {
  batches: Batch[];
  nextCursor: string | null;
}

/**
 * Domain
 */
export interface Domain {
  id: string;
  name: string;
  verified: boolean;
  dnsRecords: DnsRecord[];
  createdAt: string;
}

/**
 * DNS record
 */
export interface DnsRecord {
  type: string;
  name: string;
  value: string;
  verified?: boolean;
}

/**
 * Domain list response
 */
export interface DomainListResponse {
  domains: Domain[];
}

/**
 * Add domain request
 */
export interface AddDomainRequest {
  name: string;
}

/**
 * Verify domain request
 */
export interface VerifyDomainRequest {
  domainId: string;
}

/**
 * Email template
 */
export interface Template {
  id: string;
  name: string;
  subject: string;
  variables?: string[];
  isReact?: boolean;
  version?: number;
  isActive?: boolean;
  parentId?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Template list response
 */
export interface TemplateListResponse {
  templates: Template[];
  nextCursor: string | null;
  hasMore: boolean;
}

/**
 * Create template request
 */
export interface CreateTemplateRequest {
  name: string;
  subject: string;
  html?: string;
  text?: string;
  isReact?: boolean;
  reactSource?: string;
}

/**
 * Update template request
 */
export interface UpdateTemplateRequest {
  id: string;
  name?: string;
  subject?: string;
  html?: string;
  text?: string;
  reactSource?: string;
  createVersion?: boolean;
}

/**
 * Audience
 */
export interface Audience {
  id: string;
  name: string;
  description?: string;
  contactCount: number;
  segmentCount: number;
  topicCount: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Audience list response
 */
export interface AudienceListResponse {
  audiences: Audience[];
  nextCursor: string | null;
}

/**
 * Create audience request
 */
export interface CreateAudienceRequest {
  name: string;
  description?: string;
}

/**
 * Contact
 */
export interface Contact {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  subscribed: boolean;
  customFields?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Contact list response
 */
export interface ContactListResponse {
  contacts: Contact[];
  nextCursor: string | null;
}

/**
 * Add contact request
 */
export interface AddContactRequest {
  email: string;
  firstName?: string;
  lastName?: string;
  customFields?: Record<string, unknown>;
}

/**
 * Add contacts bulk request
 */
export interface AddContactsBulkRequest {
  contacts: AddContactRequest[];
}

/**
 * Add contacts bulk response
 */
export interface AddContactsBulkResponse {
  created: number;
  failed: number;
  contacts: Contact[];
  errors: Array<{ email: string; error: string }>;
}

/**
 * Remove contacts request
 */
export interface RemoveContactsRequest {
  emails: string[];
}

/**
 * Webhook
 */
export interface Webhook {
  id: string;
  name: string;
  url: string;
  enabled: boolean;
  events: string[];
  deliveryCount: number;
  createdAt: string;
}

/**
 * Webhook list response
 */
export interface WebhookListResponse {
  webhooks: Webhook[];
}

/**
 * Create webhook request
 */
export interface CreateWebhookRequest {
  name: string;
  url: string;
  events?: string[];
}

/**
 * Update webhook request
 */
export interface UpdateWebhookRequest {
  id: string;
  name?: string;
  url?: string;
  events?: string[];
  enabled?: boolean;
}

/**
 * Email validation result
 */
export interface EmailValidationResult {
  email: string;
  isValid: boolean;
  score: number;
  checks: {
    format: boolean;
    smtp: boolean;
    disposable: boolean;
    freeProvider: boolean;
    roleAccount: boolean;
  };
  risk: 'low' | 'medium' | 'high' | 'critical';
  suggestions?: string[];
}

/**
 * Email validation response
 */
export interface ValidationResponse {
  valid: boolean;
  details: EmailValidationResult;
}

/**
 * Batch validation response
 */
export interface BatchValidationResponse {
  results: ValidationResponse[];
  summary: {
    total: number;
    valid: number;
    invalid: number;
  };
}

/**
 * Simulatable email events for test mode
 */
export type SimulatableEvent = 'delivered' | 'opened' | 'clicked' | 'bounced' | 'complained';

/**
 * Simulate event request
 */
export interface SimulateEventRequest {
  /** The event to simulate */
  event: SimulatableEvent;
}

/**
 * Simulate event response
 */
export interface SimulateEventResponse {
  success: boolean;
  emailId: string;
  event: SimulatableEvent;
  message: string;
}

/**
 * List query parameters
 */
export interface ListParams {
  /** Maximum number of items to return (1-100) */
  limit?: number;

  /** Cursor for pagination */
  cursor?: string;

  [key: string]: string | number | boolean | undefined;
}

/**
 * Contact list query parameters
 */
export interface ContactListParams extends ListParams {
  /** Only return subscribed contacts */
  subscribed?: boolean;

  /** Search by email, first name, or last name */
  search?: string;
}
