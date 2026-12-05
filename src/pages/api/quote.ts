import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { Resend } from 'resend';
import { handleQuote } from '@/lib/quote-handler';
import { verifyTurnstile } from '@/lib/turnstile';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const env = {
    TURNSTILE_SECRET_KEY: getSecret('TURNSTILE_SECRET_KEY'),
    RESEND_API_KEY: getSecret('RESEND_API_KEY'),
    QUOTE_TO_EMAIL: getSecret('QUOTE_TO_EMAIL'),
    QUOTE_FROM_EMAIL: getSecret('QUOTE_FROM_EMAIL'),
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
