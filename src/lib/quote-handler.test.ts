import { describe, expect, it, vi } from 'vitest';
import { handleQuote, type QuoteEnv } from './quote-handler';

const env: QuoteEnv = {
  TURNSTILE_SECRET_KEY: 'ts-secret',
  RESEND_API_KEY: 're-key',
  QUOTE_TO_EMAIL: 'shop@example.com',
  QUOTE_FROM_EMAIL: 'quotes@example.com',
};

const valid = {
  firstName: 'Sam',
  lastName: 'Taylor',
  email: 'sam@example.com',
  phone: '+61 400 000 000',
  productType: 'T-shirts',
  quantity: '50–99',
  turnstileToken: 'token',
};

const makeDeps = () => ({
  verify: vi.fn(async () => true),
  send: vi.fn(async () => {}),
});

describe('handleQuote', () => {
  it('returns 503 when env is incomplete', async () => {
    const deps = makeDeps();
    const res = await handleQuote(JSON.stringify(valid), { ...env, RESEND_API_KEY: undefined }, deps);
    expect(res).toEqual({ status: 503, body: { ok: false, error: 'unavailable' } });
    expect(deps.send).not.toHaveBeenCalled();
  });

  it('rejects body over 10KB', async () => {
    const deps = makeDeps();
    // 4000 three-byte chars: 12KB in bytes, 4KB in string length
    const res = await handleQuote(JSON.stringify({ ...valid, message: '–'.repeat(4000) }), env, deps);
    expect(res).toEqual({ status: 413, body: { ok: false, error: 'too_large' } });
  });

  it('rejects non-JSON body', async () => {
    const res = await handleQuote('not json{', env, makeDeps());
    expect(res).toEqual({ status: 400, body: { ok: false, error: 'invalid' } });
  });

  it('returns 400 with fieldErrors for invalid input', async () => {
    const deps = makeDeps();
    const res = await handleQuote(JSON.stringify({ ...valid, phone: 'call me', productType: 'Mugs' }), env, deps);
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('invalid');
    expect(Object.keys(res.body.fieldErrors ?? {}).sort()).toEqual(['phone', 'productType']);
    expect(deps.verify).not.toHaveBeenCalled();
  });

  it('returns 403 when captcha fails', async () => {
    const deps = makeDeps();
    deps.verify.mockResolvedValue(false);
    const res = await handleQuote(JSON.stringify(valid), env, deps, '203.0.113.7');
    expect(res).toEqual({ status: 403, body: { ok: false, error: 'captcha' } });
    expect(deps.verify).toHaveBeenCalledWith('token', 'ts-secret', '203.0.113.7');
    expect(deps.send).not.toHaveBeenCalled();
  });

  it('returns 502 when send throws', async () => {
    const deps = makeDeps();
    deps.send.mockRejectedValue(new Error('resend exploded with re-key'));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const res = await handleQuote(JSON.stringify(valid), env, deps);
    expect(res).toEqual({ status: 502, body: { ok: false, error: 'send_failed' } });
  });

  it('returns 200 and sends with replyTo customer email', async () => {
    const deps = makeDeps();
    const res = await handleQuote(JSON.stringify(valid), env, deps);
    expect(res).toEqual({ status: 200, body: { ok: true } });
    expect(deps.send).toHaveBeenCalledWith({
      from: 'quotes@example.com',
      to: 'shop@example.com',
      replyTo: 'sam@example.com',
      subject: 'Quote request: Sam Taylor – T-shirts, 50–99',
      text: expect.stringContaining('Email: sam@example.com'),
    });
  });
});
