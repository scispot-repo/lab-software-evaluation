# Changelog

## Versioning convention

Each Markdown file has its own semantic version in its metadata (`version`), plus a `generated` date and an `article_last_updated` date copied from the source article.

- **MAJOR**: the structure or evaluation method of the file changes in a way that can change a recommendation.
- **MINOR**: new vendors, sections, criteria or a material refresh of vendor facts or source article content.
- **PATCH**: wording, link and formatting fixes with no change in meaning.

Repository releases are listed below; `manifest.json` records the current version of every file. A file is regenerated when its source article or the vendor research changes (see the generator documentation held by Scispot).

## Metadata correction (2026-12-10)

- No new release and no content change. Corrected stale version numbers so every file states its current version: the reserved call to action comment in the 102 `comparisons/` files now says version 1.0.2 (it said 1.0.0), and index.md, README.md and package.json now give the current repository release as 1.2.0 (they said 1.0.0). File versions stay 1.0.2, the master framework stays 2.0.0 and the repository release stays 1.2.0.

## Release 1.2.0 (2026-12-08)

- The 102 `comparisons/` files are served as Markdown on scispot.com at `https://www.scispot.com/md/blog/<slug>` (index at https://www.scispot.com/md).
- Added a "Sources and copies" section to every `comparisons/` file linking the live article (canonical), the scispot.com Markdown copy, the GitHub copy, the raw copy, the master evaluation framework and the repository. Added `on_domain_md_url` to front matter and an "On-domain Markdown copy" row to the metadata table. Each file PATCH 1.0.1 to 1.0.2. Paths, the analysis and the Disclaimer section are unchanged.
- `manifest.json` adds `on_domain_md_url` per file and an `on_domain` block. `site-manifest.json` adds `md_url` for the 102 comparison pages.
- README.md, index.md and llms.txt list the on-domain URLs. The master evaluation file is unchanged.

## Release 1.1.0 (2026-12-08)

- Added a Markdown copy of every public, canonical scispot.com page: 1918 pages mapped in `site-manifest.json` and listed in `site-index.md`. New folders: pages/, product/, lanes/, industries/, compliance/, services/, pricing/, demo/, case-studies/, resources/, compare/, blog/, integrations/.
- Website files carry `content_hash` and `last_fetched`; later builds rewrite only pages whose content changed and flag removed pages.
- Added a Disclaimer section to all 102 `comparisons/` files (each file PATCH 1.0.0 to 1.0.1). The text is the standard disclaimer in README.md, word for word, in every comparison and alternative file. No other change to those files; paths are unchanged.
- README.md, index.md and llms.txt describe the full-site files. manifest.json keeps its existing fields and adds a `site_manifest` pointer.
## Release 1.0.0 (2026-12-04)

- First public release of the comparison files: 102 files, one per Scispot comparison article, each at version 1.0.0.
- Scope: head-to-head comparisons, alternatives guides, best-of lists and buying guides. Single-vendor reviews and pricing guides are out of scope.
- Added README.md, index.md, manifest.json, llms.txt and this changelog.
- Master framework: scispot-lab-software-evaluation.md (its own version is stated in its metadata).
- Vendor facts reviewed from public sources between 2026-10-29 and 2026-12-04.
