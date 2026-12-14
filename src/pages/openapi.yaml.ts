import type { APIRoute } from 'astro';
// @ts-ignore Vite raw import: the same file that lives in the GitHub repo root as openapi.yaml
import BODY from '../../openapi.yaml?raw';
import { REPO_URL } from '../lib/content';
import { textResponse } from '../lib/respond';

export const prerender = false;
export const config = { runtime: 'edge' };

// https://www.scispot.com/md/openapi.yaml : OpenAPI 3.1 description of the public demo booking API.
export const ALL: APIRoute = ({ request }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  return textResponse(request, BODY, {
    type: 'application/yaml; charset=utf-8',
    links: [`<${REPO_URL}/blob/develop/openapi.yaml>; rel="alternate"; type="text/html"; title="GitHub copy"`],
  });
};
