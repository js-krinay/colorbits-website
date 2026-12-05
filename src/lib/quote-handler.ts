import { z } from 'zod';
import { buildQuoteEmail } from './quote-email';
import { quoteSchema } from './quote-schema';
import type { verifyTurnstile } from './turnstile';

export type QuoteEnv = {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  QUOTE_TO_EMAIL?: string;
  QUOTE_FROM_EMAIL?: string;
};

type QuoteError = 'invalid' | 'captcha' | 'unavailable' | 'send_failed' | 'too_large';
type QuoteResult = {
  status: number;
  body: { ok: boolean; error?: QuoteError; fieldErrors?: Record<string, string[]> };
};
type QuoteDeps = {
  verify: typeof verifyTurnstile;
  send: (msg: { from: string; to: string; replyTo: string; subject: string; text: string }) => Promise<void>;
};

const MAX_BODY_BYTES = 10 * 1024;
const fail = (status: number, error: QuoteError): QuoteResult => ({ status, body: { ok: false, error } });

export async function handleQuote(rawBody: string, env: QuoteEnv, deps: QuoteDeps, ip?: string): Promise<QuoteResult> {
  if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) return fail(413, 'too_large');

  const { TURNSTILE_SECRET_KEY, RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = env;
  if (!TURNSTILE_SECRET_KEY || !RESEND_API_KEY || !QUOTE_TO_EMAIL || !QUOTE_FROM_EMAIL) {
    console.error('quote: server email/captcha config incomplete');
    return fail(503, 'unavailable');
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return fail(400, 'invalid');
  }

  const parsed = quoteSchema.safeParse(json);
  if (!parsed.success) {
    return { status: 400, body: { ok: false, error: 'invalid', fieldErrors: z.flattenError(parsed.error).fieldErrors } };
  }
  const q = parsed.data;

  if (!(await deps.verify(q.turnstileToken, TURNSTILE_SECRET_KEY, ip))) return fail(403, 'captcha');

  try {
    await deps.send({ from: QUOTE_FROM_EMAIL, to: QUOTE_TO_EMAIL, replyTo: q.email, ...buildQuoteEmail(q) });
  } catch (err) {
    console.error('quote: send failed', err instanceof Error ? err.message : 'unknown');
    return fail(502, 'send_failed');
  }
  return { status: 200, body: { ok: true } };
}
