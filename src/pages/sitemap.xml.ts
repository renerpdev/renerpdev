import type { APIRoute } from 'astro';
import { routes } from '../data/copy';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Set Astro site to generate the sitemap.');

  const entries = Object.values(routes)
    .flatMap((locale) => Object.values(locale))
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
