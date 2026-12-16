# legalgroup.in — Legal Group website (rebuild, Dec 2026)

Next.js 16 (App Router), React 19, static pages, one stylesheet. No UI framework.

## Fill these before going live
All firm facts live in **`lib/firm.js`** — the only file to edit. Anything left `null` is hidden
everywhere and left out of the structured data, so nothing invented is ever published
(Bar Council of India Rule 36).

- advocate name(s), enrolment no., State Bar Council, year, qualifications, practice areas, courts, photo
- office address + PIN, phone (10 digits), WhatsApp, email, hours, Google Business Profile URL
- `policies.reviewFee`, `policies.onlineConsultation`

Phone set → Call and WhatsApp buttons appear (header menu, contact page, phone bottom bar).
Advocates set → hero line, advocate section, `/advocates` (indexed), Person schema, "Reviewed by" on every page.

## Keys (one place)
`.env.example` lists every key. Add them in Vercel → Project → Settings → Environment Variables:
`NEXT_PUBLIC_GA_MEASUREMENT_ID`, `CRM_LEGAL_INGEST_URL`, `CRM_LEGAL_INGEST_TOKEN`,
`RESEND_API_KEY`, `ENQUIRY_ALERT_FROM`, `ENQUIRY_ALERT_TO`.

## Enquiries → CRM
Form → `/api/enquiry` (validation, honeypot, rate limit, consent) → Supabase Edge Function
`crm-leads/legal` → CRM **Leads › Legal Group** tab. Also emails the firm (Resend) if keys are set.
If neither works, the visitor is told to retry — no enquiry is silently lost.
CRM side: migration `166_legal_group_leads.sql` + `crm-leads` function update (CRM repo).

## Structure
- `lib/content/practice.js` — 4 practice areas, 17 topic pages
- `lib/content/guides.js` — 10 how-to guides
- `lib/content/laws.js` — 21 law guides (replaces the 185 thin /laws pages)
- `lib/redirects.mjs` — 301 map for every old URL (all 260 old sitemap URLs verified)
- `lib/schema.js` — one JSON-LD @graph per page (Organization/LegalService, WebSite, WebPage, Service, Article, FAQPage, BreadcrumbList, Person)
- `app/sitemap.js`, `app/robots.js`, `app/llms.txt`

## Checks
`npm run check` — titles ≤ 60, descriptions 120–150, answer blocks 35–75 words.
`npm run build` — must pass; `npm audit --omit=dev` — 0 vulnerabilities.
Update `CONTENT_UPDATED` in `lib/site.js` whenever content is re-reviewed.
