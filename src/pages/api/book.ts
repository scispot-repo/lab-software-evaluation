import type { APIRoute } from 'astro';
import { DEFAULT_TZ, DOCS_URL, DURATION_MIN, clientIp, emailCheck, errorBody, json, methodNotAllowed, preflight, rateLimit, readEnv, upstreamFetch, upstreamHeaders, upstreamUrl, validTz } from '../../lib/booking';

export const prerender = false;
export const config = { runtime: 'edge' };

// POST /md/api/book (application/json)
// Books a 30 minute Scispot consultation, or records a request so the team emails the person to pick a time.
// Validates and forwards to POST /webhook/agent-demo-book. It stores nothing, never echoes name or email back,
// and never logs a body. Authoritative limits, de-duplication and the HubSpot booking live in the upstream workflow.

const MAX_BODY = 8 * 1024;
const MSG_BOOKED = 'Booked. A confirmation and calendar invitation are sent to the email address provided. To reschedule or cancel, use the link in that email.';
const MSG_REQUEST = 'Request received. The Scispot team will email the address provided within one business day to confirm a time.';
// undefined = absent or empty, null = present but wrong type or too long, string = cleaned value
const str = (v: unknown, max: number): string | null | undefined =>
  v === undefined || v === null || v === '' ? undefined : typeof v === 'string' && v.length <= max ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim() : null;
