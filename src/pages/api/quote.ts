import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { handleQuote } from '@/lib/quote-handler';
import { verifyTurnstile } from '@/lib/turnstile';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const env = {
    TURNSTILE_SECRET_KEY: import.meta.env.TURNSTILE_SECRET_KEY,
    RESEND_API_KEY: import.meta.env.RESEND_API_KEY,
    QUOTE_TO_EMAIL: import.meta.env.QUOTE_TO_EMAIL,
    QUOTE_FROM_EMAIL: import.meta.env.QUOTE_FROM_EMAIL,
  };
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined;

  const { status, body } = await handleQuote(
    await request.text(),
    env,
    {
      verify: verifyTurnstile,
      send: async (msg) => {
        // Resend v6 returns { data, error } instead of throwing.
        const { error } = await new Resend(env.RESEND_API_KEY).emails.send(msg);
        if (error) throw new Error(`resend ${error.name}`);
      },
    },
    ip,
  );
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
};
