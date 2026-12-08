# Changelog

## Versioning convention

Each Markdown file has its own semantic version in its metadata (`version`), plus a `generated` date and an `article_last_updated` date copied from the source article.

- **MAJOR**: the structure or evaluation method of the file changes in a way that can change a recommendation.
- **MINOR**: new vendors, sections, criteria or a material refresh of vendor facts or source article content.
- **PATCH**: wording, link and formatting fixes with no change in meaning.

Repository releases are listed below; `manifest.json` records the current version of every file. A file is regenerated when its source article or the vendor research changes (see the generator documentation held by Scispot).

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
