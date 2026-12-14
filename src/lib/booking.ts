// Shared helpers for the public demo booking API (/md/api/availability and /md/api/book).
// DRAFT. This file only talks to an upstream booking workflow (HubSpot Meetings) through env vars.
// It holds no secrets and no upstream URL: every upstream value is read from the Webflow Cloud environment.
//
// Env vars (set in the Webflow Cloud environment for the /md app, never committed):
//   AGENT_BOOKING_BASE_URL   base URL of the booking workflows, no trailing slash   (TBD from the automation bot)
//   AGENT_BOOKING_SECRET     shared secret, sent upstream as X-Agent-Booking-Secret    (mark as Secret; TBD, random 32+ chars)
//   AGENT_BOOKING_ENABLED    optional kill switch: set to "false" to stop forwarding and return the fallback
// Upstream paths (fixed): GET /webhook/agent-demo-availability and POST /webhook/agent-demo-book.
import { env as cfEnv } from 'cloudflare:workers';

export const SITE = 'https://www.scispot.com';
export const MD_BASE = `${SITE}/md`;
export const DOCS_URL = `${MD_BASE}/openapi.yaml`;
export const PAGE_URL = `${SITE}/demo-request`;
export const SALES_EMAIL = 'sales@scispot.io';
export const DEFAULT_TZ = 'America/Toronto';
export const DURATION_MIN = 30;

export type Env = Record<string, string | undefined>;

export function readEnv(): Env {
  return (cfEnv ?? {}) as Env;
}

export function upstreamUrl(env: Env, path: string): string | null {
  const base = (env.AGENT_BOOKING_BASE_URL || '').replace(/\/+$/, '');
  if (!/^(https:\/\/|http:\/\/127\.0\.0\.1[:/])/.test(base) || !env.AGENT_BOOKING_SECRET || env.AGENT_BOOKING_ENABLED === 'false') return null;
  return base + path;
}

export function fallbackBlock() {
  return { booking_page: PAGE_URL, email: SALES_EMAIL };
}

const BASE_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Idempotency-Key',
  'Access-Control-Max-Age': '86400',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex',
  'Cache-Control': 'no-store',
  Link: `<${DOCS_URL}>; rel="service-desc"; type="application/openapi+yaml"`,
};

export function json(body: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...BASE_HEADERS, ...extra } });
}

export function preflight(): Response {
  return new Response(null, { status: 204, headers: BASE_HEADERS });
}

export function methodNotAllowed(allow: string): Response {
  return json({ ok: false, error: 'method_not_allowed', message: `Use ${allow}. Docs: ${DOCS_URL}` }, 405, { Allow: allow + ', OPTIONS' });
}

export function errorBody(error: string, message: string, extra: Record<string, unknown> = {}) {
  return { ok: false, error, message, ...extra, fallback: fallbackBlock(), docs: DOCS_URL };
}

// ---- Best-effort rate limiting -------------------------------------------------------------------------------
// One Map per Worker isolate. It slows a single caller down but is NOT shared across isolates, so the upstream
// workflow enforces the authoritative limits (see endpoint-contract-for-automation.md).
const hits = new Map<string, number[]>();
export function rateLimit(key: string, max: number, windowMs: number): { limited: boolean; retryAfter: number } {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (arr.length >= max) {
    hits.set(key, arr);
    return { limited: true, retryAfter: Math.max(1, Math.ceil((windowMs - (now - arr[0])) / 1000)) };
  }
  arr.push(now);
  hits.set(key, arr);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < 86_400_000)) hits.delete(k);
  return { limited: false, retryAfter: 0 };
}

export function clientIp(request: Request): string {
  return request.headers.get('cf-connecting-ip') || (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
}

// ---- Validation ----------------------------------------------------------------------------------------------
// Same personal-mailbox list the demo-request page uses, plus a few common disposable providers.
// The upstream workflow does the full free and disposable check.
const BLOCKED_DOMAINS = new Set([
  'gmail.com', 'googlemail.com', 'yahoo.com', 'ymail.com', 'hotmail.com', 'outlook.com', 'live.com', 'msn.com',
  'icloud.com', 'me.com', 'aol.com', 'proton.me', 'protonmail.com', 'pm.me', 'gmx.com',
  'mailinator.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.com', 'yopmail.com', 'trashmail.com', 'example.com', 'example.org', 'test.com',
]);

export function emailCheck(v: string): 'ok' | 'invalid' | 'personal' {
  if (v.length > 254 || !/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/.test(v)) return 'invalid';
  const [local, domain] = v.toLowerCase().split('@');
  if (local.length > 64 || domain.includes('..')) return 'invalid';
  if (BLOCKED_DOMAINS.has(domain)) return 'personal';
  return 'ok';
}

export function validTz(tz: string): boolean {
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return /^[A-Za-z_]+(\/[A-Za-z_+\-0-9]+){0,2}$/.test(tz) || tz === 'UTC'; } catch { return false; }
}

// ISO 8601 local time with offset, e.g. 2026-12-15T13:00:00-05:00
export function localIso(iso: string, tz: string): string {
  const d = new Date(iso);
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(d).map((x) => [x.type, x.value]));
  const off = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' }).formatToParts(d).find((x) => x.type === 'timeZoneName')?.value ?? 'GMT';
  const o = off === 'GMT' ? '+00:00' : off.replace('GMT', '');
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}${o}`;
}

export async function upstreamFetch(url: string, init: RequestInit, ms: number): Promise<Response> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, { ...init, signal: ctl.signal }); } finally { clearTimeout(t); }
}

// Real client IP is forwarded so the upstream limits are per caller, not per proxy.
export function upstreamHeaders(env: Env, request: Request, extra: Record<string, string> = {}): Record<string, string> {
  const ip = clientIp(request);
  return {
    Accept: 'application/json',
    'X-Agent-Booking-Secret': env.AGENT_BOOKING_SECRET ?? '',
    'X-Forwarded-For': ip,
    'X-Client-IP': ip,
    'User-Agent': 'scispot-md-booking-proxy/1',
    ...extra,
  };
}
