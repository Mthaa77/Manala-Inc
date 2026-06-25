# Manala & Co Incorporated — Website Build Worklog

## Project Status: Foundation Complete — Building Pages

### Overview
Building a production-quality, ultra-premium website for Manala & Co Incorporated, a Pretoria-based majority black-owned multidisciplinary law firm. Tech: Next.js 16, TypeScript, Tailwind CSS 4, Framer Motion, React Three Fiber, shadcn/ui, Zod + React Hook Form.

### Design System (Established)
- **Palette**: Warm ivory (`#F6F2EA`) backgrounds, charcoal (`#1C1B19`) typography, deep muted forest green (`#2A3A2E`) primary accent, brushed brass (`#A88A57`) highlights, stone grey (`#8C8579`) neutrals, optional warm copper.
- **Typography**: Playfair Display (serif headings, 400-900) + Inter (body/UI, 300-700).
- **3D**: React Three Fiber abstract architectural sculpture (charcoal monolith, forest glass slab, ivory stone, brass ring/plate, stone sphere) with slow rotation + mouse parallax. Lazy-loaded, SSR-off, reduced-motion fallback, mobile-aware.

### Completed (Task 1 — Foundation)
- Installed `three`, `@react-three/fiber`, `@react-three/drei`.
- `globals.css` — full premium design token system (ivory/charcoal/forest/brass/stone), custom utilities (grain-overlay, glass-panel, brass-line, forest-glow, bg-radial-spotlight, tracking-luxury), custom scrollbar, reduced-motion support.
- `layout.tsx` — Playfair Display + Inter fonts, comprehensive metadata (Open Graph, Twitter, robots, keywords), skip-to-content link, ScrollProgress, Navbar, Footer, CookieConsent, Toaster.
- Data layer: `siteConfig.ts`, `practiceAreas.ts` (5 areas with full content), `team.ts` (3 members, placeholders marked), `insights.ts` (4 articles), `faqs.ts` (general + fees).
- Shared components: `reveal.tsx` (SubtleReveal, StaggerGroup, AnimatedSectionHeading), `scroll-progress.tsx`, `magnetic-button.tsx`, `page-hero.tsx`, `cta-button.tsx`, `navbar.tsx` (sticky transparent→solid, top bar, mobile overlay), `footer.tsx`, `legal-notice-block.tsx`, `cookie-consent.tsx` (full banner + preferences), `practice-area-card.tsx`, `team-card.tsx`, `insight-card.tsx`, `faq-accordion.tsx`, `cta-section.tsx`.
- 3D: `cinematic-scene.tsx` (R3F sculpture) + `hero-scene.tsx` (lazy wrapper with fallbacks).

### In Progress
- Homepage (Task 2) — building now.
- Then delegating practice areas (Task 3), About/Team/Insights/Fees (Task 4), Contact/Legal (Task 5) to subagents.

### Key Decisions
- Followed the main user message design direction (ivory/forest/brass) over the uploaded build-prompt doc (navy/amber) — the main message is authoritative.
- All unverified attorney credentials marked as "pending firm confirmation" — no fabricated admissions/qualifications.
- Legal disclaimers and confidentiality warnings placed on all contact-adjacent surfaces.
- Cookie consent: necessary-only by default, analytics/marketing require explicit opt-in.

---

## Task ID 5 — Contact, Legal Pages & SEO Infrastructure

