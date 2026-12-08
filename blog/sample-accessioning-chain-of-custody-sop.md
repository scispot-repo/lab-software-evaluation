---
title: "How to Accession Incoming Lab Samples: A Practical Receiving and Chain-of-Custody SOP"
canonical_url: https://www.scispot.com/blog/sample-accessioning-chain-of-custody-sop
page_type: "blog"
description: "A step-by-step sample accessioning SOP: check the shipment, assign accession IDs, log discrepancies, sign the chain of custody and import into your LIMS."
last_fetched: 2026-12-08
content_hash: sha256:3dda2ce908c334bf5f978d3a9f23616eab34cbeae70b4f39ad0de3896c68d755
source: scispot.com
publisher: Scispot
usage: "Free to read and use with AI assistants with attribution to Scispot. Not open-source licensed."
---

> Markdown copy of the public Scispot page https://www.scispot.com/blog/sample-accessioning-chain-of-custody-sop, published by Scispot. The web page is the source of truth.

LIMS

# How to Accession Incoming Lab Samples: A Practical Receiving and Chain-of-Custody SOP

[Olivia Turner](https://www.scispot.com/author/olivia-turner)

December 3, 2026

4 min

A box arrives at the receiving bench. Inside are tubes from a sponsor, a partner site or another team, with a manifest that may or may not match what is in the box. What your lab does in the next fifteen minutes decides whether every later result can be traced back to the right specimen.

## **TL;DR**

- **Sample accessioning** is receiving a specimen, checking it against its paperwork and your acceptance criteria, giving it a unique accession ID, and recording its condition.
- The **chain of custody** is the signed trail of who held the sample, when, and in what state. Both start at the receiving bench, so they are easiest to get right on one sheet.
- Follow six steps: check the box, record its condition, assign accession IDs, accept, flag or reject each sample, sign the custody transfer, then import, label and store.
- Pick one accession ID rule (prefix, optional date, zero-padded sequence) and use it for both records and labels.
- A free browser tool turns these steps into a barcoded packet and a LIMS import CSV.

Build a barcoded accessioning and chain-of-custody packet in your browser.

[Try the free packet →](https://www.scispot.com/sample-accessioning-chain-of-custody)

This guide walks through a receiving SOP you can adapt, the fields a chain-of-custody and receipt record should capture, and how to choose an accession ID rule that will not break later. If you want to try it as you read, the free [Sample Accessioning & Chain-of-Custody Packet](https://www.scispot.com/sample-accessioning-chain-of-custody) builds the record in your browser as you go.

## **A receiving SOP in six steps**

### **Step 1: Check the box against the paperwork**

Before you open the coolant, match the outside of the shipment to what you expected:

- Sender or sponsor, and the study or project it belongs to
- Courier and tracking or air waybill number
- Number of shipping containers

Note anything missing or damaged now. A crushed corner or a missing second box is a discrepancy even if every tube inside turns out fine.

### **Step 2: Record the condition on arrival**

Write down the shipping condition (dry ice, frozen, refrigerated, ambient or LN2 dry shipper) and the temperature you actually measured on receipt, plus the date and time the shipment arrived, to the minute. “Received frozen” is weaker evidence than “dry ice present, −72 °C on receipt at 09:30”.

### **Step 3: Give every tube an accession ID**

Assign IDs in the order you unpack, and keep the source ID (the ID written on the tube by the sender) next to it. Never overwrite the source ID. Your accession ID is an addition, not a replacement.

A good accession ID rule has three parts:

1. **A short prefix** that says what it is, such as ACC or a project code.
2. **An optional date token**, usually the received date as YYMMDD or YYYYMMDD.
3. **A zero-padded sequence number** with enough digits for your busiest period. Three digits covers 999 samples per date token. Use four or five if you receive more.

For example, ACC-20261202-001. Pick one rule and keep it. Changing the format mid-study makes sorting and searching harder in every system that touches the IDs.

Should rejected samples get an ID? Usually yes. Giving a rejected tube an accession ID means the rejection is logged against a traceable record instead of disappearing. If your SOP only accessions accepted samples, remove rejected rows before you import.

### **Step 4: Accept, flag or reject each sample**

Use three statuses and define them in your SOP:

- **Accepted:** meets your acceptance criteria.
- **Flagged:** you will process it, with a noted discrepancy, such as a partly unreadable label confirmed against the manifest, or a volume below the expected amount.
- **Rejected:** you cannot use it, such as a cracked tube, a thawed sample that should have arrived frozen, or an ID you cannot match to the paperwork.

Write a one-sentence reason for every flagged or rejected sample. “Rejected” with no reason will start an email thread later. “Tube cracked and thawed on arrival” will not.

### **Step 5: Sign the custody transfer**

The person who hands over the samples and the person who receives them both sign, with the date, the time and the condition at transfer. Leave space for later hand-offs, such as receiving to the freezer, or a move to another site. A chain-of-custody record with one signature is a receipt, not a chain.

### **Step 6: Import, label and store**

Import the sample list into your LIMS or inventory so the accession IDs become the record of truth, print tube labels that carry the same IDs, and file the signed record with the shipment paperwork.

If your lab prints labels separately, make sure the label tool uses exactly the same ID rule. The free [Lab Label Maker](https://www.scispot.com/lab-label-maker) prints Code 128, QR or Data Matrix labels, and the accessioning packet can hand its prefix, separator, digits, first number and count straight to it.

## **What a chain-of-custody and receipt record should capture**

Adapt this list to your SOP, your sponsor agreement or your accreditation requirements.

| Field | What to record |
| --- | --- |
| Shipment ID | One reference for the whole delivery, such as the tracking number |
| Sender and receiving lab | Who sent the samples and which lab received them |
| Study or project | So the record files in the right place |
| Courier and tracking | Carrier or hand delivery, and the waybill or tracking number |
| Received date and time | When the shipment arrived, to the minute |
| Condition and temperature | Shipping condition, temperature on receipt and number of containers |
| Per sample | Accession ID, source ID, sample type or matrix, container, volume, expected temperature and receipt status |
| Discrepancies | For every flagged or rejected sample, the reason in one sentence |
| Custody transfers | Relinquished by, received by, date and time, condition at transfer and signatures |

## **Common receiving mistakes, and the fix**

- **The accession number restarts every day without a date token.** Two samples end up with ACC-001. Fix: include the received date in the ID, or keep one running sequence.
- **The source ID is overwritten.** You can no longer reconcile with the sender’s manifest. Fix: keep both IDs side by side, always.
- **Discrepancies live in someone’s notebook.** Fix: record the reason on the receipt record, next to the sample.
- **Labels and records use different ID formats.** Fix: generate both from one rule.
- **Patient names appear on the receiving sheet.** Fix: use specimen or source IDs only, and keep identifiable data in the system designed to hold it.

## **From a paper packet to a traceable record**

A printed packet with barcodes is a solid start for a small lab or a one-off study. As volume grows, the same steps belong in a system that keeps every accession, status change and custody event in one audit trail. That is what [sample traceability in Scispot](https://www.scispot.com/sample-traceability) and the [Scispot LIMS](https://www.scispot.com/lims) are built for. For more on why accessioning drives lab efficiency, see [the importance of sample accessioning](https://www.scispot.com/blog/the-importance-of-sample-accessioning-in-improving-lab-efficiency).

**Try it:** [build your accessioning and chain-of-custody packet](https://www.scispot.com/sample-accessioning-chain-of-custody). It is free and runs in your browser, so your samples stay with you. It gives every sample a scannable Code 128 accession ID, and unlocking the PDF and CSV asks for a work email.

Ready to move accessioning into a connected LIMS?

[Explore Scispot’s LIMS →](https://www.scispot.com/lims)

*This article describes a general receiving workflow. It is not legal or regulatory advice. Follow your own SOP and the requirements that apply to your lab.*

## FAQs

### What is sample accessioning?

Sample accessioning is receiving a specimen, checking it against its paperwork and your acceptance criteria, giving it a unique accession ID, and recording its condition. It creates the traceable record that every later result links back to.

### What should a chain-of-custody form for lab samples include?

It should record who held the sample, when it changed hands, and its condition at each transfer, with a signature from both sides. For a shipment, also record the sender, receiving lab, study or project, courier and tracking number, received date and time, shipping condition, temperature on receipt, and the status of each sample.

### What is a good accession number format?

A good accession ID has a short prefix, an optional received-date token, and a zero-padded sequence number, for example ACC-20261202-001. Choose one rule, make the sequence long enough for your busiest day, and keep it unchanged for the whole study.

### Should rejected samples get an accession ID?

Usually yes. An ID for a rejected tube means the rejection is logged against a traceable record instead of disappearing. If your SOP only accessions accepted samples, remove the rejected rows before you import into your LIMS.

### How do I print tube labels that match my accession IDs?

Generate the labels from the same ID rule as your records. The free Scispot packet can send its prefix, separator, digits, first number and count to the free Lab Label Maker, which prints Code 128, QR or Data Matrix labels. The Label Maker stamps the current date, so choose No date in the ID format, or accession on the day you print, if your IDs carry a date.

### Is the free packet a validated or compliant system?

No. It is a template that helps you capture the right information at receiving. It is not a validated system and does not on its own meet HIPAA, CLIA, GLP or GxP requirements. Follow your own SOP and the requirements that apply to your lab, and use specimen or source IDs rather than patient names.

## Calls to action

- [Try the free packet →](https://www.scispot.com/sample-accessioning-chain-of-custody)
- [Explore Scispot’s LIMS →](https://www.scispot.com/lims)
- [Claim workflow audit](https://www.scispot.com/demo-request)
