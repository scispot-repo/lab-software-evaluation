---
title: "The Scispot® API, in plain English for dry‑lab and comp teams"
canonical_url: https://www.scispot.com/blog/the-scispot-api-in-plain-english-for-dry-lab-and-comp-teams
page_type: "blog"
last_fetched: 2026-12-08
content_hash: sha256:e6b0b62c0e3999b5119ba3dcd4e5fec8808fb6bad4a56be307a5bcb21cbc642c
source: scispot.com
publisher: Scispot
usage: "Free to read and use with AI assistants with attribution to Scispot. Not open-source licensed."
---

> Markdown copy of the public Scispot page https://www.scispot.com/blog/the-scispot-api-in-plain-english-for-dry-lab-and-comp-teams, published by Scispot. The web page is the source of truth.

Data Management

# The Scispot® API, in plain English for dry‑lab and comp teams

[Olivia Turner](https://www.scispot.com/author/olivia-turner)

November 12, 2026

4 min

If you live in biotech IT or diagnostics engineering, you know the pain. Every new instrument, every new app, every new guideline adds another fragile bridge to maintain. Scispot’s API starts from the opposite direction. It treats the API as the product and lets the GUI ride on top. That switch sounds small. In day‑to‑day lab work, it changes how you integrate, how you automate, how you manage change, and how quickly you prove compliance.

The idea is simple. Give every customer a walled‑off environment. Expose every action through stable endpoints. Connect to the rest of the world with open standards. Scispot’s trust page spells this out: tenant isolation means your lab’s data sits in a dedicated schema and is “completely isolated” from other customers. That is what gives IT the freedom to move fast without risking the neighbors.

Security sits inside the workflow, not bolted on later. You create scoped API keys in account settings, wire them into pipelines, and let role‑based access control do the rest. Keys and roles are tenant‑scoped, so you can stage, rotate, and revoke without breaking everything else. The boring parts make the interesting parts safe. And the public docs are there when you need them.

Where the API earns its keep is integration. Scispot speaks the dialects labs actually use. On the clinical edge, you can exchange with EMRs using HL7 v2 or FHIR resources like Observation, so results move without brittle spreadsheets or file drops. On the instrument/LIS side, you can bridge via ASTM‑lineage protocols such as LIS01/LIS02 and the low‑level E1381 spec, the same pipes many analyzers still use. That is what helps legacy boxes act like modern services.

Scale matters too. Scispot GLUE, the integration layer, now ships with hundreds of pre‑built instrument connectors and the plumbing to normalize files as they land. If you need the “long tail” of business tools like chat, tickets, sheets, calendars, the official Zapier connector reaches thousands of SaaS apps. Zapier’s own listing pegs it at more than eight thousand, which means a huge amount of routine glue work can be done without writing new code.

GLUE also does the unglamorous work that keeps analytics honest. It parses raw files, attaches context, and emits clean, lineage‑aware tables the moment data arrives. Think of GLUE as a protocol interpreter and data librarian. It supports REST and SFTP, listens to webhooks, and speaks HL7 and ASTM. The payoff is event‑driven pipelines instead of nightly batch jobs and copy‑paste.

If you prefer notebooks to wizards, the API plays well with code. Scispot’s platform is built for Jupyter and R users who want to pull data, run QC, fit models, and push results back without leaving the workspace. You do not need to stand up a parallel data stack to do it. It is there for comp bio teams on day one.

Compliance is part of the platform, not a footnote. Scispot achieved SOC 2 attestation in 2022. The company also calls out HIPAA alignment, 21 CFR Part 11 e‑signatures, immutable audit trails, and GxP‑friendly controls across the stack. If your world includes HIPAA, CAP, CLIA, or ISO audits, these are the checkboxes that prevent fire drills later.

API‑first, no‑code, and highly extensible is not a slogan here. Every core action you can take in the GUI is possible through the API. That means your computational team and wet‑lab scientists can automate, integrate, and customize without waiting on a big services project. The documentation makes getting started straightforward, and the platform supports push, pull, and webhooks for real‑time automation. In practice, you get both the speed of low‑code and the control of code.

Integration depth is where Scispot stands out. GLUE supports plug‑and‑play connectivity to more than two hundred instruments today and continues to expand, while the broader ecosystem links into over seven thousand business applications through modern APIs and Zapier. You get rapid, out‑of‑the‑box connectivity instead of months of custom middleware.

Data modeling is flexible by design. You can define entities like Samples, Plates, Batches, Runs, and Results; link them one‑to‑one, one‑to‑many, and many‑to‑many; bulk import and export; and evolve schemas safely. The outcome is a living model that mirrors how your lab actually works rather than forcing your lab to mirror a rigid system. (If you are already thinking “graph,” you are in the right mental frame.)

The automation story flows from that model. Webhooks fire when orders land, when instruments finish, and when results are verified. Jobs pick up payloads and push them through QC. Notebooks render dashboards and write back flags in near‑real time. You can stream results to an EMR as a FHIR Observation and open a ticket only if delivery bounces. The system reacts to events instead of relying on scheduled polls.

Lock‑in is the quiet tax in [lab software](https://www.scispot.com/blog/essential-lab-software-for-every-lab). Scispot addresses this directly. The trust and security pages make clear that data can be exported on request and that tenant isolation is the default. Interfaces are standard where possible, so your integrations are contracts, not one‑off scripts. That is what makes migration realistic if strategy changes later.

You do not have to take our word for it. Here is how customers describe it in their own words.

> “Scispot provides real‑time visibility for scientists across various teams.”, **Priya Subramanian, Head of IT, Arrakis Therapeutics**.

> “Scispot consolidates our company‑wide operations and enhances the quality and efficiency of our science.”, **John Butler, CEO**.

> “Now, I ask the system and instantly know the exact location.”, **Juan Luis Aráoz Martínez, Laboratory Operations Supervisor**.

> “We have had a great experience with Scispot… it’s well worth the investment.”, **3DBioFibR (Customer Spotlight)**.

A quick picture helps. An order lands in your portal. A webhook fires. The API creates Samples, assigns barcodes, and attaches shipping metadata. Your analyzer finishes. GLUE parses the file, maps it to Runs and Results, and flags outliers. After review and Part 11 signatures, a FHIR Observation flows to the EMR. If delivery fails, a ticket opens in your service tool. You did not poll. You did not export a CSV. The flow stayed in the system.

There is more under the hood for teams that need to scale. The investor and product pages highlight that Scispot has integrated 250+ instruments and robots across live deployments. That scale shows up in real projects, not just proofs of concept. It is what makes a platform feel like infrastructure instead of an app.

Getting started follows a simple pattern. Provision your tenant and keys. Register webhooks for events you care about. Enable the GLUE adapters you need, REST, SFTP, ASTM, HL7/FHIR, so data can move as soon as it is produced. If you want to harden your process, set up a staging tenant and seed synthetic datasets to test ETL and analyses safely, then promote when checks pass. Your lab gets the benefits of CI‑style discipline without the overhead of a custom build.

If you prefer an analogy, think of Scispot as a lab nervous system. Instruments fire signals. GLUE translates them. The API routes them with permissions and lineage intact. Your analytics respond in near real time. The clinical edge speaks HL7/FHIR. Operations ripple through Zapier. The value is not a single killer feature. It is the way the parts coordinate so your people spend time on science rather than shepherding files.

In short, an API‑first stack turns your lab into an event‑driven system. Tenant isolation and SOC 2/Part 11 features keep it defensible. HL7/FHIR and ASTM/LIS keep it compatible. GLUE makes data AI‑ready the moment it lands. Synthetic datasets and scoped keys let you automate safely. That combination is why Scispot tends to line up with what biotech and diagnostics IT leaders are trying to build anyway.

## Calls to action

- [Claim workflow audit](https://www.scispot.com/demo-request)
