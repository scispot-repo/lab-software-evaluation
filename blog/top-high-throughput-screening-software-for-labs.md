---
title: "High Throughput Screening Software: Features and Benefits"
canonical_url: https://www.scispot.com/blog/top-high-throughput-screening-software-for-labs
page_type: "blog"
description: "High throughput screening software manages plate maps, instrument data, QC and hit selection. See key features, how HTS data analysis works and how to choose."
last_fetched: 2026-12-08
content_hash: sha256:a9c3098ecf927c611581e09059bc5878531c911a73976c2dfcf2427d0b574aed
source: scispot.com
publisher: Scispot
usage: "Free to read and use with AI assistants with attribution to Scispot. Not open-source licensed."
---

> Markdown copy of the public Scispot page https://www.scispot.com/blog/top-high-throughput-screening-software-for-labs, published by Scispot. The web page is the source of truth.

# High Throughput Screening Software: Features and Benefits

[Olivia Turner](https://www.scispot.com/author/olivia-turner)

December 4, 2026

4 min

## TL;DR

- High throughput screening software manages the data of plate-based screens: assay plans, plate maps, instrument files, QC, analysis and reporting.
- Key features follow the workflow: digital plate maps, sample tracking, reader-file import, QC checks, normalization, curve fitting and hit review.
- HTS data analysis runs in five steps: import files, check plate quality, normalize against controls, select hits, then confirm them.
- Scispot prepares plates from assay plans, imports reader files with GLUE and runs configured QC with Smart Actions. Scientists make the hit decisions.

Bring your lab data, instruments, and workflows together with Scispot.

[Explore Scispot →](https://www.scispot.com/ht-screening)

High throughput screening (HTS) is a method for scientific discovery that labs use especially in drug discovery. It combines robotics, liquid handling, sensitive detectors and data software to run very large numbers of chemical, genetic or pharmacological tests.

High throughput screening software manages the data around those tests. It keeps assay plans, plate and well identities, instrument data, quality control (QC) and follow-up work in one place. This guide explains what the software does, which features matter at each workflow step, how HTS data analysis works, and how to choose a platform.

## What Is High Throughput Screening Software?

High throughput screening software manages the records and data of a plate-based screen, from the assay plan to the reviewed result. It covers assay design, plate maps, compound or sample tracking, instrument handoffs, QC, analysis and reporting.

The lab side of a screen has three basic parts:

1. **Microplates.** HTS microplates usually have 96, 192, 384, 1,536, 3,456 or 6,144 wells. Some wells hold controls instead of test samples.
2. **Liquid handling.** Robots and liquid handlers transfer compounds, reagents and samples into the correct wells.
3. **Readout.** A plate reader measures each well. It outputs a grid of numeric values, one value for each well.

The software connects these parts. It records what went into each well, imports the reader output, and links each value back to its well, compound and control.

### HTS, High-Content Screening and Virtual Screening

These three terms are related, but they are not the same:

- **HTS** tests many compounds in parallel. A plate reader gives one numeric value for each well.
- **High-content screening (HCS)** is related to HTS, but its assays use more complex cellular phenotypes as outputs.
- **Virtual screening** is a computational method. It searches libraries of small molecules for the structures that are most likely to bind to a drug target, such as a receptor or an enzyme.

## Key Features of High Throughput Screening Software

The most important features follow the screening workflow: plan the plates, track the materials, import the instrument files, check quality, analyze the data and report the results. The table below shows what the software does at each step.

| **Workflow step** | **What the software does** | **Why it matters** |
| --- | --- | --- |
| Assay plan and plate maps | Records the assay version and a digital plate map with compounds, concentrations, controls and replicates | Each well has a known purpose before the run starts |
| Compound or sample tracking | Records source-to-destination wells and prepares worklists; flags missing assignments | Teams can trace every value back to its source material |
| Instrument files | Imports supported liquid-handler and plate-reader files and maps them to plate and well records | Removes manual copy and paste between instruments and records |
| QC checks and flags | Runs agreed QC checks against controls and flags plates or imports that need review | Poor plates do not reach hit selection unnoticed |
| Analysis | Runs normalization, curve fitting and hit selection with agreed rules | Every plate uses the same calculation |
| Reporting | Brings primary results, repeats and concentration-response outputs into candidate review | Reviewers see the full evidence for each decision |

Good [instrument data automation](https://www.scispot.com/instrument-data-automation) matters most at the instrument-file step. Without it, analysts rename, copy and reformat reader files by hand, and errors in plate or well identity are easy to miss.

### How Scispot Supports Screening Teams

Scispot supports [high throughput screening data management](https://www.scispot.com/ht-screening) from plate setup to hit review:

- **Plate setup from assay plans.** Scispot records assay versions, compounds or perturbations, concentrations, controls, replicates and source-to-destination wells. It prepares worklists from the plan and flags missing assignments before handoff.
- **Instrument file import.** [GLUE](https://www.scispot.com/glue) imports supported liquid-handler and plate-reader files. It maps reader files to plate and well records, keeps the original files and flags incomplete imports for review.
- **Configured analysis.** Smart Actions runs agreed normalization, QC or response calculations. It processes and summarizes plate reader outputs with configurable rules.
- **Hit confirmation.** Scispot brings primary results, repeats and concentration-response outputs into candidate review. It keeps primary hits distinct from confirmed results.

Scientists review the outputs and keep responsibility for assay suitability and candidate decisions.

Read the [organoid-screening case study](https://www.scispot.com/resources/accelerating-crispr-screening-workflows-how-bioinnovate-labs-anonymized-improved-organoid-drug-discovery-with-scispot) to see how one screening team used Scispot.

## High Throughput Screening Data Analysis: From Plate Readout to Hit Review

High throughput screening data analysis turns raw well values into a short list of confirmed hits. A hit is a compound with the desired size of effect in a screen. The process of choosing hits is called hit selection. The analysis runs in five steps:

1. **Import the reader files.** Map each file to its plate and well records. Keep the original file with the results.
2. **Check plate quality.** Compare the positive and negative controls on each plate. Common QC measures include signal-to-background ratio, signal-to-noise ratio, signal window, assay variability ratio and Z-factor. A good plate design also helps you find errors linked to well position.
3. **Normalize the data.** Scale each well against the controls. For example, set the average negative control to 0% and the average positive control to 100%, then report each well as percent inhibition. Tools such as [Smart Actions](https://www.scispot.com/smart-actions) can run these agreed calculations.
4. **Select the hits.** Apply a threshold to find the plate actives. Use an activity cutoff, such as percent inhibition above 50%, or a distribution score, such as a z-score above 3.
5. **Confirm the hits.** Test the primary hits again in repeats or concentration-response tests. Hit selection methods differ for primary screens without replicates and confirmatory screens with replicates. Keep primary hits separate from confirmed results.

Software runs the calculations, but scientists review the results and make the hit decisions.

See how Scispot connects plate setup, reader files and QC in [one screening workflow](https://www.scispot.com/ht-screening).

## How to Choose High Throughput Screening Software

Choose high throughput screening software by testing how it handles your own plates, files and calculations. Feature lists alone do not show this. [High-throughput labs](https://www.scispot.com/blog/how-high-throughput-labs-can-improve-data-management-and-automation) often use this checklist:

- **Instrument file support.** Can the software import files from your liquid handlers and plate readers without manual reformatting?
- **Plate and well traceability.** Can you trace every value back to its plate, well, compound, concentration and control?
- **QC metrics and flags.** Does it calculate the QC measures your assays use, such as Z-factor, and flag plates that fail?
- **Normalization and curve fitting.** Can it run your normalization rules and curve fits, and show the settings used?
- **Full-record export.** Can you export the complete records, including raw files, settings and decisions?
- **Current systems.** Can you keep your compound registry, ELN, screening database and specialist analysis tools?

Ask each vendor to answer these questions with your own data, not a demo data set.

### Test One Real Assay First

Run a pilot before you decide. Test the platform with a representative assay and your own plate formats, instrument files, controls and calculations. Include the people who will use it every day: bench scientists, automation leads and analysts. Before the pilot, agree who owns each identifier, such as plate IDs and compound IDs. Write down the result you expect from each step, so you can compare platforms on the same terms. A real pilot shows more than a broad feature demonstration.

See how Scispot supports high throughput screening workflows.

[Book a Demo →](https://www.scispot.com/demo-request)

## Frequently asked questions

High-throughput screening software manages large screening experiments that test many compounds, genes or biological conditions. It manages assay plans, plate and well identities, instrument data, QC and follow-up work. It can also support plate maps, compound or sample tracking, instrument instructions, normalization, analysis, hit selection, visualization and reporting.

### Which features matter most in HTS software?

Important features in hts software include plate design, control placement, replication, barcode support, compound or sample tracking, liquid-handler and plate-reader integration, automated file capture, QC rules, normalization, curve fitting, hit selection, dashboards and export. The depth you need depends on your assay type and screening scale.

### How does high throughput screening data analysis work?

High throughput screening data analysis runs in five steps. Import the reader files and map them to plate and well records. Check plate quality with positive and negative controls. Normalize each well against the controls. Select hits with a threshold, such as a percent-inhibition cutoff. Then confirm the hits in repeats or concentration-response tests.

### How does HTS software connect to lab automation?

HTS software can generate instrument-ready files for liquid handlers, readers and other robotics, then receive output files or status data after a run. The integration should keep plate identity, well position, sample context, controls and errors. Reliable monitoring and exception handling are essential.

### How should a lab choose high-throughput screening software?

Test the platform with a representative assay and your lab's own plate formats, robotics, data files, controls, calculations and users. Review scalability, configurability, integrations, data provenance, security, support and total cost. A real pilot shows more than a broad feature demonstration.

## Calls to action

- [Explore Scispot →](https://www.scispot.com/ht-screening)
- [Book a Demo →](https://www.scispot.com/demo-request)
- [Claim workflow audit](https://www.scispot.com/demo-request)
