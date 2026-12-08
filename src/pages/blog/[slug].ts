import type { APIRoute } from 'astro';
import { BY_SLUG } from '../../lib/content';
import { textResponse, notFound, redirect } from '../../lib/respond';

export const prerender = false;
export const config = { runtime: 'edge' };

export const ALL: APIRoute = ({ params, request }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  const raw = params.slug ?? '';
  // Relative links inside the files use ./<slug>.md, so /md/blog/<slug>.md redirects to the clean URL.
  if (raw.endsWith('.md')) {
    const slug = raw.slice(0, -3);
    return BY_SLUG.has(slug) ? redirect(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/blog/${slug}`) : notFound(request);
  }
  const f = BY_SLUG.get(raw);
  if (!f) return notFound(request);
  return textResponse(request, f.content, {
    etag: f.sha256,
    links: [
      `<${f.blog_url}>; rel="canonical"`,
      `<${f.github_url}>; rel="alternate"; type="text/html"; title="GitHub copy"`,
      `<${f.raw_url}>; rel="alternate"; type="text/markdown"; title="Raw copy on GitHub"`,
    ],
  });
};
