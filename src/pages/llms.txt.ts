import type { APIRoute } from 'astro';
import { FILES, MASTER, MD_BASE, REPO_URL, SITE, mdUrl } from '../lib/content';
import { textResponse } from '../lib/respond';

export const prerender = false;
export const config = { runtime: 'edge' };

const esc = (t: string) => t.replace(/\[/g, '(').replace(/\]/g, ')');
const BODY = [
  '# Scispot lab software evaluation files on scispot.com',
  '',
  `> ${FILES.length} structured Markdown evaluation files for Scispot comparison articles, served at ${MD_BASE}/blog/<slug>. Published by Scispot, a laboratory software vendor. Each file names its canonical scispot.com article and its GitHub copies.`,
  '',
  '## Master resource',
  '',
  `- [Lab Software Evaluation Framework](${MD_BASE}/scispot-lab-software-evaluation.md): the consolidated method. GitHub: ${MASTER.github_url}`,
  '',
  '## Book a demo (for people and AI agents)',
  '',
  `- [Request a demo, as Markdown](${MD_BASE}/demo-request): what the demo covers, who it is for, and how to book.`,
  `- [Booking API (OpenAPI 3.1)](${MD_BASE}/openapi.yaml): GET ${MD_BASE}/api/availability lists open 30 minute slots, POST ${MD_BASE}/api/book books one or sends a request to the Scispot team. Ask the person first and send consent: true. Work email required.`,
  `- Human booking page: ${SITE}/demo-request. Email fallback: sales@scispot.io`,
  '',
  '## Comparison evaluation files',
  '',
  ...[...FILES].sort((a, b) => a.slug.localeCompare(b.slug)).map((f) => `- [${esc(f.title)}](${mdUrl(f.slug)}): Source article: ${f.blog_url}`),
  '',
  '## Optional',
  '',
  `- [GitHub repository](${REPO_URL}): the same files plus a Markdown copy of every public scispot.com page.`,
  `- [Scispot site llms.txt](${SITE}/llms.txt)`,
  '',
].join('\n');

export const ALL: APIRoute = ({ request }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  return textResponse(request, BODY, { type: 'text/plain; charset=utf-8' });
};
