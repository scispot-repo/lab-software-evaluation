import { SOURCE } from './content';

const enc = new TextEncoder();

interface Opts {
  status?: number;
  type?: string;
  etag?: string;          // strong validator, sha256 of the body
  links?: string[];       // Link header values, canonical first
  robots?: string;
}

// Note: Webflow Cloud replaces any Cache-Control response header with "private, no-cache"
// (developers.webflow.com/webflow-cloud/limits#header-behavior-limitations). We still send one so the
// app behaves correctly anywhere else, and rely on ETag / If-None-Match for cheap revalidation.
const CACHE = 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800';

export function textResponse(request: Request, body: string, o: Opts = {}): Response {
  const h = new Headers();
  h.set('Content-Type', o.type ?? 'text/markdown; charset=utf-8');
  h.set('X-Robots-Tag', o.robots ?? 'index, follow');
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('Access-Control-Allow-Origin', '*');
  h.set('Content-Language', 'en');
  h.set('Cache-Control', CACHE);
  h.set('X-Scispot-Source-Commit', SOURCE.commit);
  if (o.links?.length) h.set('Link', o.links.join(', '));
  const status = o.status ?? 200;
  if (o.etag) {
    const tag = `"${o.etag}"`;
    h.set('ETag', tag);
    const inm = request.headers.get('if-none-match');
    if (status === 200 && inm && inm.split(',').map((s) => s.trim().replace(/^W\//, '')).includes(tag)) {
      return new Response(null, { status: 304, headers: h });
    }
  }
  const bytes = enc.encode(body);
  h.set('Content-Length', String(bytes.byteLength));
  return new Response(request.method === 'HEAD' ? null : bytes, { status, headers: h });
}

export function notFound(request: Request, what = 'Not found'): Response {
  return textResponse(request,
    `${what}\n\nIndex of Scispot Markdown files: https://www.scispot.com/md\n`,
    { status: 404, type: 'text/plain; charset=utf-8', robots: 'noindex' });
}

export function redirect(location: string, status = 301): Response {
  return new Response(null, { status, headers: { Location: location, 'X-Robots-Tag': 'noindex' } });
}
