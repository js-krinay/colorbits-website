import { describe, expect, it, vi } from 'vitest';
import { verifyTurnstile } from './turnstile';

const respond = (body: unknown) =>
  vi.fn(async () => new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } }));

describe('verifyTurnstile', () => {
  it('returns true when siteverify says success', async () => {
    expect(await verifyTurnstile('tok', 'secret', undefined, respond({ success: true }))).toBe(true);
  });

  it('returns false when siteverify says failure', async () => {
    const fetchImpl = respond({ success: false, 'error-codes': ['timeout-or-duplicate'] });
    expect(await verifyTurnstile('tok', 'secret', undefined, fetchImpl)).toBe(false);
  });

  it('returns false on network error', async () => {
    const fetchImpl = vi.fn(async () => {
      throw new TypeError('fetch failed');
    });
    expect(await verifyTurnstile('tok', 'secret', undefined, fetchImpl)).toBe(false);
  });

  it('sends secret, response and remoteip', async () => {
    const fetchImpl = respond({ success: true });
    await verifyTurnstile('tok', 'secret', '203.0.113.7', fetchImpl);

    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    expect(init.method).toBe('POST');
    const params = new URLSearchParams(init.body as URLSearchParams);
    expect(params.get('secret')).toBe('secret');
    expect(params.get('response')).toBe('tok');
    expect(params.get('remoteip')).toBe('203.0.113.7');
  });
});
