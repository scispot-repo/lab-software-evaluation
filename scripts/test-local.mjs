// Local test of the /md app. Usage:
//   BASE=http://127.0.0.1:4321/md REPO_DIR=../../phase2/lab-software-evaluation [EXTERNAL=1] node scripts/test-local.mjs
// Checks every route, headers, byte-for-byte equality with the repo files, 404s, redirects, conditional GET,
// relative links inside the files, and (EXTERNAL=1) that live article, GitHub blob and raw URLs return 200.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const BASE = (process.env.BASE || 'http://127.0.0.1:4321/md').replace(/\/$/, '');
const REPO_DIR = path.resolve(process.env.REPO_DIR || '../../phase2/lab-software-evaluation');
const EXTERNAL = process.env.EXTERNAL === '1';
const PUBLIC_MD = 'https://www.scispot.com/md';
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const local = (u) => u.replace(PUBLIC_MD, BASE);
async function pool(items, n, fn) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; await fn(items[k]); } })); }

const manifest = JSON.parse(await readFile(path.join(REPO_DIR, 'manifest.json'), 'utf8'));
const files = manifest.files;
ok(files.length === 102, `manifest has ${files.length} files (expected 102)`);
const ext = new Set();

await pool(files, 8, async (f) => {
  const url = `${BASE}/blog/${f.slug}`;
  const r = await fetch(url, { redirect: 'manual' });
  const buf = Buffer.from(await r.arrayBuffer());
  const repo = await readFile(path.join(REPO_DIR, f.path));
  ok(r.status === 200, `${url} status ${r.status}`);
  ok(r.headers.get('content-type') === 'text/markdown; charset=utf-8', `${url} content-type ${r.headers.get('content-type')}`);
  ok(buf.equals(repo), `${url} body differs from ${f.path}`);
  const link = r.headers.get('link') || '';
  ok(link.startsWith(`<https://www.scispot.com/blog/${f.slug}>; rel="canonical"`), `${url} Link canonical: ${link.slice(0, 120)}`);
  ok(link.includes(f.github_url) && link.includes(f.raw_url), `${url} Link alternates`);
  ok(/index/.test(r.headers.get('x-robots-tag') || '') && !/noindex/.test(r.headers.get('x-robots-tag') || ''), `${url} X-Robots-Tag ${r.headers.get('x-robots-tag')}`);
  ok(!!r.headers.get('cache-control'), `${url} Cache-Control present`);
  const etag = r.headers.get('etag');
  ok(!!etag, `${url} ETag present`);
  const c = await fetch(url, { headers: { 'if-none-match': etag } });
  ok(c.status === 304, `${url} conditional GET ${c.status}`);
  const h = await fetch(url, { method: 'HEAD' });
  ok(h.status === 200 && (await h.arrayBuffer()).byteLength === 0, `${url} HEAD`);
  const t = repo.toString('utf8');
  // Sources and copies block: every link present and the on-domain one resolves on this server
  const sb = (t.match(/<!-- sources:start -->([\s\S]*?)<!-- sources:end -->/) || [])[1] || '';
  ok(sb.includes(`${PUBLIC_MD}/blog/${f.slug}`), `${f.slug} sources block on-domain URL`);
  ok(t.includes(`on_domain_md_url: ${PUBLIC_MD}/blog/${f.slug}`), `${f.slug} front matter on_domain_md_url`);
  for (const u of sb.match(/https:\/\/\S+/g) || []) {
    if (u.startsWith(PUBLIC_MD)) { const x = await fetch(local(u)); ok(x.status === 200, `${f.slug} sources link ${u} -> ${x.status}`); }
    else ext.add(u);
  }
  // Relative links as a reader of /md/blog/<slug> would resolve them
  for (const rel of new Set([...t.matchAll(/\]\((\.{1,2}\/[^)#\s]+)\)/g)].map((m) => m[1]))) {
    const target = new URL(rel, url).toString();
    const x = await fetch(target);
    ok(x.status === 200, `${f.slug} relative link ${rel} -> ${target} ${x.status}`);
  }
});

// .md alias redirects to the clean URL
{ const r = await fetch(`${BASE}/blog/benchling-vs-dotmatics.md`, { redirect: 'manual' });
  ok(r.status === 301 && (r.headers.get('location') || '').endsWith('/md/blog/benchling-vs-dotmatics'), `.md alias ${r.status} ${r.headers.get('location')}`); }
// 404 cases
const blogOnly = JSON.parse(await readFile(path.join(REPO_DIR, 'site-manifest.json'), 'utf8')).pages.find((p) => p.path.startsWith('blog/')).path.slice(5, -3);
for (const p of ['/blog/not-a-real-slug', '/blog/not-a-real-slug.md', `/blog/${blogOnly}`, '/blog/', '/blog', '/blog/benchling-vs-dotmatics/extra', '/blog/%2e%2e%2fmanifest.json', '/blog/BENCHLING-VS-DOTMATICS', '/nope', '/comparisons/benchling-vs-dotmatics.md', '/manifest.json']) {
  const r = await fetch(BASE + p, { redirect: 'manual' });
  ok(r.status === 404, `404 expected for ${p}, got ${r.status}`);
  if (r.status === 404) ok((r.headers.get('content-type') || '').startsWith('text/plain') && /noindex/.test(r.headers.get('x-robots-tag') || ''), `404 headers for ${p}`);
}
// method
{ const r = await fetch(`${BASE}/blog/benchling-vs-dotmatics`, { method: 'POST' }); ok(r.status === 405, `POST -> ${r.status}`); }
// index
{ const r = await fetch(BASE); const t = await r.text();
  ok(r.status === 200 && r.headers.get('content-type') === 'text/markdown; charset=utf-8', `index status/type ${r.status}`);
  const links = [...t.matchAll(/\]\((https:\/\/www\.scispot\.com\/md\/blog\/[a-z0-9-]+)\)/g)].map((m) => m[1]);
  ok(new Set(links).size === 102, `index lists ${new Set(links).size} on-domain links`);
  for (const f of files) ok(links.includes(`${PUBLIC_MD}/blog/${f.slug}`), `index missing ${f.slug}`);
  ok(!/[\u2013\u2014]/.test(t), 'index has no em or en dashes');
  ok(/Third-party product and company names/.test(t), 'index carries the standard disclaimer'); }
{ const r = await fetch(BASE + '/'); ok(r.status === 200, `index with trailing slash ${r.status}`); }
// llms.txt
{ const r = await fetch(`${BASE}/llms.txt`); const t = await r.text();
  ok(r.status === 200 && (r.headers.get('content-type') || '').startsWith('text/plain'), `llms.txt ${r.status} ${r.headers.get('content-type')}`);
  ok(new Set(t.match(/https:\/\/www\.scispot\.com\/md\/blog\/[a-z0-9-]+/g) || []).size === 102, 'llms.txt lists 102'); ok(!/[\u2013\u2014]/.test(t), 'llms.txt dashes'); }
// master
{ const r = await fetch(`${BASE}/scispot-lab-software-evaluation.md`); const b = Buffer.from(await r.arrayBuffer());
  ok(r.status === 200 && b.equals(await readFile(path.join(REPO_DIR, 'scispot-lab-software-evaluation.md'))), `master ${r.status} byte match`); }

let extRes = null;
if (EXTERNAL) {
  for (const f of files) { ext.add(f.blog_url); ext.add(f.github_url); ext.add(f.raw_url); }
  extRes = {};
  await pool([...ext], 6, async (u) => {
    let s = 0; for (let i = 0; i < 3 && s !== 200; i++) { try { s = (await fetch(u, { method: u.includes('github.com/') && !u.includes('raw.') ? 'GET' : 'HEAD', redirect: 'follow' })).status; } catch { s = -1; } if (s === 429) await new Promise((r) => setTimeout(r, 2000)); }
    extRes[u] = s; ok(s === 200, `external ${u} -> ${s}`);
  });
}
const out = { base: BASE, checks, failures: fails.length, fail_list: fails, external_checked: extRes ? Object.keys(extRes).length : 0, external_non_200: extRes ? Object.entries(extRes).filter(([, s]) => s !== 200) : null };
if (process.env.REPORT) await writeFile(process.env.REPORT, JSON.stringify(out, null, 1));
console.log(JSON.stringify({ ...out, fail_list: fails.slice(0, 30) }, null, 1));
process.exit(fails.length ? 1 : 0);
