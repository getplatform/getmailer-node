# Changelog

All notable changes to the GetMailer SDK will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-12-11

### Added

- Initial release of the GetMailer Node.js SDK
- Full TypeScript support with strict types
- Email operations:
  - Send single email
  - Send with templates
  - Send batch emails
  - List emails with pagination
  - Get email details
- Domain management:
  - Add domains
  - Verify domain DNS records
  - List and delete domains
- Template management:
  - Create, update, and delete templates
  - List templates with pagination
  - Support for both HTML and React Email templates
- Audience and contact management:
  - Create and manage audiences
  - Add contacts individually or in bulk
  - List contacts with filtering
  - Remove contacts
- Webhook configuration:
  - Create, update, and delete webhooks
  - Configure webhook events
  - List webhooks
- Email validation:
  - Single email validation
  - Batch email validation
- Error handling:
  - Custom error classes for different scenarios
  - Typed errors (AuthenticationError, RateLimitError, etc.)
- Retry logic:
  - Automatic retry with exponential backoff
  - Rate limit handling
  - Configurable max retries and timeout
- Build:
  - ESM and CommonJS support
  - TypeScript declarations
  - Tree-shakeable exports

[0.1.0]: https://github.com/getplatform/getmailer/releases/tag/sdk-v0.1.0