const rid = () => 'req_' + [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');

export const ALL: APIRoute = async ({ request }) => {
  if (request.method === 'OPTIONS') return preflight();
  if (request.method !== 'POST') return methodNotAllowed('POST');
  const env = readEnv();
  const ip = clientIp(request);

  const rlH = rateLimit('book-h:' + ip, 5, 3600_000);
  const rlD = rlH.limited ? rlH : rateLimit('book-d:' + ip, 10, 86_400_000);
  if (rlH.limited || rlD.limited) {
    const ra = rlH.limited ? rlH.retryAfter : rlD.retryAfter;
    return json(errorBody('rate_limited', 'Too many booking attempts from this address. Try again later or email the team.', { retry_after_seconds: ra }), 429, { 'Retry-After': String(ra) });
  }

  const ct = (request.headers.get('content-type') || '').toLowerCase();
  if (!ct.startsWith('application/json')) return json(errorBody('unsupported_media_type', 'Send Content-Type: application/json.'), 415);
  const text = await request.text();
  if (text.length > MAX_BODY) return json(errorBody('payload_too_large', 'Body must be 8 KB or less.'), 413);
  let b: any;
  try { b = JSON.parse(text); } catch { return json(errorBody('validation_error', 'Body is not valid JSON.', { errors: [{ field: 'body', code: 'invalid_json' }] }), 400); }
  if (!b || typeof b !== 'object' || Array.isArray(b)) return json(errorBody('validation_error', 'Body must be a JSON object.', { errors: [{ field: 'body', code: 'invalid_json' }] }), 400);

  // Honeypot: website_confirm is documented as "leave this out". If it is filled, pretend it worked and drop it.
  if (typeof b.website_confirm === 'string' && b.website_confirm.trim() !== '') {
    return json({ ok: true, status: 'request_received', request_id: rid(), message: MSG_REQUEST }, 202);
  }

  const errors: { field: string; code: string }[] = [];
  const need = (field: string, v: string | null | undefined) => { if (v === undefined) errors.push({ field, code: 'required' }); else if (v === null) errors.push({ field, code: 'invalid' }); return v ?? ''; };
  const opt = (field: string, v: string | null | undefined) => { if (v === null) errors.push({ field, code: 'invalid' }); return v ?? undefined; };
  const first_name = need('first_name', str(b.first_name, 60));
  const last_name = need('last_name', str(b.last_name, 60));
  const email = need('email', str(b.email, 254));
  const company = need('company', str(b.company, 120));
  const role = opt('role', str(b.role, 100));
  const notes = opt('notes', str(b.notes, 1000));
  const timeframe_text = opt('timeframe_text', str(b.timeframe_text, 200));
  const slotIn = opt('slot_start', str(b.slot_start, 40));
  const tzIn = opt('timezone', str(b.timezone, 64));
  const agent_name = opt('agent_name', str(b.agent_name, 80));
  const client_ref = opt('client_ref', str(b.client_ref, 64));
  const timezone = tzIn || DEFAULT_TZ;
  if (tzIn && !validTz(tzIn)) errors.push({ field: 'timezone', code: 'invalid_timezone' });

  let slot_start: string | undefined;
  if (slotIn) {
    const t = Date.parse(slotIn);
    if (Number.isNaN(t) || !/^\d{4}-\d{2}-\d{2}T/.test(slotIn)) errors.push({ field: 'slot_start', code: 'invalid_datetime' });
    else if (t < Date.now() + 30 * 60_000) errors.push({ field: 'slot_start', code: 'in_the_past' });
    else if (t > Date.now() + 90 * 86_400_000) errors.push({ field: 'slot_start', code: 'too_far_ahead' });
    else slot_start = new Date(t).toISOString();
  }
  if (!slotIn && !timeframe_text && !errors.some((e) => e.field === 'slot_start' || e.field === 'timeframe_text')) errors.push({ field: 'slot_start', code: 'slot_or_timeframe_required' });
  if (errors.length) return json(errorBody('validation_error', 'Some fields are missing or invalid. Values are not echoed.', { errors }), 400);

  // 422: email problems and missing consent
  const emailState = emailCheck(email);
  if (emailState === 'invalid') return json(errorBody('invalid_email', 'The email address is not valid.', { errors: [{ field: 'email', code: 'invalid_email' }] }), 422);
  if (emailState === 'personal') return json(errorBody('work_email_required', 'Use a work email address. Personal and disposable mailboxes are not accepted.', { errors: [{ field: 'email', code: 'work_email_required' }] }), 422);
  if (b.consent !== true) return json(errorBody('consent_required', 'consent must be true: the person asked for this booking and agrees Scispot may contact them.', { errors: [{ field: 'consent', code: 'must_be_true' }] }), 422);

  const rle = rateLimit('book-email:' + email.toLowerCase(), 2, 86_400_000);
  if (rle.limited) return json(errorBody('rate_limited', 'A booking was already attempted for this address today. Check your inbox or email the team.', { retry_after_seconds: rle.retryAfter }), 429, { 'Retry-After': String(rle.retryAfter) });

  const target = upstreamUrl(env, '/webhook/agent-demo-book');
  if (!target) return json(errorBody('booking_unavailable', 'Booking is not available right now. Use the fallback options.'), 503, { 'Retry-After': '300' });

  const payload = {
    first_name, last_name, email, company, role, notes, timeframe_text, slot_start, timezone, agent_name, client_ref,
    consent: true, website_confirm: '',
  };
  const idem = (request.headers.get('idempotency-key') || '').slice(0, 80);

  let r: Response;
  try {
    r = await upstreamFetch(target, { method: 'POST', headers: upstreamHeaders(env, request, { 'Content-Type': 'application/json', ...(idem ? { 'Idempotency-Key': idem } : {}) }), body: JSON.stringify(payload) }, 18_000);
  } catch {
    return json(errorBody('upstream_timeout', 'Booking could not be confirmed in time. Do not retry right away: the request may still have gone through, so check the inbox for a confirmation or email the team.'), 504);
  }
  let u: any = null;
  try { u = await r.json(); } catch { /* not JSON */ }
  const reqId = typeof u?.request_id === 'string' ? u.request_id.slice(0, 64) : undefined;

  if (r.status === 409 || u?.error === 'slot_taken') {
    const alternatives = (Array.isArray(u?.alternatives) ? u.alternatives : [])
      .map((a: any) => (typeof a === 'string' ? a : a?.slot_start))
      .filter((a: unknown): a is string => typeof a === 'string' && !Number.isNaN(Date.parse(a)))
      .map((a: string) => new Date(a).toISOString()).slice(0, 5);
    return json(errorBody('slot_taken', 'That time was just taken. Pick one of the alternatives or call GET /md/api/availability.', { request_id: reqId, alternatives }), 409);
  }
  if (r.status === 429) return json(errorBody('rate_limited', 'Too many booking attempts. Try again later or email the team.', { retry_after_seconds: 3600 }), 429, { 'Retry-After': '3600' });
  if (r.status === 422) {
    const code = ['invalid_email', 'work_email_required', 'consent_required'].includes(u?.error) ? u.error : 'work_email_required';
    return json(errorBody(code, 'The email address or consent was rejected. Use a real work email and set consent to true.', { request_id: reqId }), 422);
  }
  if (r.status === 400) return json(errorBody('validation_error', 'The booking service rejected the request. Check the fields and try again.', { request_id: reqId }), 400);
  // 403 means the proxy secret is wrong (a deployment problem, not the caller's), so agents see a generic outage.
  if (!(r.status === 200 || r.status === 202) || !u || u.ok === false) return json(errorBody('booking_unavailable', 'The booking could not be completed. Use the fallback options.'), 503, { 'Retry-After': '300' });

  const booked = r.status === 200 && (u.status === undefined || u.status === 'booked') && typeof u.meeting_start === 'string' && !Number.isNaN(Date.parse(u.meeting_start));
  if (booked) {
    return json({ ok: true, status: 'booked', request_id: reqId, meeting_start: new Date(u.meeting_start).toISOString(), duration_minutes: DURATION_MIN, message: MSG_BOOKED, docs: DOCS_URL }, 200);
  }
  return json({ ok: true, status: 'request_received', request_id: reqId, message: MSG_REQUEST, docs: DOCS_URL }, 202);
};
