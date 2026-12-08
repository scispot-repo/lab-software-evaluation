import type { APIRoute } from 'astro';
import { notFound } from '../lib/respond';

export const prerender = false;
export const config = { runtime: 'edge' };

// Anything under /md that is not a known route: plain-text 404 (no HTML shell).
export const ALL: APIRoute = ({ request }) => notFound(request);
