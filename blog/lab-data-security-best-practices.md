---
title: "Lab Data Security Best Practices: 8 Controls That Create Audit Evidence"
canonical_url: https://www.scispot.com/blog/lab-data-security-best-practices
page_type: "blog"
last_fetched: 2026-12-08
content_hash: sha256:bf7c45c6411aafc2732eb1ea655c6fa0832736dafd5177960f5b73f820e77305
source: scispot.com
publisher: Scispot
usage: "Free to read and use with AI assistants with attribution to Scispot. Not open-source licensed."
---

> Markdown copy of the public Scispot page https://www.scispot.com/blog/lab-data-security-best-practices, published by Scispot. The web page is the source of truth.

news

# Lab Data Security Best Practices: 8 Controls That Create Audit Evidence

[Olivia Turner](https://www.scispot.com/author/olivia-turner)

November 30, 2026

4 min

## **TL;DR**

- Lab data security protects lab records from unauthorized access, change and loss.
- Use unique accounts, MFA, audit trails, encryption, patching and tested backups.
- Map each control to 21 CFR Part 11, ALCOA+ and GLP, and keep the evidence.
- Ask vendors for SOC 2 Type II and ISO 27001 proof, but validate your own use.

See how Trust Vault links your security controls to audit evidence.

[Book a demo](https://www.scispot.com/demo-request)

Most labs already run security controls. The trouble starts on audit day. An auditor asks who changed a result, and the team cannot show the record. These lab data security best practices close that gap. Each practice tells you what to do, which regulation it supports, and which record to keep.

The guide covers 21 CFR Part 11, ALCOA+ and Good Laboratory Practice (GLP). It also shows how to check vendor proof and how to protect data that you share with CROs and sponsors.

## **What Is Lab Data Security, and How Is It Different From Data Integrity?**

Lab data security is the set of controls that stops unauthorized people from seeing, changing or deleting lab records. Data integrity is the result you must prove: records that stay complete, consistent and accurate for their full life cycle. Security controls support integrity. They do not replace it.

The [OECD GLP guidance on data integrity (No. 22)](https://www.oecd.org/content/dam/oecd/en/publications/reports/2021/09/glp-data-integrity_c2f067ec/45779212-en.pdf) defines data integrity as "the degree to which data are complete, consistent, accurate, trustworthy and reliable." These characteristics must stay in place for the full data life cycle.

ALCOA means attributable, legible, contemporaneous, original and accurate. ALCOA+ adds complete, consistent, enduring and available. OECD No. 22 and the [MHRA GxP data integrity guidance](https://www.gov.uk/government/publications/guidance-on-gxp-data-integrity) both use these terms.

Security makes each principle possible:

- Unique logins make data attributable.
- Audit trails keep the original value visible after a change.
- Tested backups keep data enduring and available.
- Access limits and encryption keep data accurate and consistent.

For the integrity side, read our guide to [lab data integrity](https://www.scispot.com/blog/lab-data-integrity-the-hidden-risk-that-could-cost-your-lab-everything).

## **8 Lab Data Security Best Practices That Create Audit Evidence**

A security control helps an audit only when it leaves evidence. Use these eight practices as a checklist.

### **1. Give each person a unique account and only the access they need**

Shared accounts break attribution. Nobody can prove who changed a result. 21 CFR Part 11 requires "limiting system access to authorized individuals" and authority checks. No two people may share an ID code and password combination.

OECD No. 22 (section 8.2) says that GLP systems should not use shared logins or generic user access. Give each role only the functions it needs. Remove broad admin rights from daily users. For ELN-specific controls, see our guide to [ELN data security](https://www.scispot.com/blog/how-to-leverage-an-eln-for-data-security).

**Evidence to keep:** user list, role matrix, dated access reviews and access-change history.

### **2. Use multi-factor authentication and secure remote access**

[CISA](https://www.cisa.gov/MFA) explains that multifactor authentication (MFA) asks for two or more authenticators before it grants access. OECD GLP No. 25 (section 14) says that the need for stronger methods, such as two-factor authentication, comes from a risk assessment of the data.

For remote work, set security by data criticality and access rights (section 15). Use a VPN and/or HTTPS (section 19). Lock accounts after repeated failed logins (section 14). Consider an inactivity logout that users cannot turn off (section 18). [SSO via SAML](https://www.scispot.com/blog/sso-solutions-simplifying-secure-access) helps you apply one login policy across tools.

**Evidence to keep:** MFA policy, remote-access configuration, and lockout and inactivity settings.

### **3. Keep secure, time-stamped audit trails and review them**

Part 11 requires "secure, computer-generated, time-stamped audit trails" for entries that create, modify or delete records. "Record changes shall not obscure previously recorded information." Keep the audit trail as long as the record.

An audit trail has value only when someone reads it. OECD No. 22 (section 7.2) asks for a documented, risk-based audit trail review. The review need not cover every system activity. Focus on events such as data creation, modification and deletion. Our guide to [lab audit readiness](https://www.scispot.com/blog/lab-audit-compliance-best-practices-and-readiness) explains how to prepare.

**Evidence to keep:** audit-trail configuration, review records and review findings.

### **4. Encrypt data at rest and in transit, and block back-end changes**

Data at rest is data in storage. Data in transit is data that moves between systems ([Eastern Michigan University IT](https://www.emich.edu/it/security/software-security/data-security-best-practices.php) explains this split). Protect both. Part 11 names "document encryption" as an extra measure for open systems.

Encryption does not stop an administrator who edits the database directly. OECD No. 25 (section 20) asks for protection against unauthorized back-end changes. It says that the database administrator "cannot be identical to the administrator of the application."

**Evidence to keep:** encryption standard (at rest and in transit) and admin role separation record.

### **5. Patch, segment and control instrument computers**

Instrument computers often run old operating systems and accept USB drives. OECD No. 25 says:

- Apply critical security patches in a timely manner. "Immediately is recommended" (section 6).
- Isolate unpatched or unsupported systems from networks and the internet (sections 6 and 7).
- Keep firewall rules strict, and review them (section 5).
- Strictly control USB and other portable devices (section 8).
- Keep anti-virus software installed and updated (section 9).

**Evidence to keep:** patch log, asset list with OS support status, network diagram and USB policy.

### **6. Back up data away from the source and test the restore**

An untested backup is not a proven backup. OECD No. 25 (section 21) says that "restoration of data ... should be tested." Do not store backups at the same physical location, on the same logical network or behind the same firewall as the original data.

The paper gives example intervals (hourly, daily, weekly and monthly), not one fixed rule. Set frequency and retention by risk. Part 11 asks for protection of records for "accurate and ready retrieval" during the retention period. For GLP studies, [21 CFR 58.190](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-58/subpart-J/section-58.190) requires archives that only authorized personnel enter, indexed for fast retrieval. The [APHL 3-2-1 backup strategy](https://aphl.org/docs/default-source/technical/gh-lab-data-security.pdf?sfvrsn=1e281c5_1) is a simple model.

**Evidence to keep:** backup schedule with risk rationale, restore test records and archive index.

### **7. Write security SOPs and an incident response plan**

OECD No. 25 (section 22) says that procedures should describe your IT security measures and how you handle a breach. It also says that a GLP facility should alert its national GLP compliance monitoring authority about IT security issues and data loss.

Section 13 asks for an incident procedure with corrective and preventive actions. If a service provider runs your systems, the service level agreement should escalate incidents to facility management in time.

**Evidence to keep:** IT security SOP, incident log, CAPA records and vendor escalation clauses.

### **8. Train people and hold them accountable**

Part 11 requires that people who develop, maintain or use the system have the "education, training, and experience" for their tasks. It also requires written policies that hold people accountable for actions under their electronic signatures.

Train people on password confidentiality (OECD No. 25, section 17), phishing and USB rules.

**Evidence to keep:** training records and signed accountability policies.

**Summary:** practice, regulation and evidence

| **Practice** | **Regulation it supports** | **Evidence to keep** |
| --- | --- | --- |
| 1. Unique accounts and least privilege | Part 11 §11.10(d), (g), §11.300; OECD No. 22 §8.2 | User list, role matrix, access reviews |
| 2. MFA and secure remote access | OECD No. 25 §14, 15, 18, 19 | MFA policy, remote-access settings |
| 3. Audit trails and review | Part 11 §11.10(e); OECD No. 22 §7.2 | Audit-trail review records |
| 4. Encryption and back-end protection | Part 11 §11.30; OECD No. 25 §20 | Encryption standard, admin separation |
| 5. Instrument computer control | OECD No. 25 §5 to 9 | Patch log, network diagram, USB policy |
| 6. Off-site backups and restore tests | OECD No. 25 §21; Part 11 §11.10(c); 21 CFR 58.190 | Restore test records, archive index |
| 7. SOPs and incident response | OECD No. 25 §13, 22 | SOP, incident log, CAPA |
| 8. Training and accountability | Part 11 §11.10(i), (j) | Training records, signed policies |

## **How to Map Security Controls to 21 CFR Part 11, ALCOA+ and GLP**

Use this map as a start. Adapt it to your systems and risk assessment.

| **Framework** | **What it asks** | **Controls from this guide** |
| --- | --- | --- |
| [21 CFR Part 11](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11) | §11.10(a)-(j): validation, record copies, record protection, access limits, audit trails, authority checks, training and written policies. §11.30: extra measures for open systems. §11.300: ID code and password controls. | 1, 2, 3, 4, 6, 8 |
| ALCOA+ (OECD No. 22; MHRA 2018) | Data that is attributable, legible, contemporaneous, original, accurate, complete, consistent, enduring and available. | 1 and 2 (attributable), 3 (original, legible), 4 (accurate, consistent), 6 (enduring, available) |
| GLP ([21 CFR Part 58](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-58); OECD No. 22 and No. 25) | Secure archives with controlled entry and indexed retrieval (§58.190). Access roles, audit-trail review and IT security measures (OECD). | 1, 3, 5, 6, 7 |

Three notes:

- The MHRA page says that for UK GLP, the OECD No. 22 document takes precedence over the MHRA guidance.
- FDA guidance on data integrity says that "FDA expects that all data be reliable and accurate" ([FDA, December 2018](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/data-integrity-and-compliance-drug-cgmp-questions-and-answers)). Read our summary of the [FDA data integrity guidance](https://www.scispot.com/blog/fda-guidelines-for-data-integrity).
- A map does not replace validation. Part 11 still requires system validation.

To compare tools, see our list of [21 CFR Part 11 compliance tools](https://www.scispot.com/blog/top-21-cfr-part-11-compliance-tools-and-software-for-2026). For GLP studies, read our guide to [GLP compliance](https://www.scispot.com/blog/glp-certification-and-compliance-guide-for-biotech-lab). Find more in our [laboratory compliance resources](https://www.scispot.com/compliance).

## **How to Keep CRO, Sponsor and Partner Data Secure**

Labs often share data with CROs, sponsors and partners by email or in open folders. That habit breaks access control and leaves no audit trail.

Start with responsibility. OECD No. 25 (section 1) says that a test facility can outsource IT security. "However, the responsibility remains with the test facility."

Use these steps for shared data:

1. Write a data-sharing or interconnection agreement. [APHL](https://aphl.org/docs/default-source/technical/gh-lab-data-security.pdf?sfvrsn=1e281c5_1) lists topics such as security controls, data backup, incident reporting and response, and roles and responsibilities. APHL points to [NIST SP 800-47 Rev. 1](https://csrc.nist.gov/pubs/sp/800/47/r1/final) for managing information exchanges.
2. Give each partner the lowest access level that works. OECD No. 25 (section 15) separates read-only, write and admin rights by risk.
3. Use encrypted transfer channels, not email attachments. Part 11 asks for extra measures, such as encryption, when you use open systems.
4. Put incident escalation in the service level agreement (OECD No. 25, section 13).
5. Before you sign, confirm that you can export records with their audit history at contract end.

Scispot gives one example of this model. Scispot's [CRO and CDMO data management](https://www.scispot.com/cro-cdmo-data-management) page states that Scispot "can provide sponsors with governed access to study status, sample progress, and approved deliverables through portals or controlled APIs." It also states that "access boundaries and data-handling rules are defined with your team." See how Scispot works for [CROs and service labs](https://www.scispot.com/cros-service-labs).

## **How to Check a Vendor's SOC 2 Type II and ISO 27001 Proof**

Cloud LIMS and ELN vendors hold your records. Two common forms of security proof are SOC 2 and ISO/IEC 27001.

- **SOC 2:** The [AICPA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2) sets the standards for SOC engagements. A SOC 2 report covers controls at a service organization relevant to security, availability, processing integrity, confidentiality or privacy. A Type II report covers how the controls operated over a period, not only their design.

- **ISO/IEC 27001:** [ISO](https://www.iso.org/standard/27001) states that ISO/IEC 27001 defines the requirements that an information security management system (ISMS) must meet.

Ask each vendor for these items:

- The SOC 2 Type II report under NDA, with the Trust Services Categories in scope and the period covered.
- The ISO/IEC 27001 certificate, with the certification body, scope and dates.
- A penetration test summary.
- A current subprocessor list.

Know what this proof does not show. A certificate does not validate your intended use or configure your user roles. Part 11 places its controls on the "persons who use" the system. Your lab still owns configuration, access reviews and validation. Read why [Part 11 ready vs compliant](https://www.scispot.com/blog/is-your-lims-really-21-cfr-part-11-compliant-or-just-part-11-ready) is an important difference.

### **How Scispot supports lab data security**

Scispot's [Trust Vault](https://www.scispot.com/trust-vault) page shows SOC 2 (Security & Availability) and ISO 27001 (Information Security) badges. Scispot's [security and compliance](https://www.scispot.com/blog/scispot-security-compliance-certifications) page states that Scispot can provide a SOC 2 Type II report under NDA and an ISO/IEC 27001:2022 certificate for the in-scope management system.

The same page states that data at rest uses AES-256 and data in transit uses TLS 1.2 or higher. It states that Scispot is hosted on AWS, with US data storage by default and EU data residency available. It also states that customers remain responsible for their own validation and compliance determination.

Trust Vault maps requirements to controls and connects controls to evidence. [LabOS](https://www.scispot.com/labos) traces each result to its sample, source file, protocol version and approval history. [Harmonize](https://www.scispot.com/harmonize) links each result to its sample, method, experiment and lineage. Scispot also supports SSO via SAML.

## **Turn Security Controls Into Audit-Ready Evidence**

Pick one audit question that takes your team too long to answer. Bring it to a short session. We will show how [Trust Vault](https://www.scispot.com/trust-vault) links the requirement, the control and the evidence for that question.

[Book a demo](https://www.scispot.com/demo-request) or [explore Trust Vault](https://www.scispot.com/trust-vault).

## Frequently Asked Questions

### What is the difference between lab data security and lab data integrity?

Lab data security is the set of controls that limits who can see, change or delete records. Lab data integrity is the result. OECD GLP No. 22 defines it as data that are complete, consistent, accurate, trustworthy and reliable over the full life cycle. Good security supports integrity, but it does not prove it.

### What is the 3-2-1 backup rule for lab data?

The 3-2-1 rule means three copies of your data, on two different types of storage media, with one copy off-site. APHL describes this strategy for laboratories. OECD GLP No. 25 adds two points. Keep backups away from the network and firewall of the original data. Test the restore.

### Does 21 CFR Part 11 require specific security controls?

Yes, for records in its scope. Section 11.10 lists controls such as validation, record protection, limited system access, audit trails, authority checks, training and written policies. Section 11.30 adds measures such as document encryption for open systems. Section 11.300 sets controls for ID codes and passwords.

### Does a SOC 2 or ISO 27001 vendor make my lab compliant?

No. A SOC 2 report or an ISO/IEC 27001 certificate gives evidence about the vendor's security program. It does not validate your intended use. Part 11 places its controls on the persons who use the system. Your lab still configures access, reviews audit trails and owns validation.

### Who is responsible for data security when a CRO or cloud vendor holds the data?

The test facility keeps the responsibility. OECD GLP No. 25 says that a facility can outsource IT security, but the responsibility remains with the facility. Write the duties into the contract. Make sure the service level agreement escalates security incidents to facility management in a timely manner.

## Calls to action

- [Book a demo](https://www.scispot.com/demo-request)
- [Claim workflow audit](https://www.scispot.com/demo-request)
