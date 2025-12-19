import { describe, it, expect, beforeEach } from 'vitest';
import { GetMailer } from '../src/client';
import {
  GetMailerError,
  AuthenticationError,
  ValidationError,
} from '../src/errors';

describe('GetMailer SDK', () => {
  describe('Client initialization', () => {
    it('should create a client with valid config', () => {
      const client = new GetMailer({
        apiKey: 'gm_test_123',
      });

      expect(client).toBeInstanceOf(GetMailer);
      expect(client.emails).toBeDefined();
      expect(client.domains).toBeDefined();
      expect(client.templates).toBeDefined();
      expect(client.audiences).toBeDefined();
      expect(client.webhooks).toBeDefined();
      expect(client.validation).toBeDefined();
    });

    it('should throw error if API key is missing', () => {
      expect(() => {
        new GetMailer({
          apiKey: '',
        });
      }).toThrow(ValidationError);
    });

    it('should throw error if API key format is invalid', () => {
      expect(() => {
        new GetMailer({
          apiKey: 'invalid_key',
        });
      }).toThrow(ValidationError);
    });

    it('should use default config values', () => {
      const client = new GetMailer({
        apiKey: 'gm_test_123',
      });

      const config = client.getConfig();
      expect(config.baseUrl).toBe('https://api.getmailer.co');
      expect(config.timeout).toBe(30000);
      expect(config.maxRetries).toBe(3);
      expect(config.debug).toBe(false);
    });

    it('should accept custom config values', () => {
      const client = new GetMailer({
        apiKey: 'gm_test_123',
        baseUrl: 'https://custom.api.com',
        timeout: 60000,
        maxRetries: 5,
        debug: true,
      });

      const config = client.getConfig();
      expect(config.baseUrl).toBe('https://custom.api.com');
      expect(config.timeout).toBe(60000);
      expect(config.maxRetries).toBe(5);
      expect(config.debug).toBe(true);
    });
  });

  describe('Error classes', () => {
    it('should create GetMailerError correctly', () => {
      const error = new GetMailerError('Test error', 500, 'TEST_ERROR', { foo: 'bar' });

      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(GetMailerError);
      expect(error.name).toBe('GetMailerError');
      expect(error.message).toBe('Test error');
      expect(error.status).toBe(500);
      expect(error.code).toBe('TEST_ERROR');
      expect(error.details).toEqual({ foo: 'bar' });
    });

    it('should create AuthenticationError correctly', () => {
      const error = new AuthenticationError();

      expect(error).toBeInstanceOf(GetMailerError);
      expect(error.name).toBe('AuthenticationError');
      expect(error.status).toBe(401);
      expect(error.code).toBe('AUTHENTICATION_ERROR');
    });

    it('should create ValidationError correctly', () => {
      const error = new ValidationError('Invalid input');

      expect(error).toBeInstanceOf(GetMailerError);
      expect(error.name).toBe('ValidationError');
      expect(error.status).toBe(400);
      expect(error.code).toBe('VALIDATION_ERROR');
      expect(error.message).toBe('Invalid input');
    });
  });

  describe('Resource classes', () => {
    let client: GetMailer;

    beforeEach(() => {
      client = new GetMailer({
        apiKey: 'gm_test_123',
      });
    });

    it('should have emails resource', () => {
      expect(client.emails).toBeDefined();
      expect(typeof client.emails.send).toBe('function');
      expect(typeof client.emails.sendTemplate).toBe('function');
      expect(typeof client.emails.sendBatch).toBe('function');
      expect(typeof client.emails.get).toBe('function');
      expect(typeof client.emails.list).toBe('function');
    });

    it('should have domains resource', () => {
      expect(client.domains).toBeDefined();
      expect(typeof client.domains.list).toBe('function');
      expect(typeof client.domains.add).toBe('function');
      expect(typeof client.domains.verify).toBe('function');
      expect(typeof client.domains.delete).toBe('function');
    });

    it('should have templates resource', () => {
      expect(client.templates).toBeDefined();
      expect(typeof client.templates.list).toBe('function');
      expect(typeof client.templates.get).toBe('function');
      expect(typeof client.templates.create).toBe('function');
      expect(typeof client.templates.update).toBe('function');
      expect(typeof client.templates.delete).toBe('function');
    });

    it('should have audiences resource', () => {
      expect(client.audiences).toBeDefined();
      expect(typeof client.audiences.list).toBe('function');
      expect(typeof client.audiences.get).toBe('function');
      expect(typeof client.audiences.create).toBe('function');
      expect(typeof client.audiences.delete).toBe('function');
      expect(typeof client.audiences.contacts).toBe('function');
    });

    it('should have webhooks resource', () => {
      expect(client.webhooks).toBeDefined();
      expect(typeof client.webhooks.list).toBe('function');
      expect(typeof client.webhooks.create).toBe('function');
      expect(typeof client.webhooks.update).toBe('function');
      expect(typeof client.webhooks.delete).toBe('function');
    });

    it('should have validation resource', () => {
      expect(client.validation).toBeDefined();
      expect(typeof client.validation.verify).toBe('function');
      expect(typeof client.validation.verifyBatch).toBe('function');
    });

    it('should create audience contacts resource', () => {
      const contacts = client.audiences.contacts('audience_123');

      expect(contacts).toBeDefined();
      expect(typeof contacts.list).toBe('function');
      expect(typeof contacts.add).toBe('function');
      expect(typeof contacts.addBulk).toBe('function');
      expect(typeof contacts.remove).toBe('function');
    });
  });
});
