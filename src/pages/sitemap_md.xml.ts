import type { APIRoute } from 'astro';
import { FILES, MD_BASE, SOURCE, mdUrl } from '../lib/content';
import { textResponse } from '../lib/respond';

export const prerender = false;
export const config = { runtime: 'edge' };

// Sitemap of the Markdown pages served by this app, at https://www.scispot.com/md/sitemap_md.xml.
// Separate from Webflow's own https://www.scispot.com/sitemap.xml, which is not touched.
// Built from the same FILES list as the routes, so new slugs appear after the next deploy.
// lastmod is the date the content was synced into this build (content only changes on a redeploy).
const LASTMOD = (SOURCE.synced_at || new Date().toISOString()).slice(0, 10);
const xmlEsc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const urls = [
  MD_BASE,
  `${MD_BASE}/scispot-lab-software-evaluation.md`,
  `${MD_BASE}/demo-request`,
  ...[...FILES].map((f) => mdUrl(f.slug)).sort(),
];

const BODY = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((u) => `  <url>\n    <loc>${xmlEsc(u)}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`),
  '</urlset>',
  '',
].join('\n');

export const ALL: APIRoute = ({ request }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  return textResponse(request, BODY, { type: 'application/xml; charset=utf-8', robots: 'noindex' });
};
