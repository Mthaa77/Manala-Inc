# Manala & Co Incorporated — Website

A production-grade, ultra-premium marketing website for **Manala & Co
Incorporated**, a majority black-owned multidisciplinary law firm based in
Menlyn Maine, Pretoria.

Built with **Next.js 16 (App Router)**, **TypeScript 5**, **Tailwind CSS 4**
and **shadcn/ui**. The site presents the firm&rsquo;s practice areas, team,
insights, fees & process and contact details, alongside full legal pages
(Privacy Notice, PAIA Manual, Terms of Use) and SEO infrastructure.

---

## Tech Stack

| Concern              | Library / Tool                                  |
| -------------------- | ----------------------------------------------- |
| Framework            | Next.js 16 (App Router, RSC)                    |
| Language             | TypeScript 5                                    |
| Styling              | Tailwind CSS 4 + shadcn/ui (New York)           |
| Fonts                | Playfair Display (serif), Inter (sans)          |
| Animation            | Framer Motion                                   |
| 3D (hero)            | React Three Fiber + drei + three.js             |
| Forms                | React Hook Form + Zod                           |
| Toasts               | sonner                                          |
| ORM (optional)       | Prisma (SQLite client)                          |
| Auth (optional)      | NextAuth.js v4                                  |
| State (client)       | Zustand                                         |
| Server state         | TanStack Query                                  |
| Runtime              | Bun                                             |

---

## Getting Started

```bash
# 1. Install dependencies
bun install

# 2. (Optional) configure environment variables
cp .env.example .env.local
#   then edit .env.local with your Resend / contact email settings

# 3. Run the dev server (port 3000)
bun run dev
```

The site will be available at <http://localhost:3000>. In the cloud sandbox,
preview via the Preview Panel — do not visit `localhost` URLs directly.

### Useful Scripts

| Script              | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `bun run dev`       | Start the Next.js dev server on port 3000     |
| `bun run lint`      | Run ESLint (Next.js + project rules)          |
| `bun run db:push`   | Push the Prisma schema to the local DB        |
| `bun run build`     | Production build (do not run in dev sandbox)  |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, navbar, footer, toaster
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Tailwind theme + design tokens + utilities
│   ├── sitemap.ts              # SEO sitemap
│   ├── robots.ts               # SEO robots
│   ├── contact/                # Contact page + form
│   ├── privacy-notice/         # Privacy Notice (POPIA)
│   ├── paia-manual/            # PAIA Manual
│   ├── terms-of-use/           # Terms of Use
│   └── api/
│       └── contact/route.ts    # Contact form API (validation + rate limit)
├── components/
│   ├── site/                   # Reusable site components
│   │   ├── page-hero.tsx
│   │   ├── cta-button.tsx
│   │   ├── cta-section.tsx
│   │   ├── reveal.tsx          # SubtleReveal, AnimatedSectionHeading
│   │   ├── contact-form.tsx    # Client form (RHF + Zod)
│   │   ├── legal-layout.tsx    # Legal page section + TOC primitives
│   │   ├── legal-notice-block.tsx
│   │   ├── navbar.tsx
│   │   ├── footer.tsx
│   │   └── ...
│   ├── home/                   # Homepage-specific sections
│   ├── three/                  # R3F cinematic hero scene
│   └── ui/                     # shadcn/ui component library
├── data/                       # Content data (single source of truth)
│   ├── siteConfig.ts           # Firm contact details, nav, legal links
│   ├── practiceAreas.ts        # 5 practice areas with full content
│   ├── team.ts                 # Team members
│   ├── insights.ts             # Insight articles
│   └── faqs.ts
├── lib/
│   ├── utils.ts                # cn() class merge helper
│   ├── db.ts                   # Prisma client (optional)
│   └── validations.ts          # Shared Zod schemas (contactFormSchema)
└── hooks/                      # React hooks
```

---

## Where to Add Content

All editable website content lives in **`src/data/`**. Update the relevant
file and the site will reflect the changes — no code changes required for
most edits.

| File                     | What to Edit                                              |
| ------------------------ | -------------------------------------------------------- |
| `siteConfig.ts`          | Firm name, address, phone, email, office hours, social   |
| `practiceAreas.ts`       | Practice area copy, FAQs, approach steps, related insights |
| `team.ts`                | Team member bios, practice focus, qualifications, languages |
| `insights.ts`            | Insight articles                                          |
| `faqs.ts`                | General & fees FAQs                                       |

### ⚠️ Content the Firm MUST Add or Verify Before Launch

The following items contain placeholders or unverified information. They
**must** be confirmed by Manala &amp; Co Incorporated before the website is
published:

1. **Attorney credentials** (`src/data/team.ts`)
   - Legal Practice Council admission status for each team member
   - Academic qualifications (currently marked "Pending firm confirmation")
   - Courts of appearance and professional memberships
   - Languages spoken
   - Biographies and confirmed roles/titles
2. **PAIA Manual PDF** — place the finalised PDF at `public/paia-manual.pdf`.
   The download link on the `/paia-manual` page points to this path.
3. **Verified contact details** (`src/data/siteConfig.ts`)
   - Phone numbers (primary + secondary)
   - Email addresses (general + CEO)
   - Physical address
   - Information Officer name (currently "To be confirmed")
4. **Office photographs** — drop into `public/` and reference from team /
   about / contact pages.
5. **Social media links** (`src/data/siteConfig.ts`) — currently set to `#`.
   Confirm active LinkedIn / Facebook / Twitter / Instagram accounts before
   linking.
