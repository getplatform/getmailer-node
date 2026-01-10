// Main exports
export { GetMailer } from './client.js';

// Type exports
export type {
  GetMailerConfig,
  SendEmailRequest,
  SendTemplateEmailRequest,
  SendBatchEmailRequest,
  EmailResponse,
  Email,
  EmailListResponse,
  BatchResponse,
  Batch,
  BatchListResponse,
  BatchRecipient,
  Domain,
  DomainListResponse,
  DnsRecord,
  AddDomainRequest,
  VerifyDomainRequest,
  Template,
  TemplateListResponse,
  CreateTemplateRequest,
  UpdateTemplateRequest,
  Audience,
  AudienceListResponse,
  CreateAudienceRequest,
  Contact,
  ContactListResponse,
  AddContactRequest,
  AddContactsBulkRequest,
  AddContactsBulkResponse,
  RemoveContactsRequest,
  Webhook,
  WebhookListResponse,
  CreateWebhookRequest,
  UpdateWebhookRequest,
  EmailValidationResult,
  ValidationResponse,
  BatchValidationResponse,
  ListParams,
  ContactListParams,
  SimulatableEvent,
  SimulateEventRequest,
  SimulateEventResponse,
} from './types.js';

// Error exports
export {
  GetMailerError,
  AuthenticationError,
  RateLimitError,
  ValidationError,
  NotFoundError,
  ServerError,
  NetworkError,
} from './errors.js';

// Resource class exports (for advanced usage)
export { Emails } from './emails.js';
export { Domains } from './domains.js';
export { Templates } from './templates.js';
export { Audiences, AudienceContacts } from './audiences.js';
export { Webhooks } from './webhooks.js';
export { Validation } from './validation.js';
