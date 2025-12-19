// Main exports
export { GetMailer } from './client';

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
} from './types';

// Error exports
export {
  GetMailerError,
  AuthenticationError,
  RateLimitError,
  ValidationError,
  NotFoundError,
  ServerError,
  NetworkError,
} from './errors';

// Resource class exports (for advanced usage)
export { Emails } from './emails';
export { Domains } from './domains';
export { Templates } from './templates';
export { Audiences, AudienceContacts } from './audiences';
export { Webhooks } from './webhooks';
export { Validation } from './validation';
