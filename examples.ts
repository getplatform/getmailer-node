/**
 * GetMailer SDK Usage Examples
 * 
 * These examples demonstrate how to use the GetMailer SDK
 * for various email operations.
 */

import { GetMailer } from './src';

// Initialize the client
const client = new GetMailer({
  apiKey: process.env.GETMAILER_API_KEY || 'gm_xxxxx',
  // Optional: Custom configuration
  // baseUrl: 'https://api.getmailer.co',
  // timeout: 30000,
  // maxRetries: 3,
  // debug: true,
});

// Example 1: Send a simple email
async function sendSimpleEmail() {
  const response = await client.emails.send({
    from: 'hello@example.com',
    to: 'user@example.com',
    subject: 'Hello from GetMailer!',
    html: '<h1>Welcome!</h1><p>Thanks for joining us.</p>',
    text: 'Welcome! Thanks for joining us.',
  });

  console.log('Email sent:', response.id);
  return response;
}

// Example 2: Send with template
async function sendTemplateEmail() {
  const response = await client.emails.sendTemplate({
    from: 'noreply@example.com',
    to: 'user@example.com',
    templateId: 'welcome',
    variables: {
      name: 'John Doe',
      verifyUrl: 'https://example.com/verify/abc123',
    },
  });

  console.log('Template email sent:', response.id);
  return response;
}

// Example 3: Send batch emails
async function sendBatchEmails() {
  const batch = await client.emails.sendBatch({
    name: 'Weekly Newsletter - Dec 2024',
    from: 'newsletter@example.com',
    templateId: 'newsletter',
    recipients: [
      { to: 'user1@example.com', variables: { name: 'Alice' } },
      { to: 'user2@example.com', variables: { name: 'Bob' } },
      { to: 'user3@example.com', variables: { name: 'Charlie' } },
    ],
  });

  console.log('Batch created:', batch.id);
  return batch;
}

// Example 4: Manage domains
async function manageDomains() {
  // Add domain
  const { domain } = await client.domains.add({
    name: 'example.com',
  });

  console.log('Domain added:', domain.id);
  console.log('DNS Records to configure:');
  domain.dnsRecords.forEach(record => {
    console.log(`  ${record.type} ${record.name} -> ${record.value}`);
  });

  // Verify domain (after DNS records are configured)
  const verified = await client.domains.verify({
    domainId: domain.id,
  });

  console.log('Domain verified:', verified.domain.verified);

  return domain;
}

// Example 5: Create and use templates
async function manageTemplates() {
  // Create template
  const template = await client.templates.create({
    name: 'Welcome Email',
    subject: 'Welcome to {{company_name}}, {{name}}!',
    html: `
      <h1>Hello {{name}}!</h1>
      <p>Welcome to {{company_name}}. We're excited to have you.</p>
      <a href="{{verify_url}}">Verify your email</a>
    `,
    text: 'Hello {{name}}! Welcome to {{company_name}}.',
  });

  console.log('Template created:', template.id);

  // Use template
  await client.emails.sendTemplate({
    from: 'hello@example.com',
    to: 'newuser@example.com',
    templateId: template.id,
    variables: {
      name: 'Jane',
      company_name: 'GetMailer',
      verify_url: 'https://example.com/verify/xyz789',
    },
  });

  return template;
}

// Example 6: Manage audiences and contacts
async function manageAudiences() {
  // Create audience
  const { audience } = await client.audiences.create({
    name: 'Newsletter Subscribers',
    description: 'Users who opted in for our weekly newsletter',
  });

  console.log('Audience created:', audience.id);

  // Add contacts
  const result = await client.audiences.contacts(audience.id).addBulk({
    contacts: [
      {
        email: 'alice@example.com',
        firstName: 'Alice',
        lastName: 'Johnson',
        customFields: { source: 'website', plan: 'premium' },
      },
      {
        email: 'bob@example.com',
        firstName: 'Bob',
        lastName: 'Smith',
        customFields: { source: 'referral' },
      },
    ],
  });

  console.log(`Added ${result.created} contacts`);

  // List contacts
  const { contacts } = await client.audiences.contacts(audience.id).list({
    limit: 50,
    subscribed: true,
  });

  console.log(`Total contacts: ${contacts.length}`);

  return audience;
}

// Example 7: Set up webhooks
async function setupWebhooks() {
  const webhook = await client.webhooks.create({
    name: 'Email Events',
    url: 'https://example.com/webhooks/getmailer',
    events: ['SENT', 'DELIVERED', 'OPENED', 'CLICKED', 'BOUNCED', 'COMPLAINED', 'FAILED'],
  });

  console.log('Webhook created:', webhook.id);
  console.log('Secret (save this!):', webhook.secret);

  return webhook;
}

// Example 8: Validate emails
async function validateEmails() {
  // Single validation
  const single = await client.validation.verify('user@example.com');
  console.log('Valid:', single.valid);
  console.log('Risk:', single.details.risk);
  console.log('Score:', single.details.score);

  // Batch validation
  const batch = await client.validation.verifyBatch([
    'good@example.com',
    'bad@',
    'disposable@tempmail.com',
  ]);

  console.log(`Valid: ${batch.summary.valid}/${batch.summary.total}`);

  return batch;
}

// Example 9: Error handling
async function handleErrors() {
  try {
    await client.emails.send({
      from: 'invalid',
      to: 'user@example.com',
      subject: 'Test',
      html: '<p>Test</p>',
    });
  } catch (error) {
    if (error instanceof Error) {
      console.error('Error:', error.message);
    }
  }
}

// Example 10: Pagination
async function paginateEmails() {
  let cursor: string | null = null;
  let page = 1;

  do {
    const response = await client.emails.list({
      limit: 100,
      cursor,
    });

    console.log(`Page ${page}: ${response.emails.length} emails`);

    for (const email of response.emails) {
      console.log(`  - ${email.subject} (${email.status})`);
    }

    cursor = response.nextCursor;
    page++;
  } while (cursor);
}

// Run examples (uncomment to test)
// sendSimpleEmail();
// sendTemplateEmail();
// sendBatchEmails();
// manageDomains();
// manageTemplates();
// manageAudiences();
// setupWebhooks();
// validateEmails();
// handleErrors();
// paginateEmails();
