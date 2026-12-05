import type { APIRoute } from 'astro';
import { site } from '@/config/site';

export const GET: APIRoute = () =>
  new Response(
    site.launched ? `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap-index.xml\n` : 'User-agent: *\nDisallow: /\n',
    { headers: { 'content-type': 'text/plain' } },
  );
