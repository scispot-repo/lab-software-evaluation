---
title: "Chain of Custody Form Generator for Lab Samples | Scispot"
canonical_url: https://www.scispot.com/sample-accessioning-chain-of-custody
page_type: "product or feature"
description: "Free sample accessioning and chain-of-custody form generator. Assign accession IDs, log receipt status, print a barcoded CoC packet and export a LIMS CSV."
last_fetched: 2026-12-08
content_hash: sha256:0137540fbd0caed5140fa423ecf16d8dd22d2b8247190e4a835d1c5d55af44db
source: scispot.com
publisher: Scispot
usage: "Free to read and use with AI assistants with attribution to Scispot. Not open-source licensed."
---

> Markdown copy of the public Scispot page https://www.scispot.com/sample-accessioning-chain-of-custody, published by Scispot. The web page is the source of truth.

# Sample accessioning & chain of custody

Log a shipment, give every tube an accession ID, and export a barcoded chain-of-custody PDF with a LIMS-ready CSV.

The packet builder needs JavaScript. The guide below lists everything a chain-of-custody and receipt record should capture.

Read the guide

03

## Export

Download CoC PDF & CSV

[Print tube labels →](https://www.scispot.com/lab-label-maker)Save setup

Free. One work email unlocks the PDF and CSV.

Live preview

LetterA4

Chain of custody & receipt record

## Sample receipt · STUDY-104

3 samples · 1 accepted · 1 flagged · 1 rejected

SHP-261202-1405

Shipment ID

Sender / sponsor

Example sponsor

Receiving lab

Not entered

Received

2026-12-02 14:05

Condition

Dry ice, −80 °C

Study / project

STUDY-104

Courier · tracking

Not entered

Temp. on receipt

Not recorded

Containers

1

Accession ID

Sample ID

Matrix

Tube

Status

No samples yet.

Custody transfer

Relinquished by

Received by

Date and time

Condition at transfer

Name and signature

Name and signature

YYYY-MM-DD HH:MM

Intact, temperature

Name and signature

Name and signature

YYYY-MM-DD HH:MM

Intact, temperature

A template for your lab’s receiving SOP, not a carrier declaration, dangerous-goods form or regulatory document. Made with the free Scispot Sample Accessioning & Chain-of-Custody Packet at scispot.com.

Samples and shipment details never leave this browser tab. The saved setup keeps only your ID format and receiving defaults, never sample IDs.

×

## Get your CoC PDF & CSV

Enter your work email once. The CSV downloads and the print dialog opens with your packet (choose “Save as PDF”). Both stay unlocked in this browser.

Use the email you use at work.

We receive your work email and the address and title of this page, nothing else. Samples and shipment details stay in your browser.

## How to accession a shipment

Accessioning is the moment a specimen enters your lab’s records. The chain of custody is the signed trail of who held it, when, and in what state. Both start at the receiving bench, so they are easiest to get right on one sheet.

01

### Check the box against the paperwork

Match the sender, study, courier and tracking number to what you expected, and count the shipping containers before you open the coolant.

02

### Record the condition on arrival

Note the shipping condition, the temperature you measured and the time it arrived. A blank temperature should read “not recorded”, which is itself worth knowing.

03

### Give every tube an accession ID

One unique, sequential ID per tube from a single rule: a prefix, the received date and a zero-padded number. Keep the sender’s ID beside it so either number finds the sample.

04

### Accept, flag or reject, then sign

Write a reason for every flagged or rejected tube. The person handing over the samples and the person receiving them both sign, with the date, time and condition.

## What is in the LIMS import CSV

One UTF-8 row per sample, with a header row. Map the columns once in your LIMS importer and reuse the mapping for every shipment.

accession_id · source_id · sample_type · container · volume · expected_temp · receipt_status · discrepancy_reason · study_project_id · sender_sponsor · receiving_lab · shipping_condition · receipt_temp · courier · tracking_number · shipment_id · received_at · row_no

When a one-off sheet is no longer enough, [Scispot sample traceability](https://www.scispot.com/sample-traceability) keeps accessioning, custody and storage on the live sample record, and the [Scispot LIMS](https://www.scispot.com/lims) imports the same CSV.

## Frequently asked questions

### What is sample accessioning?

Sample accessioning is receiving a specimen, checking it against its paperwork and acceptance criteria, giving it a unique accession ID and recording its condition, so it can be traced from arrival through testing and reporting.

### What is a chain-of-custody form for lab samples?

A chain-of-custody form records who held a sample, when it changed hands and its condition at each transfer, with a signature from both sides. This packet combines it with the receipt record for the same shipment.

### Should rejected samples get an accession ID?

The packet gives every tube an ID, including rejected ones, so the rejection is logged against a traceable record. If your SOP only accessions accepted samples, remove rejected rows before you export the CSV.

### Is my data uploaded anywhere?

No. The packet is built in your browser. Samples stay in this browser tab and are cleared when you close it. The saved setup stores only your ID rule and receiving defaults on this device. When you unlock the packet, Scispot receives your work email and the address and title of this page, never sample IDs or shipment details.

### Are the barcodes scannable?

Yes. Each accession ID and the shipment ID print as a Code 128 barcode. Print at 100% or “Actual size” so the bars keep their width, and test one with your scanner before you rely on it.

### Can I import the CSV into my LIMS?

The CSV is a plain UTF-8 file with one row per sample and a header row, which most LIMS and inventory importers accept. Map its columns to your fields once and reuse the mapping.

### How do I print tube labels for the accession IDs?

Use “Print tube labels” under Export. It opens the free Lab Label Maker with the same prefix, separator, digits, first number and count, ready to print Code 128 labels. The Label Maker stamps today’s date, so choose “No date” in the ID format, or accession on the day you print, if the IDs carry a date.

### Is this a compliant or validated system?

No. It is a template that helps you capture the right information. It is not a validated system and does not on its own meet HIPAA, CLIA, GLP or GxP requirements. Do not enter patient names; use specimen or source IDs.

Related

[Lab Label Maker](https://www.scispot.com/lab-label-maker)[ISO 17025 Readiness Score](https://www.scispot.com/iso-17025-readiness-score)[Sample accessioning guide](https://www.scispot.com/blog/the-importance-of-sample-accessioning-in-improving-lab-efficiency)[All free lab tools](https://www.scispot.com/tools)
