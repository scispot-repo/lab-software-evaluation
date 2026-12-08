---
title: "Pathology LIMS Guide: Histology and Specimen Tracking (2027)"
canonical_url: https://www.scispot.com/blog/pathology-lims-technology-latest-trends-and-innovations
page_type: "comparison or alternative"
description: "Pathology LIMS guide for histology labs: how a pathology LIMS tracks specimens, blocks and slides, links to digital pathology, and the trends to plan for 2027."
last_fetched: 2026-12-08
content_hash: sha256:2bb169ee49fb3a44e76d0cdcb92c613274532d3a7d37cec1e19862f4fe811176
source: scispot.com
publisher: Scispot
usage: "Free to read and use with AI assistants with attribution to Scispot. Not open-source licensed."
---

> Markdown copy of the public Scispot page https://www.scispot.com/blog/pathology-lims-technology-latest-trends-and-innovations, published by Scispot. The web page is the source of truth.

# Pathology LIMS Guide: Histology and Specimen Tracking (2027)

[Olivia Turner](https://www.scispot.com/author/olivia-turner)

December 4, 2026

4 min

## TL;DR

- A pathology LIMS tracks specimens, blocks, slides, processing, locations and review status, from receipt and accessioning to sign-out and storage.
- A histology LIMS links each case to its parts, blocks and slides, so any slide traces back to its case.
- Digital pathology software can work with a LIMS when both share case and slide IDs and image references through supported files and interfaces.
- Scispot works alongside your LIS and image system to connect case intake, slide preparation and review.

See how Scispot supports pathology and histology workflows.

[Explore Scispot's pathology software →](https://www.scispot.com/pathology)

A pathology LIMS is the software that tracks each specimen through the pathology lab, from receipt and accessioning to sign-out and storage. In 2027, pathology LIMS software also links the lab to digital pathology, the LIS and the EMR.

This guide is for lab directors, histology managers and lab IT staff who review or replace a pathology LIMS. Many clinical labs call the same system an anatomic pathology LIS. A LIS usually focuses on orders and results, while a pathology LIMS follows the specimen through the lab's own steps.

## What Is a Pathology LIMS?

A pathology LIMS "tracks specimens, blocks, slides, processing, locations, and review status." It records each step of the specimen lifecycle:

1. Receipt and accessioning
2. Grossing
3. Processing
4. Embedding
5. Sectioning
6. Staining
7. Scanning
8. Pathologist review
9. Sign-out
10. Storage

Each step adds data to the case record. The LIMS shows who did the work, when it happened and where the material is now.

A LIMS for pathology differs from a general research LIMS in 3 ways:

- **Case, block and slide hierarchy.** One case can have several parts. Each part can have several blocks, and each block can have several slides. The system must keep every child record linked to its parent.
- **Histology station steps.** Work moves through fixed stations: grossing, processing, embedding, sectioning and staining. The LIMS must record each station step and the person who did it.
- **Pathologist review and sign-out.** The workflow ends with a pathologist's review and a signed report. The LIMS must show review status and keep the case open until sign-out.

A general research LIMS often tracks samples, tests and results with a flatter structure. A pathology lab needs the case hierarchy and the station steps as standard parts of the record.

## How a Histology LIMS Tracks Specimens, Blocks and Slides

The LIMS follows the material, not only the result. Each block and slide inherits its parent IDs, so the lab can trace any slide back to its case and specimen.

This table shows what the LIMS records at each station.

| **Station** | **What the LIMS records** |
| --- | --- |
| Accession | Case ID, patient and order details, specimen parts, receipt time and the person who received the specimen |
| Gross and cassette | Gross description, number of cassettes, cassette IDs and the link from each cassette to its part |
| Processing and embedding | Processor run, start and end times, embedding step and the block ID for each cassette |
| Section and stain | Slide IDs, stain type, sectioning and staining operators, and the link from each slide to its block |
| Scan | Scan status for each slide and the image reference that links the image to the slide record |
| Review and sign-out | Assigned pathologist, review status, requests for more work and the sign-out time |

**Recuts and additional stains.** A pathologist often asks for more work after the first review. In the LIMS, recuts and additional stains are linked requests tied to the source block. Scispot follows this model: "Model parent-child records for cases, specimens, blocks, and slides. Recuts and additional stains become linked requests and derivatives."

**Chain of custody.** Every handoff between stations is a custody event. The lab must know who held each block and slide, and when. Clear procedures for [sample accessioning and chain of custody](https://www.scispot.com/blog/sample-accessioning-chain-of-custody-sop) start at receipt. The LIMS then records each later step.

**Locations and handoffs.** Blocks and slides move between benches, storage and reviewers. With Scispot [sample traceability](https://www.scispot.com/sample-traceability), "Aliquots, blocks, slides, and plates inherit parent IDs. Status and location changes are logged, and handoffs notify the next team automatically."

Good tracking lets the lab answer 3 questions about any slide at any time: where it is, where it came from and what happens next.

## Digital Pathology LIMS: How a LIMS Connects to Imaging, LIS and EMR

A digital pathology LIMS setup links the case record to the slide images. The LIMS does not replace the image system. It keeps the IDs that connect each image to the correct case, block and slide.

**Which digital pathology software integrates with a LIMS?** A digital pathology system can work with a LIMS when both share case and slide IDs and image references through supported files and interfaces. The connection usually covers:

- Case and slide IDs that both systems use
- Image references that point from the slide record to the image
- Viewer links that open the image from the case
- Supported files and interfaces for the data exchange

There is no single answer for every lab. Ask each vendor which scanners and viewers it supports, and which interfaces it uses.

**The LIS and EMR link.** Orders and results move between systems. An order can start in the EMR, pass to the LIS and reach the lab. The final report goes back the same way. The LIMS follows the specimen inside the lab and returns status to those systems.

**Where Scispot fits.** Scispot works as a connecting layer for [pathology and histology workflows](https://www.scispot.com/pathology). It can "Connect case intake, slide preparation, and review alongside your LIS and image system." Scispot "exchanges case IDs, statuses, and image references through supported files and interfaces." "Existing diagnostic viewers and reporting tools can remain in use."

Before you connect systems, define which system owns each record. Agree on the IDs, the status values and the handoff rules.

## Pathology LIMS Trends for 2027

### Digital Pathology and AI Support

More labs scan glass slides into whole-slide images for review. AI tools for image analysis depend on clean links between each image and its case, block and slide. Pathologists still make the diagnostic interpretation.

### Cloud and Remote Access

Cloud deployment lets pathologists and lab staff see case status from other sites. Before you choose a cloud system, ask where the data is hosted and how the vendor controls access.

### Interoperability With LIS and EMR

Labs want fewer manual re-entries between systems. Each interface must state which data moves, in which direction and which system is the source of truth.

### Security, Audit Trails and Data Integrity

For electronic records under FDA rules, [21 CFR 11.10(e)](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11/subpart-B/section-11.10) requires closed systems to use "secure, computer-generated, time-stamped audit trails to independently record the date and time of operator entries and actions that create, modify, or delete electronic records." Software alone does not make a lab compliant. The laboratory validates its own system. For more detail, read about [secure, time-stamped audit trails](https://www.scispot.com/blog/is-your-lims-really-21-cfr-part-11-compliant-or-just-part-11-ready).

"Scispot provides configurable access, audit trails, electronic signatures, reviews, and source-linked records." "Your laboratory determines clinical, privacy, and quality requirements and retains responsibility for intended use, procedures, validation, diagnostic interpretation, and final sign-off."

**How to Choose a LIMS for Pathology**

Use these 6 questions to compare systems on your shortlist:

1. **Histology workflow fit:** Does the system follow your steps from accessioning to sign-out?
2. **Block and slide tracking:** Does it keep each block and slide linked to its case, and link recuts to the source block?
3. **Digital pathology and LIS interfaces:** Which scanners, viewers, LIS and EMR interfaces does it support?
4. **Security and audit trails:** Does it record who created, changed or deleted each record, and when?
5. **Deployment:** Is it cloud or on-premises, and what does each option need from your IT team?
6. **Implementation and support:** Who configures the workflow, migrates data and trains staff?

Test each system on 1 real case from receipt to sign-out. Include a recut and an additional stain. This test shows more than a feature list or a demo script.

## Pathology LIMS FAQs

### What Is a Pathology LIMS?

A pathology LIMS is the software that tracks specimens through the pathology lab. It records specimens, blocks, slides, processing, locations and review status. The specimen lifecycle runs from receipt and accessioning through grossing, processing, embedding, sectioning, staining and scanning. It ends with pathologist review, sign-out and storage. Each step adds data to the case record.

### What Is the Difference Between a LIMS and a LIS for Pathology?

A LIS usually handles orders and results and exchanges them with other clinical systems. A pathology LIMS focuses on the specimen's path inside the lab and the histology steps, such as grossing, embedding, sectioning and staining. Many labs call the same system an anatomic pathology LIS. Some labs use both, with clear roles for each system.

### Which Digital Pathology Software Integrates With a LIMS?

A digital pathology system can work with a LIMS when both share case and slide IDs and image references through supported files and interfaces. Ask each vendor which scanners and viewers it supports. Scispot exchanges case IDs, statuses and image references through supported files and interfaces, and existing diagnostic viewers and reporting tools can remain in use.

### What Should a Histology LIMS Track?

A histology LIMS should track cases, parts, blocks, cassettes, slides and stains. It should also track recuts, locations, handoffs and review status. Each child record must stay linked to its parent, so the lab can trace any slide back to its block, part and case. Recuts and additional stains should be linked requests tied to the source block.

### What Is the Best LIMS for Pathology?

The right system depends on your lab's workflow, interfaces and compliance needs. No single system fits every lab. Use the 6-question checklist in this guide to compare systems on histology fit, block and slide tracking, interfaces, audit trails, deployment and support. Then test each system on 1 real case from receipt to sign-out.

Map your pathology workflow with Scispot.

[Book a Demo →](https://www.scispot.com/demo-request)

## Calls to action

- [Explore Scispot's pathology software →](https://www.scispot.com/pathology)
- [Book a Demo →](https://www.scispot.com/demo-request)
- [Claim workflow audit](https://www.scispot.com/demo-request)

<!-- disclaimer:start (source: standard Scispot disclaimer (Cody Slack DM 2026-12-08, identical to README)) -->
## Disclaimer

Third-party product and company names, logos and trademarks are the property of their respective owners and are used for identification only. Scispot.io Inc. is not affiliated with, endorsed by, or sponsored by any vendor mentioned. Information is based on publicly available sources as of November 2026 and may change; verify details directly with each vendor.
<!-- disclaimer:end -->
