# GetMailer SDK Development Guide

## Project Structure

```
packages/sdk-node/
├── src/
│   ├── index.ts          # Main export file
│   ├── client.ts         # GetMailer client with retry logic
│   ├── types.ts          # TypeScript type definitions
│   ├── errors.ts         # Custom error classes
│   ├── emails.ts         # Email operations
│   ├── domains.ts        # Domain management
│   ├── templates.ts      # Template management
│   ├── audiences.ts      # Audience & contact management
│   ├── webhooks.ts       # Webhook configuration
│   └── validation.ts     # Email validation
├── tests/
│   └── client.test.ts    # Unit tests
├── package.json
├── tsconfig.json
├── README.md
├── examples.ts           # Usage examples
└── .gitignore
```

## Development

### Install Dependencies

```bash
cd packages/sdk-node
npm install
```

### Build

```bash
npm run build
```

This will compile TypeScript to both CommonJS and ESM formats in the `dist/` directory.

### Development Mode

```bash
npm run dev
```

Watches for changes and rebuilds automatically.

### Type Checking

```bash
npm run typecheck
```

### Testing

```bash
npm test              # Run tests once
npm run test:watch    # Watch mode
```

## Architecture

### Client

The `GetMailer` class is the main entry point. It:

- Validates the API key
- Manages configuration (base URL, timeout, retries)
- Implements retry logic with exponential backoff
- Handles rate limits automatically
- Converts HTTP errors to typed exceptions

### Resources

Each resource (emails, domains, templates, etc.) is a separate class that:

- Takes the client instance in constructor
- Calls `client.request()` for all API operations
- Provides typed request/response interfaces

### Error Handling

Custom error classes for different scenarios:

- `AuthenticationError` - Invalid API key (401)
- `RateLimitError` - Rate limit exceeded (429) with retryAfter
- `ValidationError` - Invalid request data (400)
- `NotFoundError` - Resource not found (404)
- `ServerError` - Server errors (5xx)
- `NetworkError` - Network/timeout errors

### Retry Logic

The client automatically retries:

- Rate limit errors (429) - waits for the retry-after period
- Server errors (5xx) - exponential backoff: 1s, 2s, 4s
- Network errors - exponential backoff

It does NOT retry:

- Authentication errors (401)
- Validation errors (400)
- Not found errors (404)

### Type Safety

All requests and responses are fully typed:

```typescript
import type { SendEmailRequest, EmailResponse } from '@getmailer/sdk';

const request: SendEmailRequest = {
  from: 'hello@example.com',
  to: 'user@example.com',
  subject: 'Test',
  html: '<p>Test</p>',
};

const response: EmailResponse = await client.emails.send(request);
```

## Publishing

### Pre-publish Checklist

1. Update version in `package.json`
2. Update CHANGELOG (if exists)
3. Run tests: `npm test`
4. Type check: `npm run typecheck`
5. Build: `npm run build`
6. Test the package locally:
   ```bash
   npm pack
   # Install the .tgz file in another project to test
   ```

### Publish to npm

```bash
npm publish --access public
```

## API Coverage

The SDK covers these GetMailer API endpoints:

### Emails (/api/emails)
- ✅ POST - Send email
- ✅ POST - Send template email
- ✅ POST /api/batch - Send batch emails
- ✅ GET - List emails
- ✅ GET /:id - Get email details
- ✅ GET /api/batch - List batches
- ✅ GET /api/batch/:id - Get batch details
- ✅ DELETE /api/batch - Cancel batch

### Domains (/api/domains)
- ✅ GET - List domains
- ✅ POST - Add domain
- ✅ POST /verify - Verify domain
- ✅ DELETE - Delete domain

### Templates (/api/templates)
- ✅ GET - List templates
- ✅ GET /:id - Get template
- ✅ POST - Create template
- ✅ PUT - Update template
- ✅ DELETE - Delete template

### Audiences (/api/audiences)
- ✅ GET - List audiences
- ✅ GET /:id - Get audience
- ✅ POST - Create audience
- ✅ DELETE /:id - Delete audience
- ✅ GET /:id/contacts - List contacts
- ✅ POST /:id/contacts - Add contacts (bulk)
- ✅ DELETE /:id/contacts - Remove contacts

### Webhooks (/api/webhooks)
- ✅ GET - List webhooks
- ✅ POST - Create webhook
- ✅ PUT - Update webhook
- ✅ DELETE - Delete webhook

### Validation (/api/validation)
- ✅ POST - Validate single email
- ✅ POST /batch - Validate multiple emails

## Features

### Implemented

- ✅ Full TypeScript support
- ✅ Automatic retry with exponential backoff
- ✅ Request timeout configuration
- ✅ Custom error classes
- ✅ Idempotency key support (via headers)
- ✅ Rate limit handling
- ✅ Debug mode
- ✅ Pagination support
- ✅ ESM and CJS builds

### Future Enhancements

- [ ] Request/response interceptors
- [ ] Webhook signature verification helper
- [ ] Upload attachments
- [ ] Stream large datasets
- [ ] Browser support (via fetch polyfill)
- [ ] Built-in caching layer
- [ ] Metrics/telemetry
- [ ] Mock mode for testing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Run type check and tests
6. Submit a pull request

## License

MIT
