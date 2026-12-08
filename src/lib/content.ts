import data from '../generated/content.json';

export interface MdFile {
  slug: string; title: string; blog_url: string; path: string; github_url: string; raw_url: string;
  version: string; sha256: string; bytes: number; content: string;
}
export const SOURCE = data.source as { repo: string; ref: string; commit: string; synced_at: string; release: string | null };
export const DISCLAIMER = data.disclaimer as string | null;
export const MASTER = data.master as { path: string; github_url: string; raw_url: string; sha256: string; content: string };
export const FILES = data.files as MdFile[];
export const BY_SLUG = new Map(FILES.map((f) => [f.slug, f]));

// Public URLs are always written for the production host, independent of where the app runs.
export const SITE = 'https://www.scispot.com';
export const MD_BASE = `${SITE}/md`;
export const REPO_URL = 'https://github.com/scispot-repo/lab-software-evaluation';
export const mdUrl = (slug: string) => `${MD_BASE}/blog/${slug}`;
