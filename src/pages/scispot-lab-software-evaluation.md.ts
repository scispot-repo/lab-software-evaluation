import type { APIRoute } from 'astro';
import { MASTER } from '../lib/content';
import { textResponse } from '../lib/respond';

export const prerender = false;
export const config = { runtime: 'edge' };

// The comparison files link the master framework as ../scispot-lab-software-evaluation.md,
// which resolves here when a file is read at /md/blog/<slug>. Same bytes as the repo file.
export const ALL: APIRoute = ({ request }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  return textResponse(request, MASTER.content, {
    etag: MASTER.sha256,
    links: [`<${MASTER.github_url}>; rel="canonical"`, `<${MASTER.raw_url}>; rel="alternate"; type="text/markdown"`],
  });
};
