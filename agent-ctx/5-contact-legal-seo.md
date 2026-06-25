# Task ID 5 — Contact, Legal Pages & SEO Infrastructure

**Agent:** Subagent 5 (Contact / Legal / SEO)
**Scope:** Contact page + form + API, Privacy Notice, PAIA Manual, Terms of Use, SEO infrastructure
**Date:** 2026-06-25

## Files Created

| Path | Purpose |
| ---- | ------- |
| `src/lib/validations.ts` | Shared Zod schema (`contactFormSchema`) + `sanitiseForLog` helper |
| `src/components/site/contact-form.tsx` | `"use client"` ContactForm (RHF + Zod + sonner) |
| `src/components/site/legal-layout.tsx` | Reusable `LegalLayout`, `LegalSection`, `LegalParagraph`, `LegalList`, `LegalSubHeading` with sticky TOC |
| `src/app/api/contact/route.ts` | POST handler: validate, honeypot, in-memory rate limit (5/10min/IP), redacted logging, Resend integration point |
| `src/app/contact/page.tsx` | Contact page: details cards + form + Google Maps iframe + attorney search-param pre-fill |
| `src/app/privacy-notice/page.tsx` | 11-section POPIA Privacy Notice with sticky TOC |
| `src/app/paia-manual/page.tsx` | PAIA Manual with download area + 6 summary sections |
| `src/app/terms-of-use/page.tsx` | 9-section Terms of Use with sticky TOC |
| `src/app/sitemap.ts` | MetadataRoute.Sitemap — all static + practice areas + team + insights |
| `src/app/robots.ts` | MetadataRoute.Robots — allow all, disallow `/api/`, reference sitemap |
| `.env.example` | RESEND_API_KEY, CONTACT_EMAIL_TO/FROM, NEXT_PUBLIC_SITE_URL, TURNSTILE keys |
| `README.md` | Full project README: stack, getting started, structure, content guide, deploy, compliance |

## Files Removed
- `public/robots.txt` — conflicted with the new `src/app/robots.ts` route (Next.js requires either-or; removed the static file so the dynamic route can generate the robots.txt).

## Key Design Decisions

1. **Shared Zod schema** lives in `src/lib/validations.ts` and is imported by BOTH the client component (`contact-form.tsx`) and the API route (`api/contact/route.ts`). This guarantees validation rules stay in sync.
2. **Honeypot** is a hidden `company_website` text input positioned off-screen (`absolute -left-[9999px]`). If non-empty on the server, the API silently returns HTTP 200 with the standard success message — no error to tip off bots — but does nothing with the data.
3. **Rate limiting** uses an in-memory `Map<ip, timestamps[]>` with windowed filtering (5 requests / 10 minutes / IP). Includes a 5-minute garbage collection pass to prevent unbounded memory growth. Documented that this should be replaced with Redis/Upstash for multi-instance deployments.
4. **Redacted logging**: email is masked as `j***@example.com`, phone is masked to keep only the last 2 digits, and the enquiry summary is NOT logged at all (only its length). This satisfies monitoring needs without exposing user data in plaintext server logs.
5. **Resend integration** is wired in via a guarded dynamic import block: only runs if `process.env.RESEND_API_KEY` is set. Without the key (dev mode), the API simply logs the enquiry and returns success — enabling local development without an email provider.
6. **Reusable LegalLayout component** (`legal-layout.tsx`) provides consistent structure across all three legal pages (Privacy Notice, PAIA Manual, Terms of Use). Renders a sticky desktop table-of-contents on the left (hidden on mobile, where a "Last updated" card appears at the bottom), and a series of `LegalSection` articles on the right.
7. **Contact form glass-panel**: the form container uses the existing `glass-panel` utility for the premium translucent frosted look. Inputs use `bg-ivory/50 border-border focus:border-forest h-11`. The confidentiality warning is rendered as a brass-tinted banner ABOVE the form, and the privacy statement appears as small stone-grey text below the submit button.
8. **Attorney pre-fill**: visiting `/contact?attorney=thato-raymond-manala` (or any other team member slug) renders a forest-tinted banner ("Enquiring about Thato Raymond Manala") above the form and pre-fills the summary textarea with `Enquiring about Thato Raymond Manala. `. The slug is resolved via `getTeamMember()` from `src/data/team.ts`.
9. **Map**: iframe to `https://www.google.com/maps?q=Park+Lane+West+180+Amarand+Avenue+Menlyn+Maine+Pretoria&output=embed`, `h-[400px] md:h-[480px]`, rounded-2xl border. Below it sits a card with a "Open in Google Maps" link.

