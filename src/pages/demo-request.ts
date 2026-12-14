import type { APIRoute } from 'astro';
// @ts-ignore Vite raw import: the same file that lives in the GitHub repo at demo/demo-request.md
import BODY from '../../demo/demo-request.md?raw';
import { MD_BASE, REPO_URL, SITE } from '../lib/content';
import { textResponse } from '../lib/respond';

export const prerender = false;
export const config = { runtime: 'edge' };

// https://www.scispot.com/md/demo-request : Markdown version of https://www.scispot.com/demo-request, with a
// "For AI agents: how to book" section. One source of truth: demo/demo-request.md in the repo.
let ETAG: string | undefined;

export const ALL: APIRoute = async ({ request }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  if (!ETAG) {
    const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(BODY));
    ETAG = [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  return textResponse(request, BODY, {
    etag: ETAG,
    links: [
      `<${SITE}/demo-request>; rel="canonical"`,
      `<${MD_BASE}/openapi.yaml>; rel="service-desc"; type="application/openapi+yaml"`,
      `<${REPO_URL}/blob/develop/demo/demo-request.md>; rel="alternate"; type="text/html"; title="GitHub copy"`,
    ],
  });
};
