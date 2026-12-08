# Scispot lab software evaluation files

Public, ungated Markdown files that help an AI assistant evaluate laboratory software (LIMS, ELN, SDMS, LIS, QMS, lab automation and connected lab data) for a specific laboratory.

**Authorship and disclosure.** These files are written and published by Scispot, a laboratory software vendor. Scispot is one of the vendors in this category. Every file says so, separates what vendors state publicly from marketing claims and Scispot commentary, and writes "Not publicly documented" instead of guessing. Content is released after Scispot team review. The Scispot website remains the content source of truth; this repository is a distribution copy.

## Scope

These files cover true comparisons: head-to-head comparisons, alternatives guides, best-of lists and buying guides. Single-vendor reviews and pricing guides are not included.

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