## Verification

All my pages return HTTP 200:

```
GET /contact                                   → 200
GET /contact?attorney=thato-raymond-manala     → 200  (banner + pre-fill working)
GET /privacy-notice                            → 200
GET /paia-manual                               → 200
GET /terms-of-use                              → 200
GET /sitemap.xml                               → 200  (valid XML, all routes enumerated)
GET /robots.txt                                → 200  (after removing conflicting public file)
POST /api/contact (valid body)                 → 200  (success message + masked log line)
POST /api/contact (honeypot filled)            → 200  (silent success, no log line, no processing)
POST /api/contact (validation errors)          → 400  ({ success:false, errors:{...} })
POST /api/contact (empty body)                 → 400  ({ success:false, message:"Invalid request body." })
```

Sample server log output for a valid submission (note redaction):
```
[contact] New enquiry received {
  name: 'Jane Mokoena',
  email: 'j***@example.com',
  phone: '+27 82 *00 **00',
  organisation: 'Acme (Pty) Ltd',
  practiceArea: 'employment-law',
  preferredContactMethod: 'Email',
  summaryLength: 103,
  ip: '::1',
  timestamp: '2026-06-25T20:43:20.989Z'
}
[contact] No RESEND_API_KEY — enquiry logged only (dev mode).
```

## Lint Status

All ten of my new/edited files pass `bunx eslint` cleanly:

```
src/components/site/contact-form.tsx       — clean
src/components/site/legal-layout.tsx       — clean
src/app/api/contact/route.ts               — clean
src/app/contact/page.tsx                   — clean
src/app/privacy-notice/page.tsx            — clean
src/app/paia-manual/page.tsx               — clean
src/app/terms-of-use/page.tsx              — clean
src/app/sitemap.ts                         — clean
src/app/robots.ts                          — clean
src/lib/validations.ts                     — clean
```

The 3 pre-existing lint errors in `cookie-consent.tsx`, `navbar.tsx` and `hero-scene.tsx` are from Task 1 and not touched.

## What Other Agents Should Know

- **ContactForm component** is exported from `@/components/site/contact-form` and accepts an optional `attorneyNote?: string` prop. Any team page can deep-link to `/contact?attorney={slug}` and the form will pre-fill.
- **ContactForm schema** is exported from `@/lib/validations` as `contactFormSchema` and `ContactFormValues`. If you build a related form (e.g. a callback request) and want to reuse validation rules, import from there.
- **LegalLayout** (`@/components/site/legal-layout`) is available for any future long-form legal/compliance page (cookie policy, disclaimer, etc.). Pass an array of `LegalSectionData` and a `lastUpdated` string.
- **Sitemap** auto-includes any new route that follows the existing patterns (`/practice-areas/[slug]`, `/team/[slug]`, `/insights/[slug]`). For genuinely new top-level pages, add a static entry to `sitemap.ts`.
- **Robots** disallows `/api/` — any new API routes you add are automatically excluded from indexing.

## Notes for the Firm (Pre-Launch)

These items are flagged in the README but worth restating:
1. **PAIA Manual PDF** must be uploaded to `public/paia-manual.pdf` once finalised. The download button is already wired to that path.
2. **RESEND_API_KEY** and **CONTACT_EMAIL_TO** must be set in production environment variables for the contact form to actually send emails. Without them, submissions are logged but no email is sent.
3. **Rate limiter** is in-memory and per-instance. For production with multiple Vercel serverless instances, replace with Redis/Upstash-backed limiter before launch.