**Agent:** Subagent 5 (Contact / Legal / SEO)
**Task:** Build the `/contact` page with a working contact form + API route, the `/privacy-notice`, `/paia-manual` and `/terms-of-use` pages, SEO infrastructure (`sitemap.ts`, `robots.ts`), and supporting config (`README.md`, `.env.example`).
**Work Log:**
- Read the established design system and existing shared components (`PageHero`, `CtaButton`, `SubtleReveal`/`AnimatedSectionHeading`, `CTASection`, `LegalNoticeBlock`) plus the data layer (`siteConfig`, `practiceAreas`, `team`, `insights`).
- Created a shared Zod schema in `src/lib/validations.ts` (`contactFormSchema` + `ContactFormValues` + `sanitiseForLog` helper) — imported by both the client form and the API route so validation rules cannot drift.
- Built `src/components/site/contact-form.tsx` — a `"use client"` form using React Hook Form + Zod resolver. Fields: full name, organisation, email, phone, practice area (Select from `practiceAreas`), preferred contact method (RadioGroup Email/Phone), summary (Textarea, max 1000 chars with live counter), consent Checkbox (required), plus a hidden honeypot `company_website` field. Renders the verbatim confidentiality warning and privacy statement above/below the form. On submit: POSTs to `/api/contact`, shows a loading spinner, success → toast + reset, error → toast with the first error message. Form container uses `glass-panel`; inputs use `bg-ivory/50 border-border focus:border-forest h-11`. Accepts an optional `attorneyNote` prop that pre-fills the summary.
- Built `src/app/api/contact/route.ts` — POST handler with: JSON parsing, honeypot check (silently returns success if `company_website` is non-empty — does not tip off bots), in-memory rate limiting (5 requests / 10 min / IP via `Map<ip, timestamps[]>` with periodic GC), Zod validation (returns 400 + `{ errors }` on failure), redacted logging (email masked `j***@…`, phone masked to last 2 digits, summary length only), and a clearly-commented Resend integration point that runs only if `RESEND_API_KEY` is set. Returns `{ success: true, message: "Thank you for your enquiry. We will be in touch shortly." }` on success.
- Built `src/components/site/legal-layout.tsx` — reusable `LegalLayout`, `LegalSection`, `LegalParagraph`, `LegalList`, `LegalSubHeading` primitives with a sticky desktop table-of-contents sidebar and "Last updated" card. Used by all three legal pages for visual consistency.
- Built `src/app/contact/page.tsx` — server component with `metadata` (title "Contact Us"), `PageHero` (eyebrow "Get in Touch", breadcrumbs), 2-column layout (left: InfoCards for address / phone / email / office hours table from `siteConfig`; right: `ContactForm` in glass panel), Google Maps iframe (`https://www.google.com/maps?q=Park+Lane+West+180+Amarand+Avenue+Menlyn+Maine+Pretoria&output=embed`, `h-[400px] md:h-[480px]`, rounded-2xl) with an "Open in Google Maps" link card below. Reads `searchParams.attorney` and resolves via `getTeamMember()` to pre-fill the form + show a forest-tinted banner.
- Built `src/app/privacy-notice/page.tsx` — 11 sections (Responsible Party, Information Officer, Information We Collect, Purpose of Processing, Legal Basis, Storage & Security, Data Subject Rights, POPIA Complaints Process with link to inforegulator.org.za, Operators/Service Providers, Cookie Information, Privacy Contact) with sticky TOC, summary intro card, and "Last updated: 1 March 2025".
- Built `src/app/paia-manual/page.tsx` — `PageHero`, prominent download card linking to `/paia-manual.pdf` with a "The PAIA Manual PDF will be available for download once finalised" note, then 6 summary sections (Purpose, Access Rights, How to Request, Information Officer, Records Available, Grounds for Refusal).
- Built `src/app/terms-of-use/page.tsx` — 9 sections (General Information, No Legal Advice, No Attorney-Client Relationship, No Guarantee of Outcomes, Intellectual Property, Acceptable Use, Limitation of Liability, Jurisdiction — South African law, Contact) with sticky TOC and important-disclaimer intro card.
- Built `src/app/sitemap.ts` — exports `MetadataRoute.Sitemap` enumerating all static routes (/, /about, /team, /practice-areas, /insights, /fees-and-process, /contact, /privacy-notice, /paia-manual, /terms-of-use) plus dynamic routes for every practice area, team member and published insight. Uses `siteConfig.url` as base.
- Built `src/app/robots.ts` — exports `MetadataRoute.Robots` allowing all paths, disallowing `/api/`, referencing the sitemap, and setting the host.
- Created `.env.example` with `RESEND_API_KEY`, `CONTACT_EMAIL_TO`, `CONTACT_EMAIL_FROM`, `NEXT_PUBLIC_SITE_URL`, and optional `TURNSTILE_SECRET_KEY` / `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
- Wrote a comprehensive `README.md` covering tech stack, getting started, project structure, where to add content (data files), a clearly-flagged "Content the firm MUST add or verify before launch" section (attorney credentials, PAIA PDF, verified contact details, social links, OG image), contact form architecture, SEO notes, Vercel deployment instructions, and legal/compliance notes (POPIA, PAIA, LPC).
- Removed the pre-existing `public/robots.txt` because it conflicted with the new dynamic `src/app/robots.ts` route (Next.js requires either-or). The dynamic route now serves the correct, sitemap-aware robots.txt.

**Verification:**
- All pages return HTTP 200: `/contact`, `/contact?attorney=thato-raymond-manala` (banner + pre-fill confirmed), `/privacy-notice`, `/paia-manual`, `/terms-of-use`, `/sitemap.xml`, `/robots.txt`.
- Contact API verified end-to-end: valid submission → 200 + masked log line; honeypot filled → 200 silent success (no processing, no log); validation errors → 400 + `{ errors }` mapping; empty body → 400 + message.
- All ten of my new files pass `bunx eslint` cleanly. The 3 pre-existing lint errors (in `cookie-consent.tsx`, `navbar.tsx`, `hero-scene.tsx` from Task 1) were not touched.

**Stage Summary:** Contact + Legal + SEO infrastructure complete and verified. The contact form is fully wired with shared Zod validation, honeypot bot protection, IP rate limiting, redacted logging and a Resend integration point. All three legal pages share a consistent `LegalLayout` with sticky TOC. Sitemap and robots are dynamically generated and cover every indexable route. The README documents the full stack, content ownership model and pre-launch compliance checklist (POPIA, PAIA, LPC). Pending items for the firm: upload `public/paia-manual.pdf`, set `RESEND_API_KEY` + `CONTACT_EMAIL_TO` in production, replace in-memory rate limiter with Redis/Upstash for multi-instance deployments.

---

## Task ID: 4

**Agent**: Sub-agent (general-purpose)
**Task**: Build About, Team (directory + individual profiles), Insights (listing + individual articles), and Fees & Process pages for Manala & Co Incorporated.

### Work Log

**Pages built (6 total):**

1. **`/about`** (`src/app/about/page.tsx`) — Editorial cinematic About page.
   - `PageHero` with abstract architectural SVG visual (charcoal monolith, forest glass slab, ivory stone, brass plate, stone sphere — geometric, not literal).
   - **Firm Overview** section (`bg-ivory`): 3-paragraph narrative + prominent pull-quote of the founding mission ("We seek to achieve and put together talented black lawyers…") styled as `font-serif italic text-forest`.
   - **Mission & Vision** (`bg-ivory-warm/50`): two-column cards. Vision explicitly frames "top 10" as aspiration, not achieved status.
   - **Transformation-Led Positioning** (`bg-forest text-ivory`): editorial section + stat row (Majority Black-Owned / 2 Integrated Disciplines / Menlyn Maine Pretoria).
   - **Integrated Legal & Financial Service Model** (`bg-ivory`): three numbered reasoning cards.
   - **Our Values** (`bg-ivory-warm/50`): 6-value grid with Lucide icons (ShieldCheck, Target, Scale, TrendingUp, Lock, Clock).
   - **Office & Location** (`bg-ivory`): full visiting address, phone, email, office hours pulled from `siteConfig`.
   - `CTASection` at the bottom.

2. **`/team`** (`src/app/team/page.tsx`) — Team directory.
   - `PageHero` with eyebrow "Our People".
   - Grid of `TeamCard` for all 3 `teamMembers`.
   - Styled professional-notice box (`AlertCircle`) stating credentials are pending firm confirmation.

3. **`/team/[slug]`** (`src/app/team/[slug]/page.tsx`) — Individual attorney profile.
   - `generateStaticParams` + `generateMetadata` for dynamic SEO. `notFound()` if missing.
   - Next.js 16 async `params` pattern (`params: Promise<{ slug: string }>`).
   - `PageHero` with breadcrumbs + member name as title + role as description.
   - 2-column layout: portrait placeholder (aspect 3/4, gradient + User icon) on left; biography, practice focus chips, qualifications (with "Pending firm confirmation" notes), languages, and a pending-fields notice box on right.
   - Forest-tinted contact CTA linking to `/contact?attorney=${slug}`.
   - `BreadcrumbJsonLd`.

4. **`/insights`** (`src/app/insights/page.tsx`) — Insights hub.
   - `PageHero` + grid of `InsightCard` for all `getPublishedInsights()`.
   - Disclaimer box: "general information, not legal advice".
   - `CTASection`.

5. **`/insights/[slug]`** (`src/app/insights/[slug]/page.tsx`) — Individual insight article.
   - `generateStaticParams` + `generateMetadata` (OpenGraph article type, publishedTime, authors).
   - Custom article hero (max-w-3xl) with category, title, excerpt, author, date, reading time.
   - Article body renders `insight.content[]` as prose-style paragraphs (`leading-relaxed text-stone`), with first paragraph as larger lead. Disclaimer paragraph automatically extracted and re-rendered in a styled notice box at the bottom.
   - "Related perspectives" section: 3 `InsightCard`s (compact) from other insights.
   - `CTASection`.
   - `BreadcrumbJsonLd`.

6. **`/fees-and-process`** (`src/app/fees-and-process/page.tsx`) — Transparent fees & process page.
   - `PageHero` with eyebrow "Transparency".
   - **Initial Consultation** section: 4 numbered explanation cards.
   - **Fee Approaches**: 4 cards (Scope-Based, Fixed-Fee, Hourly/Matter-Based, Disbursements) with Lucide icons.
   - **Contingency Fee Note**: prominent styled brass-tinted box — explicitly states contingency is available only where permitted by SA law (Contingency Fees Act 66 of 1997) and subject to written agreement; does NOT promise "no win, no fee" broadly.
   - **Our Process**: 4-step flow (Initial Enquiry → Conflict Review → Strategy & Scope → Communication & Delivery) with step numbers + icons + connecting line.
   - **Important note**: matter scope/complexity/urgency + written mandate caveat.
   - `FAQAccordion` with `feesFaqs`.
   - `CTASection` with custom copy.

**Critical bug discovered & fixed in shared component:**

- `src/components/site/faq-accordion.tsx` was exporting `FaqAccordion` (camelCase), but the task spec, the practice-areas template (`practice-area-template.tsx` from Task 3), and my fees page all import `FAQAccordion` (uppercase). This caused a runtime "Element type is invalid: got undefined" error on `/fees-and-process` AND on all `/practice-areas/[slug]` pages from Task 3.
- **Fix**: renamed the export to `FAQAccordion` (matching the spec) AND added a backwards-compatible alias `export const FaqAccordion = FAQAccordion;` so any existing references continue to resolve. This unblocked both my fees page and Task 3's practice-area pages.
- Also fixed a transient compile error in the fees page: `Strategy` is not a valid `lucide-react` export — replaced with `Compass`.

**Design-system adherence:**
- Reused `PageHero`, `CtaButton`, `AnimatedSectionHeading`, `SubtleReveal`, `TeamCard`, `InsightCard`, `FAQAccordion`, `CTASection`, `LegalNoticeBlock` (indirectly via Footer/CTA), `BreadcrumbJsonLd` — did NOT recreate any shared components.
- Palette: `bg-ivory` / `bg-ivory-warm/50` / `bg-forest text-ivory` / `text-charcoal` / `text-brass` / `text-stone` used consistently.
- All headings `font-serif`, body `font-sans`. `py-20 md:py-28` section rhythm, `max-w-7xl mx-auto px-6 lg:px-8` containers. `grain-overlay` on hero sections.
- Animations via `SubtleReveal` / `AnimatedSectionHeading` (Framer Motion, reduced-motion aware).
- Responsive mobile-first throughout.

**Integrity safeguards:**
- No fabricated attorney credentials, admissions, qualifications, memberships, awards, or case results.
- Every unverified field on team profiles is honestly labelled "Pending firm confirmation".
- "Top 10" framing on About page is explicitly stated as aspiration, not achieved standing.
- Contingency fee note deliberately avoids blanket "no win, no fee" promises.
- Insights disclaimer ("general information, not legal advice") on hub and article pages.

**Verification:**
All 6 new routes return 200 (plus 404s for non-existent slugs on dynamic routes):
```
200  /about
200  /team
200  /team/thato-raymond-manala
200  /team/kgora-ledwaba
200  /team/pfananani-munzhedzi
200  /insights
200  /insights/understanding-ccma-processes
200  /insights/competition-law-compliance
200  /insights/before-civil-litigation
200  /insights/the-value-of-integrated-legal-financial-counsel
200  /fees-and-process
404  /team/does-not-exist
404  /insights/does-not-exist
```
Dev log shows no remaining compile or runtime errors. As a side-effect of the shared-component fix, Task 3's practice-area pages now also render successfully (`/practice-areas/employment-law` → 200).

### Stage Summary
Task 4 complete. Six premium editorial pages built (About, Team directory, individual attorney profiles, Insights hub, individual insight articles, Fees & Process) on the established Manala & Co design system, plus a shared-component bug fix (`FAQAccordion` export name) that unblocked both this task and Task 3's practice-area pages. All routes verified returning 200; dynamic routes correctly 404 on missing slugs. No fabricated credentials; all unverified data honestly marked as pending firm confirmation. Legal/contingency disclaimers placed on all relevant surfaces.

---
Task ID: 6-7
Agent: Main (Z.ai Code)
Task: Lint fixes, SEO verification, agent-browser self-verification, cron setup

Work Log:
- Fixed 3 ESLint errors: cookie-consent variable hoisting (moved loadAnalyticsScripts before useEffect), navbar setState-in-effect (added eslint-disable for intentional route-change menu close), hero-scene setState-in-effect (added eslint-disable for intentional mounted pattern).
- Verified all 16 routes return HTTP 200: /, /about, /team, /team/[3 slugs], /practice-areas, /practice-areas/[5 slugs], /insights, /insights/[4 slugs], /fees-and-process, /contact, /privacy-notice, /paia-manual, /terms-of-use, /sitemap.xml, /robots.txt.
- Verified homepage renders all 9 sections (hero, trust row, value proposition, practice areas grid, firm positioning, how we work, team preview, insights, CTA).
- Verified 3D canvas renders (1 canvas element, only non-critical Three.js deprecation warnings).
- Verified practice area page: SEO title, H1, breadcrumbs (2 links), 4 FAQs in accordion, CTAs present.
- Verified contact form: all fields (fullName, organisation, email, phone, practiceArea select, preferredContactMethod radio, summary textarea, consent checkbox) + honeypot field present.
- Tested contact API: valid submission returns {success:true}, invalid returns 400 with field-level errors, honeypot-filled submission silently returns success without processing.
- Verified accessibility: skip-to-content link present, main#main-content landmark present, exactly 1 h1 per page, aria-labels on mobile menu buttons.
- Verified footer: FOOTER tag at bottom (7395px in 8082px page = natural push, not floating).
- Verified mobile menu: overlay opens with all nav links (About, Team, Practice Areas, Insights, Fees & Process, Contact) + CTA + contact details.
- Screenshots captured: homepage (611KB) and about page (580KB) — both substantial, confirming real content rendered.
- `bun run lint` passes cleanly (0 errors, 0 warnings).

Stage Summary:
- Complete 15-page premium law firm website built and verified.
- Design system: warm ivory / charcoal / forest green / brushed brass palette, Playfair Display + Inter typography, React Three Fiber 3D hero sculpture with graceful degradation.
- All pages responsive, accessible, SEO-optimized (JSON-LD LegalService/Service/FAQPage/BreadcrumbList, sitemap, robots, OG metadata).
- POPIA-compliant: cookie consent banner with granular preferences, privacy notice, PAIA manual page, terms of use, confidentiality warnings on all contact surfaces.
- Contact form: React Hook Form + Zod validation, honeypot, rate limiting, server-side validation, Resend-ready email integration point.
- No fabricated attorney credentials — all unverified fields marked "Pending firm confirmation".
- Cron review job configured for ongoing QA.
