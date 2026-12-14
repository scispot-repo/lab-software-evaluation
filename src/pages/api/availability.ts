import type { APIRoute } from 'astro';
import { DEFAULT_TZ, DOCS_URL, DURATION_MIN, clientIp, errorBody, fallbackBlock, json, localIso, methodNotAllowed, preflight, rateLimit, readEnv, upstreamFetch, upstreamHeaders, upstreamUrl, validTz } from '../../lib/booking';

export const prerender = false;
export const config = { runtime: 'edge' };

// GET /md/api/availability?timezone=America/Toronto&days=14&limit=40
// Read only. Forwards to GET /webhook/agent-demo-availability (HubSpot Meetings) and returns a trimmed,
// agent-friendly list of 30 minute slots. Never returns host names or any visitor data.
export const ALL: APIRoute = async ({ request }) => {
  if (request.method === 'OPTIONS') return preflight();
  if (request.method !== 'GET' && request.method !== 'HEAD') return methodNotAllowed('GET');
  const env = readEnv();

  const rl = rateLimit('avail:' + clientIp(request), 20, 600_000);
  if (rl.limited) return json(errorBody('rate_limited', 'Too many availability requests. Try again later.', { retry_after_seconds: rl.retryAfter }), 429, { 'Retry-After': String(rl.retryAfter) });

  const url = new URL(request.url);
  const timezone = url.searchParams.get('timezone') || DEFAULT_TZ;
  if (!validTz(timezone)) return json(errorBody('validation_error', 'timezone must be an IANA time zone such as America/Toronto.', { errors: [{ field: 'timezone', code: 'invalid_timezone' }] }), 400);
  const daysRaw = url.searchParams.get('days');
  if (daysRaw !== null && !/^\d{1,2}$/.test(daysRaw)) return json(errorBody('validation_error', 'days must be a whole number from 1 to 30.', { errors: [{ field: 'days', code: 'invalid' }] }), 400);
  const days = Math.min(30, Math.max(1, daysRaw ? parseInt(daysRaw, 10) : 14));
  const limRaw = url.searchParams.get('limit');
  if (limRaw !== null && !/^\d{1,3}$/.test(limRaw)) return json(errorBody('validation_error', 'limit must be a whole number from 1 to 100.', { errors: [{ field: 'limit', code: 'invalid' }] }), 400);
  const limit = Math.min(100, Math.max(1, limRaw ? parseInt(limRaw, 10) : 40));

  const target = upstreamUrl(env, '/webhook/agent-demo-availability');
  if (!target) return json(errorBody('booking_unavailable', 'Live availability is not available right now. Use the fallback options.'), 503, { 'Retry-After': '300' });

  let data: any;
  try {
    const u = new URL(target);
    u.searchParams.set('timezone', timezone);
    u.searchParams.set('days', String(days));
    const r = await upstreamFetch(u.toString(), { method: 'GET', headers: upstreamHeaders(env, request) }, 18_000);
    if (!r.ok) throw new Error('upstream ' + r.status);
    data = await r.json();
  } catch {
    return json(errorBody('booking_unavailable', 'Live availability could not be loaded. Use the fallback options.'), 503, { 'Retry-After': '120' });
  }

  // Upstream returns slot start times as ISO strings. Objects with slot_start or start are tolerated too.
  const starts: string[] = (Array.isArray(data?.slots) ? data.slots : [])
    .map((s: any) => (typeof s === 'string' ? s : s?.slot_start ?? s?.start))
    .filter((s: unknown): s is string => typeof s === 'string' && !Number.isNaN(Date.parse(s)))
    .map((s: string) => new Date(s).toISOString())
    .filter((s: string) => Date.parse(s) > Date.now() && Date.parse(s) < Date.now() + days * 86_400_000)
    .sort();
  const uniq = [...new Set(starts)];
  const page = uniq.slice(0, limit);
  return json({
    ok: true,
    timezone,
    duration_minutes: DURATION_MIN,
    days,
    count: page.length,
    has_more: uniq.length > page.length,
    generated_at: new Date().toISOString(),
    slots: page.map((s) => ({ slot_start: s, slot_start_local: localIso(s, timezone) })),
    book_endpoint: 'https://www.scispot.com/md/api/book',
    fallback: fallbackBlock(),
    docs: DOCS_URL,
  }, 200);
};
