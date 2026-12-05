import { describe, expect, it } from 'vitest';
import { buildQuoteEmail } from './quote-email';
import { quoteSchema } from './quote-schema';

const base = quoteSchema.parse({
  firstName: 'Sam',
  lastName: 'Taylor',
  email: 'sam@example.com',
  phone: '+61 400 000 000',
  productType: 'T-shirts',
  quantity: '50–99',
  turnstileToken: 'token',
});

describe('buildQuoteEmail', () => {
  it('subject includes name product and quantity', () => {
    expect(buildQuoteEmail(base).subject).toBe('Quote request: Sam Taylor – T-shirts, 50–99');
  });

  it('strips line breaks from subject', () => {
    const { subject } = buildQuoteEmail({ ...base, firstName: 'Sam\r\nBcc: evil@example.com', lastName: 'Tay\nlor' });
    expect(subject).not.toMatch(/[\r\n]/);
    expect(subject).toContain('Sam Bcc: evil@example.com');
  });

  it('text lists every field with dash for empty', () => {
    const { text } = buildQuoteEmail({ ...base, placements: ['Front centre', 'Sleeve'], message: 'Two-colour logo' });
    const lines = text.split('\n');

    expect(lines).toContain('First name: Sam');
    expect(lines).toContain('Last name: Taylor');
    expect(lines).toContain('Email: sam@example.com');
    expect(lines).toContain('Phone: +61 400 000 000');
    expect(lines).toContain('Product type: T-shirts');
    expect(lines).toContain('Other product: —');
    expect(lines).toContain('Quantity: 50–99');
    expect(lines).toContain('Supply garments: —');
    expect(lines).toContain('Preferred brand: —');
    expect(lines).toContain('Decoration method: —');
    expect(lines).toContain('Placement: Front centre, Sleeve');
    expect(lines).toContain('Print colours: —');
    expect(lines).toContain('Needed by: —');
    expect(text).toContain('Message:\nTwo-colour logo');
    expect(text).not.toContain('token');
    expect(buildQuoteEmail(base).text).toContain('Placement: —');
    expect(buildQuoteEmail(base).text).toContain('Message:\n—');
  });
});
