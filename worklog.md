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

---

## Cron Review — Round 1 (Task ID: cron-1)

**Agent:** Z.ai Code (cron webDevReview)
**Task:** QA testing, bug fixes, and feature/styling enhancements

### Project Status Assessment
The site was in a stable, complete state (15 pages, all routes 200, lint clean). QA via agent-browser confirmed all pages rendering correctly with no console errors. Two minor issues found and fixed: (1) `/favicon.svg` was returning 404 (referenced in layout but file missing); (2) no custom 404 page (using Next.js default).

### Current Goals / Completed Modifications

**Bug Fixes:**
1. Created `public/favicon.svg` — Manala "M" monogram (forest green square + brass dot) matching the navbar logo.
2. Created `public/og-image.svg` — branded social share image with monogram, headline, and tagline.
3. Added `apple: "/favicon.svg"` to layout metadata icons.

**New Features Built:**
1. **Custom 404 page** (`src/app/not-found.tsx`) — cinematic 404 with large serif numeral, animated compass icon, "Return Home" + "Contact Us" CTAs, and quick-link chips to all 5 practice areas. Verified returns 404 status with branded content.
2. **Loading skeletons** (`loading.tsx`) for `/about`, `/practice-areas`, `/team`, `/insights` routes — premium skeleton with pulse-animated hero + card placeholders via reusable `PageSkeleton` component.
3. **Back-to-top button** (`back-to-top.tsx`) — fixed bottom-right, appears after 600px scroll, forest green with brass progress ring, smooth scroll, reduced-motion aware. Added to global layout.
4. **Reading progress bar** (`reading-progress.tsx`) — gradient brass bar fixed to top, tracks scroll position within `<article>` element. Added to all insight article pages.
5. **Share buttons** (`share-buttons.tsx`) — LinkedIn, Twitter/X, Facebook, and copy-link (with check confirmation) on insight articles. Added to the author/share row.
6. **Newsletter signup** (`newsletter-signup.tsx` + `/api/newsletter`) — POPIA-compliant explicit opt-in (unticked consent checkbox), email validation, honeypot, success state. Two variants: `default` (card) and `compact` (inline). Added to footer with dark-theme override styling. API records consent timestamp server-side, rate-limited (3/10min), redacted logging.
7. **Call-back modal** (`callback-modal.tsx` + `/api/callback` + `callback-store.ts`) — full-screen dialog with forest header, fields: name, phone, preferred time (Morning/Afternoon/Anytime radio cards), optional topic, consent. Honeypot, rate limiting, success state. Triggered from navbar top bar "Request a Call Back" button and mobile menu. Uses Zustand store for global open/close state.
8. **Homepage FAQ section** (`home-faq.tsx`) — split layout with heading + 5-question FAQ accordion + disclaimer card. Added FAQPage JSON-LD to homepage for SEO rich results.
9. **Print styles** — comprehensive `@media print` rules in globals.css: hides nav/footer/decorations, black text on white, URL expansion for external links, page-break control. Added `PrintButton` component to legal layout sidebar (Privacy Notice, PAIA Manual, Terms of Use).
10. **Shared rate-limit utility** (`rate-limit.ts`) — extracted reusable in-memory rate limiter with IP extraction and periodic GC. Used by newsletter + callback APIs.

**New API Routes:**
- `POST /api/newsletter` — POPIA-compliant subscription with consent timestamp
- `POST /api/callback` — lightweight call-back request handler
Both include: honeypot, Zod validation, rate limiting, redacted logging, Resend integration point.

**New Validation Schemas** (in `validations.ts`):
- `newsletterSchema` — email + explicit consent + honeypot
- `callBackSchema` — name, phone, preferredTime enum, optional topic, consent + honeypot

### Verification Results
- All 13 page routes return correct status (200 for valid, 404 for invalid).
- 3 API routes return 405 on GET (correct), 200 on valid POST, 400 on validation error.
- `bun run lint` passes cleanly (0 errors, 0 warnings).
- agent-browser confirmed: 404 page renders branded content; call-back modal opens with all fields; back-to-top appears after scroll; reading progress + 4 share buttons on insight articles; footer newsletter form with consent; homepage FAQ with 5 items + 2 JSON-LD scripts; legal pages have print button.
- No console errors (only non-critical Three.js deprecation warnings).

### Unresolved Issues / Risks / Next-Phase Recommendations

**Low priority:**
- In-memory rate limiting should be replaced with Redis/Upstash for multi-instance production deployments (documented in code comments).
- Newsletter/call-back APIs log only; production needs email provider integration (Resend/Mailchimp) — integration points are commented in code.
- OG image is SVG; some platforms prefer PNG/JPG. Consider generating a PNG OG image via the build for maximum compatibility.
- `og-image.svg` is referenced but `siteConfig.ogImage` still points to `/og-image.png`. Should update siteConfig or generate PNG.

