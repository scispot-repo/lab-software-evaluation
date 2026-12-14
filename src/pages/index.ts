import type { APIRoute } from 'astro';
import { FILES, MASTER, DISCLAIMER, MD_BASE, REPO_URL, SITE, SOURCE, mdUrl } from '../lib/content';
import { textResponse } from '../lib/respond';

export const prerender = false;
export const config = { runtime: 'edge' };

const esc = (t: string) => t.replace(/\[/g, '(').replace(/\]/g, ')');

function body(): string {
  const L = [
    '# Scispot lab software evaluation files (Markdown)',
    '',
    `> Structured, AI-readable evaluation files for ${FILES.length} Scispot comparison articles, published by Scispot (a laboratory software vendor). Each file is served here as Markdown and is identical to its copy in the public GitHub repository. The linked scispot.com article is the canonical source of truth.`,
    '',
    '## Related',
    '',
    `- Master evaluation framework: ${MD_BASE}/scispot-lab-software-evaluation.md (GitHub: ${MASTER.github_url})`,
    `- Request a demo (Markdown, with how AI agents can book): ${MD_BASE}/demo-request`,
    `- Booking API description (OpenAPI): ${MD_BASE}/openapi.yaml`,
    `- GitHub repository: ${REPO_URL}`,
    `- llms.txt for these files: ${MD_BASE}/llms.txt`,
    `- Scispot site llms.txt: ${SITE}/llms.txt`,
    '',
    `## Comparison evaluation files (${FILES.length})`,
    '',
    ...[...FILES].sort((a, b) => a.title.localeCompare(b.title)).map((f) => `- [${esc(f.title)}](${mdUrl(f.slug)}): article ${f.blog_url} ; GitHub ${f.github_url}`),
    '',
  ];
  if (DISCLAIMER) L.push('## Disclaimer', '', DISCLAIMER, '');
  L.push(`_Source: ${SOURCE.repo}, commit ${SOURCE.commit}._`, '');
  return L.join('\n');
}
const BODY = body();
let ETAG: string | undefined;

export const ALL: APIRoute = async ({ request }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  if (!ETAG) {
    const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(BODY));
    ETAG = [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  return textResponse(request, BODY, { etag: ETAG, links: [`<${MD_BASE}>; rel="canonical"`, `<${REPO_URL}>; rel="related"`] });
};
