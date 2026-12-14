// robots.txt follows the `launch` switch in src/data/site.json.
// Demo: block all crawling. Launched: allow it and point to the sitemap (@astrojs/sitemap, added at launch).
import type { APIRoute } from 'astro';
import { getSite } from '../lib/site';

export const GET: APIRoute = async ({ site: base }) => {
  const s = await getSite();
  const body = s.launch
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', base).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