6. **Insight articles** — replace placeholder editorial content with the
   firm&rsquo;s own articles, or remove articles that are not approved.
7. **Practice area FAQs and copy** — review for accuracy against the
   firm&rsquo;s actual service offering.
8. **Fees & process content** — confirm fee structures, consultation
   arrangements and engagement terms.
9. **Cookie consent** — review the cookie policy text in the
   `CookieConsentBanner` component and confirm analytics / marketing
   providers.
10. **OG image** — replace `/public/og-image.png` with a branded Open Graph
    image (recommended 1200×630px).

---

## Contact Form

The contact form is a client component (`src/components/site/contact-form.tsx`)
that uses React Hook Form + Zod. It submits to `POST /api/contact`, which:

- Validates the body against the shared Zod schema (`src/lib/validations.ts`)
- Checks a hidden honeypot field (`company_website`) — silently succeeds if
  filled (bot trap)
- Rate-limits by IP (5 requests / 10 minutes) using an in-memory Map
- Logs the enquiry with redacted sensitive data
- Returns `{ success, message }` (and `{ errors }` on validation failure)

### Email Delivery (Production)

The API route is wired for **Resend** (or any similar transactional email
provider). To enable:

1. Set `RESEND_API_KEY` and `CONTACT_EMAIL_TO` in `.env.local` (or your
   hosting provider&rsquo;s environment variables).
2. Install Resend: `bun add resend`
3. Uncomment the Resend integration block in
   `src/app/api/contact/route.ts` (search for `Email delivery integration
   point`).

Without `RESEND_API_KEY`, submissions are accepted and logged to the server
console only — useful for development.

---

## SEO

- **Sitemap** is generated at `/sitemap.xml` from `src/app/sitemap.ts`. It
  enumerates all static pages, practice areas, team members and published
  insights.
- **Robots** is generated at `/robots.txt` from `src/app/robots.ts`. All
  public content is allowed; `/api/` is disallowed.
- Each page exports a `metadata` object with a title, description, canonical
  URL and Open Graph tags. The root layout defines `metadataBase`,
  `title.template`, default keywords, Twitter card and robots settings.
- `src/components/site/json-ld.tsx` emits structured data (JSON-LD) on the
  homepage.

---

## Deployment (Vercel)

This site is built for Vercel.

1. Push the repository to GitHub / GitLab / Bitbucket.
2. Import the project into Vercel.
3. Set the following environment variables in the Vercel project settings:
   - `RESEND_API_KEY` — your Resend API key
   - `CONTACT_EMAIL_TO` — e.g. `info@manala-inc.co.za`
   - `CONTACT_EMAIL_FROM` — e.g. `website@manala-inc.co.za`
   - `NEXT_PUBLIC_SITE_URL` — e.g. `https://manala-inc.co.za`
4. Deploy. Vercel will detect Next.js automatically and run `next build`.
5. Configure a custom domain (`manala-inc.co.za`) in Vercel.
6. Verify `https://manala-inc.co.za/sitemap.xml` and
   `https://manala-inc.co.za/robots.txt` are reachable.

**Note on rate limiting:** the in-memory rate limiter in
`src/app/api/contact/route.ts` resets on each cold start and is per-instance.
For production with multiple serverless instances, replace it with a
Redis-backed limiter (e.g. Upstash) before launch.

---

## Legal & Compliance Notes

This website is designed to support — not replace — the firm&rsquo;s
regulatory obligations. The following should be reviewed before launch:

### POPIA (Protection of Personal Information Act 4 of 2013)

- The `/privacy-notice` page sets out how the firm processes personal
  information.
- The Information Officer&rsquo;s details in `siteConfig.ts` must be
  confirmed (currently "To be confirmed").
- Cookie consent is implemented with three tiers (necessary / analytics /
  marketing). Analytics and marketing cookies require explicit opt-in.
- The contact form includes a privacy consent checkbox and a confidentiality
  warning advising against submission of privileged or sensitive material.
- The PAIA Section 51 manual must be finalised and uploaded to
  `public/paia-manual.pdf`.

### PAIA (Promotion of Access to Information Act 2 of 2000)

- The `/paia-manual` page summarises the manual and provides a download link.
- The full statutory manual must be drafted / approved and published as a PDF.

### Legal Practice Council (LPC)

- All attorneys referenced on the site must be admitted and in good standing
  with the LPC.
- Verify admission status, practising certificate details, and any
  professional disclosures required by LPC rules.
- The footer notes that the firm is "subject to the Legal Practice Council".

### General Disclaimers

- The footer and contact form prominently display the disclaimer: "Information
  on this website is for general information only and does not constitute
  legal advice. No attorney-client relationship arises from use of this
  website or submission of an enquiry."
- The `/terms-of-use` page sets out the full terms, including the
  no-attorney-client-relationship disclaimer, limitation of liability, and
  South African jurisdiction clauses.

---

## License

© Manala & Co Incorporated. All rights reserved.

Source code is proprietary to Manala & Co Incorporated. No part of this
codebase may be reproduced or distributed without the prior written consent
of the firm.
