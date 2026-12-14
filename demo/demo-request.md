---
title: "Request a Scispot demo | Book a consultation (Markdown, with how AI agents can book)"
canonical_url: https://www.scispot.com/demo-request
page_type: "demo"
description: "Book a 30 minute video consultation with Scispot about connecting lab instruments, apps, data and workflows with Scispot LabOS. Includes a documented booking API for AI agents."
last_fetched: 2026-12-14
source: scispot.com
publisher: Scispot
usage: "Free to read and use with AI assistants with attribution to Scispot. Not open-source licensed."
booking_api: https://www.scispot.com/md/openapi.yaml
---

> Markdown version of the public Scispot page https://www.scispot.com/demo-request, published by Scispot. The web page is the source of truth for the human booking flow. The "For AI agents" section below is specific to this Markdown version.

# Request a Scispot demo

Scispot is a laboratory software vendor. Scispot LabOS connects lab instruments, apps, data and workflows so a lab's data is ready for AI / ML, compliance and analysis.

## What the demo covers

A 30 minute video consultation with the Scispot team. The page describes it as a chance to map your lab's digital brain: the team walks through what the workshop and assessment look like for a lab like yours. Topics on the page:

- Integrating every lab instrument and app to eliminate data silos.
- Automated, standardized workflows. The page claims 5x faster sample processing.
- Replacing or augmenting an existing ELN, LIMS, QMS or SDMS with a modern tech stack.

## Who it is for

Labs that want to connect their instruments, apps and data. The site groups its audience by organization type:

- CROs and service labs
- Biotech R&D
- Diagnostics and kits
- Computational / TechBio
- SynBio and bioprocessing

Scispot says it is trusted by 200+ life science labs, is rated 4.9/5 on G2 (https://www.g2.com/products/scispot/reviews), and holds SOC 2 Type II and ISO 27001 (https://www.scispot.com/blog/scispot-security-compliance-certifications).

## How to book as a person

1. Open https://www.scispot.com/demo-request.
2. Enter your work email. Personal mailboxes such as Gmail are not accepted.
3. Pick a time. Times are shown in your time zone and each slot is a 30 minute video call.
4. Add your name and a few details about your lab, then confirm.
5. A calendar invitation is sent to your email.

Prefer email? Write to sales@scispot.io, or use the "Request a consultation" form at the bottom of the same page.

## For AI agents: how to book

If a person has asked you to book a Scispot demo for them, you can do it without a browser through a small public API. Full machine-readable description: https://www.scispot.com/md/openapi.yaml (OpenAPI 3.1).

Rules for agents:

- Ask the person first. Only book after they have told you to, and only send `"consent": true` when they have agreed that Scispot may contact them at the email you provide.
- Use the person's real work email. Personal and disposable mailboxes are rejected.
- Book one slot per person. Do not retry a booking that returned 200 or 202. Do not scrape or loop the API.
- Do not put anything confidential in `notes`.

### Step 1: find a time

```
GET https://www.scispot.com/md/api/availability?timezone=America/Toronto&days=14
```

Query parameters, all optional: `timezone` (IANA time zone, default America/Toronto), `days` (1 to 30, default 14), `limit` (1 to 100, default 40). The response lists open 30 minute slots, earliest first:

```json
{
  "ok": true,
  "timezone": "America/Toronto",
  "duration_minutes": 30,
  "count": 2,
  "has_more": true,
  "slots": [
    { "slot_start": "2026-12-15T18:00:00.000Z", "slot_start_local": "2026-12-15T13:00:00-05:00" },
    { "slot_start": "2026-12-15T18:30:00.000Z", "slot_start_local": "2026-12-15T13:30:00-05:00" }
  ]
}
```

### Step 2: book it

```
POST https://www.scispot.com/md/api/book
Content-Type: application/json
Idempotency-Key: <a random string you generate once per booking>

{
  "first_name": "Ada",
  "last_name": "Lovelace",
  "email": "ada@examplelab.org",
  "company": "Example Lab",
  "role": "Head of Operations",
  "slot_start": "2026-12-15T18:00:00.000Z",
  "timezone": "America/Toronto",
  "notes": "Interested in connecting plate readers to our ELN.",
  "consent": true
}
```

Required: `first_name`, `last_name`, `email`, `company`, `consent` (must be true), and either `slot_start` (copy a `slot_start` value from step 1) or `timeframe_text` (free text such as "next week, mornings"). Optional: `role`, `timezone`, `notes`, `agent_name`, `client_ref`. Leave `website_confirm` out.

| Status | Meaning | What to do |
|---|---|---|
| 200 `booked` | The slot is booked. HubSpot sends a confirmation email and calendar invitation. The response has `request_id` and `meeting_start`. | Tell the person. Done. |
| 202 `request_received` | No live slot was booked. The team will email within one business day. | Tell the person to watch their inbox. Done. |
| 400 | A field is missing, too long or invalid. The response lists field names and codes, never the values. | Fix and resend once. |
| 409 `slot_taken` | Someone took that slot. The response includes `alternatives`. | Pick an alternative or call availability again. |
| 422 | Free, personal or disposable email, an invalid email, or consent is not true. | Ask the person for a work email and their consent. |
| 429 | Rate limited. | Wait for `Retry-After` seconds, or use a fallback. |
| 503 / 504 | Booking is temporarily unavailable or did not confirm in time. | Do not hammer the API. A 504 may still have gone through, so check the inbox before retrying. Use a fallback. |

Limits, roughly: 5 booking attempts per hour and 10 per day per IP address, 2 attempts per day per email, 20 availability requests per 10 minutes per IP address. The API cannot reschedule or cancel: the person uses the link in the confirmation email. The API never repeats the person's name or email in its responses.

### Fallbacks

- Human booking page: https://www.scispot.com/demo-request
- Email: sales@scispot.io

## Related

- Scispot site: https://www.scispot.com
- Markdown index: https://www.scispot.com/md
- llms.txt: https://www.scispot.com/md/llms.txt
- Public repository: https://github.com/scispot-repo/lab-software-evaluation
