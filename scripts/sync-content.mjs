// Build-time content sync for the /md app.
// Pulls manifest.json, every comparisons/<slug>.md and the master file from the public repo
// scispot-repo/lab-software-evaluation at one pinned commit of MD_REF (default: develop), checks them,
// and writes src/generated/content.json, which is bundled into the Worker. No runtime dependency on GitHub.
//
// Env:
//   MD_SOURCE_DIR  build from a local copy of the repo instead of GitHub (used for local tests)
//   MD_REF         branch, tag or commit to pull (default: develop)
//   MD_STRICT=1    fail instead of falling back to the last committed snapshot when GitHub is unreachable
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'scispot-repo/lab-software-evaluation';
const REF = process.env.MD_REF || 'develop';
// When the app sits at the root of the content repo (the Webflow Cloud setup), build from that checkout.
const ROOT_CHECKOUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOCAL = process.env.MD_SOURCE_DIR || (process.env.MD_FROM_GITHUB === '1' ? undefined : ROOT_CHECKOUT);
const STRICT = process.env.MD_STRICT === '1';
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, '..', 'src', 'generated', 'content.json');
const sha256 = (s) => createHash('sha256').update(s, 'utf8').digest('hex');

async function fetchText(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': 'scispot-md-build' } });
      if (!r.ok) throw new Error(`${r.status} ${url}`);
      return await r.text();
    } catch (e) {
      if (i >= tries) throw e;
      await new Promise((res) => setTimeout(res, 500 * i));
    }
  }
}

async function resolveCommit() {
  if (/^[0-9a-f]{40}$/.test(REF)) return REF;
  try {
    const j = JSON.parse(await fetchText(`https://api.github.com/repos/${REPO}/commits/${encodeURIComponent(REF)}`));
    return j.sha;
  } catch (e) {
    console.warn(`[sync] could not resolve ${REF} to a commit (${e.message}); using the branch name`);
    return REF;
  }
}

async function loader() {
  if (LOCAL) {
    const dir = path.resolve(LOCAL);
    return { ref: process.env.WF_BRANCH || 'develop', commit: process.env.WF_COMMIT_SHA || process.env.GIT_COMMIT || 'repo-checkout', get: (p) => readFile(path.join(dir, p), 'utf8') };
  }
  const commit = await resolveCommit();
  return { ref: REF, commit, get: (p) => fetchText(`https://raw.githubusercontent.com/${REPO}/${commit}/${p}`) };
}

async function pool(items, n, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

function check(cond, msg) { if (!cond) throw new Error(`[sync] check failed: ${msg}`); }

async function build() {
  const src = await loader();
  const manifest = JSON.parse(await src.get('manifest.json'));
  const entries = manifest.files;
  check(Array.isArray(entries) && entries.length > 0, 'manifest.json has files');
  check(entries.length === manifest.file_count, `file_count ${manifest.file_count} matches ${entries.length} entries`);
  const seen = new Set();
  const files = await pool(entries, 6, async (e) => {
    check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug), `slug format ${e.slug}`);
    check(!seen.has(e.slug), `duplicate slug ${e.slug}`); seen.add(e.slug);
    check(e.path === `comparisons/${e.slug}.md`, `path for ${e.slug}`);
    check(e.blog_url === `https://www.scispot.com/blog/${e.slug}`, `blog_url for ${e.slug}`);
    const content = await src.get(e.path);
    check(content.length > 1000, `${e.path} has content`);
    check(content.includes(`canonical_source_url: ${e.blog_url}`), `${e.path} canonical_source_url`);
    return { slug: e.slug, title: e.title, blog_url: e.blog_url, path: e.path, github_url: e.github_url, raw_url: e.raw_url,
             version: e.version, sha256: sha256(content), bytes: Buffer.byteLength(content, 'utf8'), content };
  });
  const masterPath = manifest.master?.path || 'scispot-lab-software-evaluation.md';
  const masterContent = await src.get(masterPath);
  check(masterContent.length > 1000, 'master file has content');
  const disc = files[0].content.match(/<!-- disclaimer:start[^>]*-->\n## Disclaimer\n\n([\s\S]*?)\n<!-- disclaimer:end -->/);
  files.sort((a, b) => a.slug.localeCompare(b.slug));
  return {
    source: { repo: `https://github.com/${REPO}`, ref: src.ref, commit: src.commit, synced_at: new Date().toISOString(), release: manifest.release || null },
    disclaimer: disc ? disc[1] : null,
    master: { path: masterPath, github_url: manifest.master?.github_url, raw_url: manifest.master?.raw_url, sha256: sha256(masterContent), content: masterContent },
    files,
  };
}

try {
  const data = await build();
  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(data));
  console.log(`[sync] ${data.files.length} comparison files + master from ${data.source.repo} @ ${data.source.commit} -> src/generated/content.json`);
} catch (e) {
  let haveSnapshot = false; try { await access(OUT); haveSnapshot = true; } catch {}
  if (STRICT || !haveSnapshot) { console.error(e); process.exit(1); }
  console.warn(`[sync] ${e.message}\n[sync] keeping the existing snapshot in src/generated/content.json`);
}
