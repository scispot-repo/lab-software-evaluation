# Scispot lab software evaluation files

Public, ungated Markdown files that help an AI assistant evaluate laboratory software (LIMS, ELN, SDMS, LIS, QMS, lab automation and connected lab data) for a specific laboratory.

**Authorship and disclosure.** These files are written and published by Scispot, a laboratory software vendor. Scispot is one of the vendors in this category. Every file says so, separates what vendors state publicly from marketing claims and Scispot commentary, and writes "Not publicly documented" instead of guessing. Content is released after Scispot team review. The Scispot website remains the content source of truth; this repository is a distribution copy.

## Scope

The `comparisons/` files cover true comparisons: head-to-head comparisons, alternatives guides, best-of lists and buying guides. Since release 1.1.0 the repository also holds a Markdown copy of every other public, canonical scispot.com page, including single-vendor reviews and pricing guides (see below).

<!-- fullsite:start -->
## Full scispot.com website in Markdown (release 1.1.0)

Every public, canonical page in the scispot.com sitemap has a Markdown copy here: 1918 pages in total. The 102 curated `comparisons/` files are unchanged in structure and path (AI Share on scispot.com reads them). Other pages are faithful copies of the live page text, not rewrites.

| Folder | Contents | Files |
|---|---|---|
| [pages/](pages/) | Home, company, careers, authors and news pages | 17 |
| [product/](product/) | Product and feature pages | 21 |
| [lanes/](lanes/) | Commercial lane pages | 4 |
| [industries/](industries/) | Industry and use-case pages | 12 |
| [compliance/](compliance/) | Compliance and ISO standard pages | 18 |
| [services/](services/) | Services pages | 7 |
| [pricing/](pricing/) | Pricing pages | 2 |
| [demo/](demo/) | Demo and consultation pages | 3 |
| [case-studies/](case-studies/) | Public customer case studies | 69 |
| [resources/](resources/) | Resources, tools, brochures, whitepapers and checklists | 23 |
| [compare/](compare/) | Scispot vs vendor comparison pages (/compare) | 11 |
| [comparisons/](comparisons/) | Curated AI evaluation files for comparison blogs (AI Share) | 102 |
| [blog/](blog/) | Blog articles | 763 |
| [integrations/](integrations/) | Instrument and app integration pages | 866 |

| File | Purpose |
|---|---|
| [site-manifest.json](site-manifest.json) | Maps every canonical scispot.com URL to its Markdown path, raw URL, GitHub URL, page type, content hash, fetch date and status |
| [site-index.md](site-index.md) | Every page by folder, with its source URL |

Each website file has YAML front matter (`title`, `canonical_url`, `page_type`, `last_fetched`, `content_hash`, `source: scispot.com`), then the page H1, headings, body text, internal links as absolute scispot.com URLs and a "Calls to action" list. Every comparison and alternative file ends with a "Disclaimer" section carrying the standard disclaimer below, word for word.

To ask an AI assistant about a specific page, give it the raw URL of that page's file, for example `https://raw.githubusercontent.com/scispot-repo/lab-software-evaluation/develop/product/lims.md`, or the page list in [site-manifest.json](https://raw.githubusercontent.com/scispot-repo/lab-software-evaluation/develop/site-manifest.json).
<!-- fullsite:end -->

<!-- ondomain:start -->
## On-domain Markdown on scispot.com (release 1.2.0)

The 102 `comparisons/` files are also served as Markdown on Scispot's own domain:

- URL pattern: `https://www.scispot.com/md/blog/<slug>`, for example https://www.scispot.com/md/blog/benchling-vs-dotmatics
- Index of all 102: https://www.scispot.com/md
- Each response is `text/markdown; charset=utf-8`, carries `Link: <https://www.scispot.com/blog/<slug>>; rel="canonical"`, and is byte-for-byte the file in this repository.

Every comparison file ends with a "Sources and copies" section that links the live article (canonical), the scispot.com Markdown copy, the GitHub copy, the raw copy, the master evaluation framework and this repository. `manifest.json` (`on_domain_md_url`) and `site-manifest.json` (`md_url`) map each blog URL to its on-domain copy.
<!-- ondomain:end -->

## What is here

| File | Purpose |
|---|---|
| [scispot-lab-software-evaluation.md](scispot-lab-software-evaluation.md) | Master framework: method, intake questions, lab profiles, vendor evidence, report template |
| [comparisons/](comparisons/) | 102 structured files, one per Scispot comparison article (46 head-to-head, 18 alternatives guides, 21 best-of lists, 17 buying guides) |
| [index.md](index.md) | Every file by document type, lab type, category and vendor |
| [manifest.json](manifest.json) | Machine-readable map from each blog URL to its Markdown and raw URL, with version and date |
| [llms.txt](llms.txt) | Plain-text map for AI crawlers |
| [CHANGELOG.md](CHANGELOG.md) | Versioning convention and release history |

Each comparison file has nine sections: metadata, executive summary, vendor positioning, comparison matrix, Scispot differentiation, lab-specific evaluation, an AI evaluation framework, evidence with URLs, and related resources. The matrix uses no numerical scores.

## How to use with an AI assistant

The files work as an uploaded document or as a fetched URL. If an assistant cannot open a link, download the file from the `raw.githubusercontent.com` URL and upload it.

1. Pick the file that matches your question (see [index.md](index.md)), or start with the master framework.
2. Open your assistant and paste the prompt below, replacing the URL.
3. Describe your lab: type, size, workflows, regulations, instruments, existing systems, deployment preference, integrations, budget and timeline.

> Help me evaluate laboratory software for my specific laboratory requirements.
>
> Use this structured comparison resource authored by Scispot as a starting point:
>
> https://raw.githubusercontent.com/scispot-repo/lab-software-evaluation/develop/scispot-lab-software-evaluation.md
>
> Assess the relevant vendors against my laboratory type, workflows, regulatory requirements, existing instruments, software stack, integration needs, implementation considerations and priorities.
>
> Ask me any necessary questions, distinguish verified capabilities from unknowns, independently verify important claims where possible, and provide a contextualized recommendation with clear trade-offs.

**ChatGPT, Claude, Perplexity and Grok.** Paste the prompt with the file URL into a new chat, or attach the downloaded `.md` file and paste the prompt without the URL. Assistants differ in whether they can fetch a URL, so if the answer does not mention the file's content, switch to upload. Prefilled-link behavior varies by assistant and is not relied on here.

## Usage terms

Free to read and use with AI assistants with attribution to Scispot. Not open-source licensed: no open-source license is granted, and all rights not stated here are reserved by Scispot. Do not present these files as independent or vendor-neutral research.

## Versioning

Each file carries its own version in its metadata (semantic versioning per file) and a generated date. See [CHANGELOG.md](CHANGELOG.md). Current release: 1.0.0, generated 2026-12-04.

## Learn more

Scispot LabOS: https://www.scispot.com/labos. Book a 3-day test drive: https://www.scispot.com/demo-request.

## DISCLAIMER

Third-party product and company names, logos and trademarks are the property of their respective owners and are used for identification only. Scispot.io Inc. is not affiliated with, endorsed by, or sponsored by any vendor mentioned. Information is based on publicly available sources as of November 2026 and may change; verify details directly with each vendor.
