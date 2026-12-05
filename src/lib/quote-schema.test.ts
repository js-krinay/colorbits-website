import { describe, expect, it } from 'vitest';
import { quoteSchema } from './quote-schema';

const valid = {
  firstName: 'Sam',
  lastName: 'Taylor',
  email: 'sam@example.com',
  phone: '+61 400 000 000',
  productType: 'T-shirts',
  quantity: '50–99',
  placements: ['Front centre'],
  turnstileToken: 'token',
};

describe('quoteSchema', () => {
  it('accepts a complete valid quote', () => {
    const result = quoteSchema.safeParse({ ...valid, message: 'Two-colour logo', colourCount: '2' });
    expect(result.success).toBe(true);
  });

  it('requires productOther when productType is Other', () => {
    const result = quoteSchema.safeParse({ ...valid, productType: 'Other' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(['productOther']);
  });

  it('rejects phone with letters', () => {
    expect(quoteSchema.safeParse({ ...valid, phone: 'call me' }).success).toBe(false);
  });

  it('rejects unknown productType', () => {
    expect(quoteSchema.safeParse({ ...valid, productType: 'Spaceships' }).success).toBe(false);
  });

  it('rejects message over 2000 chars', () => {
    expect(quoteSchema.safeParse({ ...valid, message: 'x'.repeat(2001) }).success).toBe(false);
  });

  it('defaults placements to empty array', () => {
    const { placements, ...rest } = valid;
    const result = quoteSchema.parse(rest);
    expect(result.placements).toEqual([]);
  });
});