**Recommended next-phase focus:**
1. Generate a proper PNG OG image (1200x630) and update `siteConfig.ogImage`.
2. Add a `manifest.json` / web app manifest for PWA-ready metadata.
3. Consider adding a "Sectors we serve" page (Phase 2 per original spec).
4. Add structured data `Organization` + `WebSite` sitelinks searchbox JSON-LD.
5. Performance: audit bundle size of Three.js scene; consider code-splitting the hero scene more aggressively.
6. Add a subtle page-transition animation with Framer Motion `AnimatePresence` on route changes (currently only scroll reveals).
7. Consider a "Compare practice areas" interactive feature on the practice-areas hub.

**Integrity maintained:** No fabricated credentials, claims, or testimonials. All consent flows are explicit opt-in. Confidentiality warnings preserved on all contact surfaces.

---
Task ID: 7-a
Agent: full-stack-developer (Sectors page)
Task: Build /sectors page with new data file, navbar/sitemap integration

Work Log:
- Read prior agent records in `/agent-ctx/5-contact-legal-seo.md` and the existing design system: `siteConfig.ts`, `practiceAreas.ts` (PracticeAreaSlug type), `page-hero.tsx`, `reveal.tsx` (AnimatedSectionHeading / SubtleReveal / StaggerGroup / StaggerItem), `cta-button.tsx`, `cta-section.tsx`, `practice-area-card.tsx`, `json-ld.tsx` (BreadcrumbJsonLd), `value-proposition.tsx` (card pattern reference), `globals.css` (brand tokens), `sitemap.ts`, `about/page.tsx` + `practice-areas/page.tsx` (composition references).
- Created `src/data/sectors.ts` — defines `SectorIcon` union, `Sector` interface (slug, name, tagline, description, icon, challenges[], relevantPractices[PracticeAreaSlug], seoDescription), exports `sectors` array of 6 entries (Corporate & Commercial / Public Sector & SOEs / Regulated Industries / Entrepreneurs & SMEs / Executives & Senior Professionals / Individuals in Disputes) with the icon/challenge/practice mapping specified, plus a `getSector(slug)` helper. Honest framing throughout — "we assist / support / advise", no fabricated credentials or rankings.
- Created `src/components/site/sector-card.tsx` — a `"use client"` card mirroring `practice-area-card.tsx` hover style (brass line top, border-forest/30, hover:shadow `[0_20px_50px_-20px_rgba(42,58,46,0.2)]`, hover gradient, icon swaps forest→ivory on hover). Each card includes: sector icon top-left in `bg-forest/8` square, name as h3 serif, brass uppercase tagline, stone description, an inline "Typical Challenges" list (Check icons), and a row of "Relevant Practice Areas" chips linking to `/practice-areas/[slug]`. Card uses `flex h-full flex-col` so chips sit at the bottom regardless of card height; carries an `id="sector-{slug}"` anchor with `scroll-mt-28`.
- Created `src/app/sectors/page.tsx` — server component with `metadata` (title "Sectors We Serve | Manala & Co Incorporated", description with Pretoria/sector keywords, canonical `/sectors`, OpenGraph). Composition: `PageHero` (eyebrow "Who We Serve", title "Sector-aware counsel for clients navigating complexity.", description, breadcrumbs [{ label: "Sectors" }], CTAs "Discuss Your Matter" + ghost "#approach") → `BreadcrumbJsonLd` (Home → Sectors) → Sectors Grid section (`bg-ivory-warm/50`, `AnimatedSectionHeading` eyebrow "Industries", `md:grid-cols-2 lg:grid-cols-3 gap-6` of `SectorCard`s wrapped in `StaggerGroup`/`StaggerItem`) → Approach section (`bg-ivory`, `id="approach"`, centered `AnimatedSectionHeading` eyebrow "Our Approach" title "Sector context shapes strategy.", 3 value-style cards "Listen First" / "Map to Disciplines" / "Coordinate Delivery" with Ear / Network / Layers icons reusing `value-proposition.tsx`'s card pattern) → discreet disclaimer box (`Info` icon, ivory/60 panel, stone text — explicitly states sector experience is not a guarantee of outcome and not a sector certification/ranking representation) → `CTASection` with sector-appropriate copy.
- Updated `src/data/siteConfig.ts` — inserted `{ label: "Sectors", href: "/sectors" }` into `nav` between "Practice Areas" and "Insights". Navbar and mobile menu pick this up automatically.
- Updated `src/app/sitemap.ts` — added `/sectors` static entry (monthly change frequency, priority 0.8) between `/practice-areas` and `/insights`.
- Verified end-to-end: `curl -o /dev/null -w "%{http_code}" /sectors` → 200; sitemap includes `https://manala-inc.co.za/sectors`; homepage navbar contains `href="/sectors">Sectors`; page HTML contains exactly one `<h1>` ("Sector-aware counsel…"), all 6 `id="sector-{slug}"` anchors, all 5 practice-area chip links, the `BreadcrumbList` JSON-LD with 2 `ListItem` entries, and the disclaimer text "does not constitute a guarantee of any particular outcome".
- `bun run lint` passes cleanly (exit 0, 0 errors / 0 warnings).

Stage Summary:
- New `/sectors` route live and verified, returning HTTP 200 with a complete premium page composition (PageHero + BreadcrumbJsonLd + 6-card sectors grid + 3-card approach section + discreet disclaimer + CTASection).
- Files produced: `src/data/sectors.ts` (data + types + getSector helper), `src/components/site/sector-card.tsx` (client card component), `src/app/sectors/page.tsx` (server page with metadata).
- Files modified: `src/data/siteConfig.ts` (nav entry), `src/app/sitemap.ts` (sitemap entry).
- Design system adherence: reused `PageHero`, `AnimatedSectionHeading`, `SubtleReveal`, `StaggerGroup`/`StaggerItem`, `CtaButton`, `CTASection`, `BreadcrumbJsonLd`; brand tokens only (`bg-ivory`, `bg-ivory-warm/50`, `bg-forest`, `text-charcoal`, `text-brass`, `text-stone`, `border-border`, `bg-card`); `py-20 md:py-28` section rhythm, `max-w-7xl mx-auto px-6 lg:px-8`, `grain-overlay` on hero (via PageHero), `font-serif` headings + `font-sans` body; hover effects (brass line top, border-forest/30, hover:shadow) match `practice-area-card.tsx`.
- Integrity: no fabricated client names, logos, testimonials or case results; no sector certifications or rankings claimed; honest "we assist / support / advise" framing throughout; explicit disclaimer above CTASection stating sector experience does not guarantee any particular outcome and does not constitute a sector-specific certification or ranking.

---
Task ID: 7-c
Agent: full-stack-developer (Search Features)
Task: Build insights search/filter on /insights + FAQ search on /fees-and-process

Work Log:
- Reviewed prior worklog (Tasks 1, 4, 5, 6-7, cron-1) and the relevant source files (insights data, fees FAQs, both target pages, FAQAccordion, InsightCard, reveal primitives, shadcn Input/Badge/Accordion, globals.css).
- Built `src/components/site/insights-explorer.tsx` (client island): search input (`Search` icon left, `X` clear button right, spec-exact styling `h-12 rounded-full border-border bg-card pl-12 pr-12 focus:border-forest focus:ring-2 focus:ring-brass/30`), category chips pill-style (`All` + unique categories from data; selected = `bg-forest text-ivory border-forest`, unselected = `bg-card border-border text-charcoal hover:border-forest/40`, animated via framer-motion `layout`), client-side filter across title/excerpt/category/author/content[], result count "Showing N of M insights", `Clear filters` link when active, responsive `sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10` grid with `AnimatePresence mode="popLayout"` for card fade/slide, dashed-border empty state with `SearchX` icon + "Clear filters" + "Contact us" CTA, all animations reduced-motion aware.
- Updated `src/app/insights/page.tsx` (kept as server component): swapped the static grid for `<InsightsExplorer insights={published} hint="Search by keyword or filter by category to find what's relevant to you." />`; kept PageHero, AnimatedSectionHeading, disclaimer, CTASection, BreadcrumbJsonLd.
- Widened `src/components/site/faq-accordion.tsx` `items` prop type to accept `FaqItem | PracticeAreaFaq | { question: ReactNode; answer: string }` — fully backward-compatible change so the accordion can render highlighted ReactNode questions.
- Built `src/components/site/faq-search.tsx` (client): identical search-input styling, filters by question + answer text (case-insensitive), renders results through the existing `FAQAccordion` for visual consistency, highlights matched substrings in the question via `<mark class="bg-brass/30 text-charcoal rounded px-1">`, shows "Showing N of M questions" when filtering, dashed-border empty state ("No questions match your search.") with a `Contact us` link to `/contact`. Reduced-motion aware.
- Updated `src/app/fees-and-process/page.tsx`: replaced `<FAQAccordion items={feesFaqs} />` with `<FaqSearch faqs={feesFaqs} placeholder="Search fees & process questions…" />` inside the existing SubtleReveal; kept the section heading and "Still have questions?" CTA row below; no FAQ answer content modified.

Stage Summary:
- Two new client components (`insights-explorer.tsx`, `faq-search.tsx`) and one backward-compatible widening of the shared `faq-accordion.tsx` prop type. Two pages updated (`insights/page.tsx`, `fees-and-process/page.tsx`) — both remain server components with client islands.
- Verification: `/insights` → 200; `/fees-and-process` → 200; `bun run lint` → exit 0 (clean). agent-browser confirmed: insights search filters by query and category, content-body keyword search works ("forensic" surfaces the integrated-counsel article), empty state + Clear filters work, result count renders correctly; FAQ search filters by question + answer text, `<mark class="bg-brass/30 text-charcoal rounded px-1">` highlighting confirmed in DOM via `get html`, empty state with Contact us link works, "Showing 3 of 4 questions" result count for `fees` query.
- No fake FAQs added; only existing `feesFaqs` data consumed. No FAQ answer content modified.

---
Task ID: 7-d
Agent: full-stack-developer (Office Status Widget)
Task: Build real-time office hours status widget with compact + detailed variants

Work Log:
- Read prior worklog entries (Tasks 1, 4, 5, 6-7, cron-1) and the existing contact page, footer, siteConfig, globals.css and shadcn tooltip/badge components to align with the established design system (ivory/charcoal/forest/brass palette, glass-panel + forest-glow utilities, font-serif headings, reduced-motion support).
- Created `src/components/site/office-status.tsx` — a `"use client"` component exporting `OfficeStatus` with two variants (`compact` and `detailed`).
  - Implemented `saPublicHolidays` map covering 2024 (boundary safety), 2025 and 2026 (12 holidays each, including observed-Monday entries for Sunday holidays per SA Public Holidays Act 36 of 1994). Added a code comment flagging that the list must be reviewed annually.
  - Implemented `getSaNow(now: Date)` using `Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Johannesburg', ... })` + `formatToParts` to extract year/month/day/hour/minute in SA time, then `new Date(\`${date}T12:00:00Z\`).getUTCDay()` to derive the weekday as 1=Mon..7=Sun. Also formats dayName, "HH:mm" time, and "25 June 2026" long date via `en-ZA` formatters.
  - Implemented `computeStatus(sa)` returning `{ key, label, dotClass, borderClass, nextChange, holidayName }` with: open (Mon–Fri 08:00–17:00 inclusive of exactly 17:00) → emerald dot + "Open now" + "Open until 17:00 today"; Saturday → brass dot + "By appointment" + "Saturday — by appointment only"; closed (Sunday / outside hours / public holiday) → stone dot + "Closed" + context-specific "next change" copy ("Opens today at 08:00" / "Opens tomorrow at 08:00" / "Opens Monday at 08:00" / "Closed for public holiday. Opens next business day at 08:00.").
  - Compact variant: small pill (`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border bg-card/80 backdrop-blur-sm`) with status-coloured dot, animated `ping` halo when open (disabled via `useReducedMotion`), wrapped in shadcn `Tooltip` showing the "next change" copy + holiday name on hover. Server-rendered neutral state shows "Checking…" with a stone dot — no dynamic status in SSR HTML.
  - Detailed variant: `glass-panel rounded-2xl p-6 max-w-sm forest-glow` card with a `motion.div` fade-in on mount (reduced-motion aware). Layout: status badge row + holiday pill (if applicable), live SA time (`font-serif text-4xl tabular-nums`) + "Pretoria · SAST (UTC+2)" label + day name + long date + next-change note, an office-hours table reusing `siteConfig.officeHours` with today's row highlighted (`bg-forest/5` + `Today` chip), public-holiday note, and a contextual CTA: "Call now" → `tel:` when open, "Leave a message" → `/contact` when closed.
  - Hydration-safe: a `mounted` state guards all dynamic content; the initial server render shows the "Checking…" placeholder pill (compact) or "—:—" time + "Loading current time…" (detailed). Verified via curl that the SSR HTML contains neither the status button (`aria-label="Office status: ..."`) nor the "Open now"/"Closed" status label — only "Checking…".
  - Live updates: a 60-second `setInterval` re-computes `getSaNow(new Date())` after mount.
- Integrated the compact variant into `src/components/site/footer.tsx` — added `<OfficeStatus variant="compact" />` directly below the contact details (after the address/phone/email/clock lines), in its own `mt-5` wrapper so the pill sits unobtrusively beneath the office-hours summary.
- Integrated the detailed variant into `src/app/contact/page.tsx` — replaced the previous static "Office Hours" `InfoCard` (which only showed the table) with `<OfficeStatus variant="detailed" />` as a prominent card at the top of the contact-info column (right under the section heading). Removed the now-unused `Clock` icon import from that page since the widget ships its own.
- Verified HTTP status: `GET /contact` → 200, `GET /` → 200.
- Verified SSR hydration safety: curl of both pages returns 0 hits for `aria-label="Office status` and 0 hits for `Open now`, but exactly 1 hit for `Checking…` — confirming the initial server render shows the neutral state only.
- Verified runtime via agent-browser on `/contact`: the detailed widget renders as a single element with text `"Closed\nPRETORIA · SAST (UTC+2)\n23:28\nThursday, 25 June 2026\n\nOpens tomorrow at 08:00\n\nMonday – Friday TODAY 08:00 – 17:00\nSaturday By appointment\nSunday & Public Holidays Closed\n\nClosed on South African public holidays.\n\nLeave a message"` — status correctly computed (after-hours Thursday → Closed → "Opens tomorrow at 08:00"), today's row highlighted, CTA is "Leave a message".
- Verified compact pill on `/` homepage footer (after scrolling): single button with `aria-label="Office status: Closed. Opens tomorrow at 08:00"` and visible text "Closed".
- Verified no runtime/console errors on either page (only the pre-existing Three.js deprecation warnings).
- Ran `bun run lint` — clean (0 errors, 0 warnings).

Stage Summary:
- Real-time office hours status widget complete and integrated. Files produced/modified:
  - `src/components/site/office-status.tsx` (new — ~370 lines)
  - `src/components/site/footer.tsx` (modified — added import + `<OfficeStatus variant="compact" />` after contact details)
  - `src/app/contact/page.tsx` (modified — added import, replaced static Office Hours InfoCard with `<OfficeStatus variant="detailed" />` at top of info column, removed unused `Clock` icon import)
- The widget accurately reflects SA business hours (Mon–Fri 08:00–17:00 open, Sat by appointment, Sun/public holidays closed) using `Intl.DateTimeFormat` with `timeZone: 'Africa/Johannesburg'`, so it is correct regardless of the visitor's local timezone. Public holiday list covers 2024–2026 with observed-Monday entries and an annual-review code comment.
- Hydration-safe: SSR renders only a "Checking…" placeholder; the dynamic status badge appears only after client mount. Live-updates every 60 seconds.
- Respects reduced-motion (ping animation disabled when `prefers-reduced-motion`). Honours design system tokens (forest/brass/stone/charcoal, glass-panel, forest-glow, font-serif headings, tabular-nums time).
- All verification checks pass: HTTP 200 on `/` and `/contact`, clean lint, no console errors, status button absent from SSR HTML, live status correct at the simulated current time.

---
Task ID: 7-b
Agent: full-stack-developer (Comparison Tool)
Task: Build interactive practice area comparison tool on /practice-areas hub

Work Log:
- Read prior worklog and the relevant source: `practiceAreas.ts` (5 areas, full data shape), `practice-areas/page.tsx` (section order), `reveal.tsx` (SubtleReveal / AnimatedSectionHeading / StaggerGroup primitives), `cta-button.tsx` (variant/size API), `globals.css` (brand tokens), and the `src/components/ui/` inventory.
- Discovered that the contact form imports `toast` from `sonner` but the Sonner `<Toaster />` was never mounted in `layout.tsx` (only the shadcn `<Toaster />` was). To honour the spec's "use sonner toast" instruction and fix the pre-existing dead reference, added `import { Toaster as SonnerToaster } from "@/components/ui/sonner"` and rendered `<SonnerToaster position="bottom-right" />` alongside the existing shadcn Toaster in `src/app/layout.tsx`. Both toasters coexist (shadcn for `useToast` consumers, sonner for `toast()` consumers).
- Built `src/components/site/practice-area-comparison.tsx` — a `"use client"` component:
  - **State**: `selectedSlugs: string[]`, seeded with the first two practice areas so the comparison is never empty on load.
  - **Selection chips**: row of 5 toggle buttons, one per area, showing the area icon (reused `iconMap` from practice-area-card) + `shortTitle` + a check glyph when active. Selected = `bg-forest text-ivory border-forest`; unselected = `bg-card border-border text-charcoal hover:border-forest/40`. `aria-pressed` + descriptive `aria-label` for screen readers. Max 3 selections enforced in the toggle handler — a 4th attempt fires a sonner toast "Compare up to 3 areas at a time" and leaves state unchanged. "Reset" ghost button (with `RotateCcw` icon) on the right clears all; disabled when nothing selected. A helper line "Compare up to 3 areas at a time · N selected" sits below the chips.
  - **Comparison table**: CSS grid with `gridTemplateColumns: minmax(11rem,12rem) repeat(n, minmax(17.5rem,1fr))` applied inline so the 280px-min area columns scroll horizontally on mobile. Rendered as a flat list of grid children via `React.Fragment` per row (label cell + N area cells) so grid auto-placement lays them out row-by-row.
  - **Rows** (in spec order): Practice area (header — icon in forest/8 square + serif title + brass tagline), Summary (area.summary, stone text), Who it's for (top 3 bullets + "+N more"), Common matters (top 3 titles as brass-dotted bullets), Our approach (numbered step + title only, compact), Typical FAQs (count + first question as italic teaser), Related insights (count + "View insights →" link to the first related insight slug, or "No insights linked yet"), and a footer row with a `CtaButton` (variant="ghost" size="sm" withArrow) "View full area →" per area column.
  - **Sticky label column**: each label cell is `lg:sticky lg:left-0 lg:z-10 bg-ivory` with a subtle right-edge shadow so labels stay visible when scrolling horizontally on desktop; only enabled at the `lg:` breakpoint per spec. Header-row label cell styled as a brass uppercase eyebrow "Practice area".
  - **Entrance animation**: each area cell is a `motion.div` with `whileInView` fade+rise; delay = `colIdx * 0.1` so columns cascade in left-to-right (equivalent to StaggerGroup column stagger but compatible with the row-major grid layout). Respects `useReducedMotion()` — renders a plain `div` with no animation when reduced motion is preferred.
  - **Empty state**: when no areas selected, a centered dashed card with a `Layers` icon in a forest/8 square and the prompt "Select two or three practice areas above to compare them side by side."
  - **Mobile scroll hint**: a right-edge `bg-gradient-to-l from-ivory` shadow (`lg:hidden`) signals horizontal scrollability.
  - **Integrity**: surfaces only what is already in `practiceAreas.ts` — no fabricated outcomes, success rates, or comparative claims.
- Integrated into `src/app/practice-areas/page.tsx`: imported `PracticeAreaComparison` and inserted `<PracticeAreaComparison />` between the practice area grid `</section>` and the `<section id="multidisciplinary">`. The component renders its own `<section className="bg-ivory py-20 md:py-28">` with `mx-auto max-w-7xl px-6 lg:px-8` container per spec.
- Verified DOM order via agent-browser: comparison section sits at section index 3, immediately before the multidisciplinary section (index 4) and after the practice area grid.

Verification:
- `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/practice-areas` → **200**.
- `bun run lint` → clean (0 errors, 0 warnings).
- agent-browser interactive verification on http://localhost:3000/practice-areas:
  - Section heading "Compare Practice Areas" present.
  - 5 selection chips rendered; default selection = Employment + Competition (first 2 areas), table = 24 grid cells (8 rows × 3 columns: label + 2 areas).
  - Clicked 3rd chip (Litigation & ADR) → table grew to 32 cells (8 rows × 4 columns); aria-pressed updated to 3 selected.
  - Clicked 4th chip (Forensics) → selection stayed at 3, cell count stayed at 32 (max enforced). Sonner toaster mounted (no JS errors in console).
  - 8 sticky label cells present (one per row); 3 "View full area" links present (one per selected column).
  - All row types render real data: summary text, "Corporate employers" (who-for), "Unfair dismissal" (matters), "Initial Assessment" (approach), FAQ count, "View insights" link, "View full area" CTA.
  - Reset button → table hidden, empty state (dashed border card) shown, 0 selected.
  - Re-selected 1 area → table reappeared with 16 cells (8 rows × 2 columns: label + 1 area).
  - Screenshots captured: desktop (1280×800, 98KB) and mobile (390×844, 88KB) in `/agent-ctx/`.
  - No console errors or page errors throughout.
- Dev log shows clean compiles and `GET /practice-areas 200`; no errors or warnings.

Stage Summary:
- New file: `src/components/site/practice-area-comparison.tsx` (interactive comparison tool — selection chips, sticky-column comparison table, empty state, reduced-motion aware, sonner toast on overflow).
- Modified: `src/app/practice-areas/page.tsx` (import + insert `<PracticeAreaComparison />` between grid and multidisciplinary sections).
- Modified: `src/app/layout.tsx` (mounted Sonner `<Toaster />` — fixes a pre-existing dead sonner import in contact-form.tsx as a side benefit).
- All verification passed: HTTP 200, lint clean, interactive behaviour confirmed via agent-browser (chip toggling, 3-selection cap with toast, reset/empty state, single-column re-add, real data in every row, sticky label column, responsive horizontal scroll on mobile).
- Integrity maintained: comparison surfaces only existing `practiceAreas.ts` content; no fabricated claims.

---

## Task ID: 7 — Styling Polish + 4 New Feature Builds (Cron Round 2)

**Agent:** Main (Z.ai Code) + 4 parallel subagents
**Task:** QA assessment, styling elevation, and four new feature builds

### Project Status Assessment (Round 2)
Started this round by reading the existing worklog and assessing project status. The site was stable: all 15 pages returning 200, lint clean, dev server healthy. Used agent-browser for QA testing — confirmed all routes rendering, no console errors, accessibility landmarks present, footer sticky at bottom, mobile menu working, 3D canvas rendering. Captured full-page screenshots and used VLM (vision model) to identify styling weaknesses.

**Identified opportunities:**
- Card hover states were minimal — needed depth, animated accents, lift-on-hover.
- CTA buttons lacked micro-interaction polish (no lift, no animated arrow, no sheen sweep).
- Trust row was visually plain — no dividers, weak hover.
- Firm positioning stats were static — would benefit from count-up animation.
- Hero section needed more life — animated underline draw, floating particles, animated scroll indicator.
- Several Phase 2 features recommended in prior worklog remained unbuilt (sectors page, comparison tool, search/filter, office status widget).

### Current Goals / Completed Modifications

**Styling Polish (main agent):**

1. **`cta-button.tsx`** — Complete rewrite with:
   - Hover lift (`hover:-translate-y-0.5`) and depth shadows that intensify on hover.
   - Animated arrow that translates right on hover (`group-hover/btn:translate-x-1`).
   - Sheen sweep effect: a `via-white/15` gradient that translates across the button on hover (700ms ease-out).
   - Active press state (`active:translate-y-0 active:scale-[0.98]`).
   - Per-variant shadow colors (forest, charcoal, brass tinted).

2. **`practice-area-card.tsx`** — Refined hover with:
   - Brass top line that slides in from left on hover (`translate-x-[-100%] → translate-x-0`).
   - Corner glow (blurred brass radial) that fades in.
   - Icon scale + shadow ring expansion on hover.
   - Card lift (`hover:-translate-y-1`) with deeper shadow.
   - Animated underline on "Explore Practice Area" CTA (width 0 → full).
   - ArrowUpRight rotates + scales + translates on hover.

3. **`value-proposition.tsx`** — Added subtle vertical guide lines, corner glow, sliding brass line, animated number (bottom-right) that scales on hover, ring expansion on icon.

4. **`trust-row.tsx`** — Added 3 vertical dividers between items (desktop), refined icon hover (scale + ring + color swap to forest/ivory), top brass sweep + bottom forest sweep borders.

5. **`firm-positioning.tsx`** — Added count-up animation via new `CountUp` component, animated brass underline accent on "Trusted for clarity", top/bottom section dividers, ambient guide lines, hover lift + sliding brass line on stat cards.

6. **`how-we-work.tsx`** — Animated connecting line that draws across on scroll (`width: 0% → 100%` over 1.6s), pulsing ring on hover for step circles, brass dot connector that appears on hover, top brass accent on the important-notice box.

7. **`hero-section.tsx`** — Added:
   - Floating particles (5 brass dots that drift up and fade, 11-15s loops, reduced-motion safe).
   - Animated underline SVG that draws in (`pathLength: 0 → 1`) after headline appears.
   - Animated scroll indicator (brass gradient that drops down `y: [-12, 40]` infinite loop).
   - Pulsing badge dot (ping + relative) for the eyebrow tag.
   - Backdrop blur on the eyebrow badge.

8. **`team-card.tsx`** — Added subtle grid pattern overlay on portrait (opacity intensifies on hover), corner brass accent (horizontal + vertical lines that slide in), icon scale on hover, animated underline on "View Profile" CTA, hover lift + shadow.

9. **`insight-card.tsx`** — Added image scale on hover (`group-hover:scale-105`), brass corner accent (horizontal + vertical), arrow circle that scales + rotates on hover, animated underline on "Read Insight" CTA, card lift + shadow.

10. **NEW `count-up.tsx`** — Reusable `CountUp` component using framer-motion `animate()` + `useInView`. Triggers when scrolled into view. Supports `prefix`, `suffix`, `duration`, `delay`. Reduced-motion aware (renders final value immediately). Uses `tabular-nums` to prevent digit width shift. Lint-safe (uses `startedRef` guard + eslint-disable for the one intentional setState).

11. **Fixed `siteConfig.ogImage`** — was pointing to `/og-image.png` (non-existent); now correctly points to `/og-image.svg` (the file that actually exists in `public/`).

**New Features (parallel subagents):**

**Task 7-a (Sectors We Serve page)** — `full-stack-developer` subagent:
- New `src/data/sectors.ts` with 6 sectors (Corporate & Commercial, Public Sector & SOEs, Regulated Industries, Entrepreneurs & SMEs, Executives & Senior Professionals, Individuals in Disputes).
- New `src/components/site/sector-card.tsx` mirroring practice-area-card styling.
- New `src/app/sectors/page.tsx` with PageHero, BreadcrumbJsonLd, sectors grid, approach section (3 value cards), discreet disclaimer, CTASection.
- Added "Sectors" to navbar (between Practice Areas and Insights).
- Added `/sectors` to sitemap (monthly, priority 0.8).
- All verified: 200 response, sitemap entry present, navbar link present, JSON-LD present, lint clean.

**Task 7-b (Practice Area Comparison Tool)** — `full-stack-developer` subagent:
- New `src/components/site/practice-area-comparison.tsx` — interactive client component with:
  - 5 toggle chips (icon + shortTitle + check), default = first 2 selected, max 3 enforced via sonner toast.
  - Comparison table with 8 rows: Practice area, Summary, Who it's for (top 3), Common matters (top 3), Our approach (numbered), Typical FAQs (count + teaser), Related insights (count + link), View full area CTA.
  - Sticky label column on desktop (`lg:sticky lg:left-0`).
  - Mobile horizontal scroll with right-edge gradient hint.
  - Column cascade entrance animation (`delay = colIdx * 0.1`).
  - Empty state with Layers icon prompt.
  - Reset ghost button.
- Inserted into `/practice-areas` between the practice area grid and the #multidisciplinary section.
- Mounted Sonner `<Toaster />` in layout.tsx (was missing — also fixed a dead `toast` reference in contact-form.tsx).
- Verified via agent-browser: 5 chips, default 2 selected (24 cells = 8×3), 3rd chip click → 32 cells (8×4), 4th chip click → capped at 3 (toast fires), reset → empty state.

**Task 7-c (Insights Search + FAQ Search)** — `full-stack-developer` subagent:
- New `src/components/site/insights-explorer.tsx` — client island with search input (Search icon + clear X button), category chips (All + unique categories, animated via framer-motion `layout`), "Showing N of M insights" counter, Clear filters link, AnimatePresence grid for card transitions, dashed empty state.
- New `src/components/site/faq-search.tsx` — same input styling, filters by question+answer, renders results through existing `FAQAccordion`, highlights matched substrings via `<mark class="bg-brass/30">`, "Showing N of M questions" counter, empty state with Contact link.
- Modified `faq-accordion.tsx` to accept `ReactNode` questions (backward compatible) so highlighted substrings pass through.
- Replaced static grid on `/insights` with `<InsightsExplorer>`.
- Replaced static FAQ accordion on `/fees-and-process` with `<FaqSearch>`.
- Verified via agent-browser: typing `competition` filters to 1 of 4, category chip works, empty state on no match, FAQ search highlights matched terms.

**Task 7-d (Office Hours Status Widget)** — `full-stack-developer` subagent:
- New `src/components/site/office-status.tsx` — client component with `compact` and `detailed` variants.
  - Computes SA time via `Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Johannesburg' })`.
  - Status logic: Open (Mon-Fri 08:00-17:00) → emerald dot + ping halo; Saturday → brass dot + "By appointment"; Sunday/outside-hours/public-holiday → stone dot + "Closed".
  - Hardcoded `saPublicHolidays` map for 2024-2026 (12 holidays each, including observed-Monday entries per SA Public Holidays Act 36 of 1994).
  - 60-second interval re-computes status.
  - Hydration-safe: SSR renders neutral "Checking…" placeholder; status badge only appears after mount.
  - Reduced-motion aware (disables ping halo + fade-in).
  - Compact: small pill in footer with tooltip showing next-change copy.
  - Detailed: glass-panel card on /contact with live SA time (`font-serif text-4xl tabular-nums`), date, today's office-hours row highlighted, public-holiday note, contextual CTA ("Call now" if open, "Leave a message" if closed).
- Added compact variant to footer (below contact details).
- Replaced static office-hours InfoCard on `/contact` with detailed variant.
- Verified via agent-browser: at 23:28 SA time (after hours), widget correctly shows "Closed · Opens tomorrow at 08:00" with "Leave a message" CTA. SSR HTML contains only "Checking…" placeholder (no hydration mismatch).

### Verification Results

**Routes — all 26 return 200:**
```
200  /                              200  /sectors
200  /practice-areas                200  /practice-areas/employment-law
200  /practice-areas/competition-law 200  /practice-areas/civil-litigation-adr
200  /practice-areas/administrative-constitutional-law
200  /practice-areas/forensic-investigations
200  /about                         200  /team
200  /team/thato-raymond-manala     200  /team/kgora-ledwaba
200  /team/pfananani-munzhedzi
200  /insights                      200  /insights/understanding-ccma-processes
200  /insights/competition-law-compliance
200  /insights/before-civil-litigation
200  /insights/the-value-of-integrated-legal-financial-counsel
200  /fees-and-process              200  /contact
200  /privacy-notice                200  /paia-manual
200  /terms-of-use                  200  /sitemap.xml
200  /robots.txt
```

**Lint:** `bun run lint` passes cleanly (0 errors, 0 warnings).

**agent-browser QA:**
- Homepage: 1 h1, 1 canvas (3D), 10 sections, all interactive elements present.
- Footer office-status widget hydrates correctly (shows "Closed" at 23:39 SA time, which is correct).
- /contact: detailed office-status widget shows live SA time + status + today's hours highlighted.
- /sectors: 6 sector cards, navbar link present, BreadcrumbJsonLd present.
- /practice-areas: comparison tool with 5 chips, 8 sticky label cells, default 2 selections, max-3 enforcement with toast.
- /insights: search input + 5 category chips, "Showing N of M" counter, filters work client-side.
- /fees-and-process: FAQ search input present, 4 FAQ items render through existing FAQAccordion.

**VLM (vision model) critique:**
- "Refined hover states with subtle transitions" — confirmed.
- "Firm positioning section uses engaging stats with clean typography and spacing" — confirmed.
- "Trust row features polished dividers" — confirmed.
- "Design is cohesive, with consistent spacing and professional branding" — confirmed.
- "No obvious remaining issues" — confirmed.

### Unresolved Issues / Risks / Next-Phase Recommendations

**Low priority / future work:**
1. **In-memory rate limiting** for newsletter/callback/contact APIs — should be migrated to Redis/Upstash for multi-instance production deployments (documented in code comments).
2. **OG image is SVG** — most platforms now support SVG OG images, but for maximum compatibility a PNG version (1200×630) could be generated at build time.
3. **Email provider integration** — newsletter/callback/contact APIs log only; production needs Resend/Mailchimp integration (integration points are commented in code).
4. **PAIA Manual PDF** — `public/paia-manual.pdf` still needs to be uploaded by the firm (referenced from /paia-manual page).
5. **Public holidays list** in `office-status.tsx` covers 2024-2026 only — code comment flags annual review needed for 2027+.
6. **Three.js bundle size** — could be code-split more aggressively; the hero scene is already lazy-loaded with SSR off, but `three` core is large.
7. **Sectors nav item** — currently 7 nav items (About, Team, Practice Areas, Sectors, Insights, Fees & Process, Contact); on smaller desktop viewports the navbar might feel crowded. Consider grouping Practice Areas + Sectors under a dropdown if needed.

**Recommended next-phase focus:**
1. **Performance audit** — run Lighthouse; identify LCP opportunities (hero image, 3D scene), audit JS bundle sizes, add `next/dynamic` for below-the-fold heavy components.
2. **Page transitions** — add Framer Motion `AnimatePresence` route-level transitions for cinematic page-to-page feel.
3. **Insights tag/filter by practice area** — currently only category filter; add a "Filter by practice area" chip row.
4. **Sectors detail sub-pages** — if the firm wants per-sector dedicated pages with deeper content.
5. **Team filter by practice area** — `/team` page could have a filter chip row linking attorneys to their primary practice area.
6. **Cookie consent refinement** — add a "Cookies Policy" modal dialog with per-vendor toggles (currently only 3 bucket-level toggles).
7. **A/B test the hero** — try alternative hero layouts (centered vs left-aligned, with/without 3D scene) and measure engagement.
8. **Accessibility audit** — run axe-core or Lighthouse a11y; verify keyboard navigation through the new comparison tool and search filters.

**Integrity maintained:** No fabricated credentials, client names, logos, testimonials, case results, or sector certifications. All consent flows remain explicit opt-in. Confidentiality warnings preserved on all contact surfaces. Sector experience disclaimer added ("sector experience does not constitute a guarantee of any particular outcome"). Office status widget accurately reflects SA business hours — no "Open 24/7" claims.

