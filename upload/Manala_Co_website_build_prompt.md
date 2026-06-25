# Manala & Co Incorporated — Premium Website Build Prompt
> Prepared by: Carter Digitals (Pty) Ltd — carterdigitals.co.za
> For: ProtoLead pitch / developer handoff
> Source data: Manala_Co_content_scrape.md (Phases 1 & 2)

---

## 1. BRIEF OVERVIEW

Build a multi-page, authoritative, conversion-aware website for **Manala & Co Incorporated**, a majority black-owned multidisciplinary law firm based in Menlyn Maine, Pretoria, led by CEO **Thato Raymond Manala**. The site must feel like **measured authority with commercial clarity** — serious enough for tribunal and High Court work, accessible enough for executives and owner-managed businesses evaluating their first call to a law firm. Think less "generic attorney brochure site," more "the digital presence of a firm that already has Special Tribunal and High Court matters on the public record, and is about to be taken a lot more seriously." The single most important differentiator to convey: **this is a real litigation firm with an integrated legal-and-financial offering, not a template site** — the current site undersells a genuinely credible practice.

**Non-negotiable constraint:** This is a regulated professional-services site. Every page must be written and built assuming Legal Practice Council (LPC) publicity rules, POPIA, PAIA, ECTA, and CPA apply. See Section 10 — this overrides normal "premium marketing" instincts in specific, listed ways.

---

## 2. TECH STACK

| Layer | Technology |
|---|---|
| Framework | Next.js 15+ (App Router, React Server Components) |
| Styling | Tailwind CSS with custom design tokens (below) |
| Animation | Framer Motion — restrained use only (see Section 3 motion principles) |
| Forms | React Hook Form + Zod validation |
| Fonts | Via `next/font` (Google Fonts) |
| Icons | Lucide React |
| Carousel | Embla Carousel (used sparingly — see Section 5) |
| Deployment | Vercel (free tier) |

---

## 3. DESIGN PHILOSOPHY

**Named direction: "Corporate Government Authority" — Modern Bold Authority typography.** The feeling: navy-and-amber gravitas, generous whitespace, no decorative flourishes that would undercut a serious legal brand. This is the opposite of the current dated template — it should look like it belongs next to a DFI or a top-tier corporate firm, while staying warm enough not to feel like a government portal.

### Colour palette
```css
:root {
  --color-bg-primary:    #F8F9FA;   /* Off-white */
  --color-bg-secondary:  #EEF2F7;   /* Light blue-grey */
  --color-bg-dark:       #0B1F3A;   /* Deep navy */
  --color-bg-card:       #FFFFFF;
  --color-brand-primary: #1A4B8C;   /* Government blue */
  --color-brand-accent:  #E8A020;   /* Authority amber */
  --color-brand-green:   #1A7A4A;   /* SA green — use sparingly, e.g. transformation/B-BBEE callouts */
  --color-text-primary:  #0B1F3A;
  --color-text-body:     #3A4A5C;
  --color-text-muted:    #6B7C93;
  --color-text-inverse:  #FFFFFF;
  --color-border:        #D0D8E4;
}
```

### Typography pairing — Modern Bold Authority
```
Display (H1, H2):   Playfair Display — Weights: 700, 800, 900; Italic for pull quotes
Body / UI:           Outfit — Weights: 300, 400, 500, 600

Type scale:
  Hero H1:     clamp(3rem,   7vw,  6rem)    — Playfair 800
  Section H2:  clamp(1.75rem,3.5vw,3rem)    — Playfair 700
  H3:          clamp(1.1rem, 2vw,  1.5rem)  — Outfit 600
  Body:        1rem / 1.65 lh               — Outfit 400
  Label/Caps:  0.7rem / 0.18em tracking     — Outfit 500 Uppercase
```

### Motion principles
- Scroll reveal on all sections: `{opacity:0, y:40} → {opacity:1, y:0}`, 0.6s easeOut, via `useInView`. Staggered children at 0.1s delay.
- Page transitions: Framer Motion `AnimatePresence`, opacity + y slide, 0.3s enter / 0.2s exit.
- **No custom cursor, no loading screen, no playful micro-interactions.** This is a deliberate departure from the agency's usual "cinematic" defaults — a law firm site that feels gimmicky undermines the brand. Motion should read as "confident," never as "flashy."
- Hover lift on cards: `whileHover={{ y: -4 }}`, subtle shadow only — no scale/rotate effects.

---

## 4. SITE STRUCTURE

```
/                              → Homepage
/about                         → Firm story, mission, vision, transformation narrative
/team                          → Attorney & candidate attorney profiles
/practice-areas                → Practice Areas hub
/practice-areas/employment-law
/practice-areas/competition-law
/practice-areas/civil-litigation-adr
/practice-areas/corporate-commercial-law
/practice-areas/administrative-constitutional-law
/practice-areas/forensic-investigations
/sectors                       → [Phase 2 — corporates, SMEs, procurement participants, executives]
/insights                      → [Phase 2 — articles, case notes, FAQs]
/fees-and-process               → Billing model, consultation process, contingency-fee note
/contact                       → Enquiry form (with confidentiality warning), map, office hours
/privacy-notice                → POPIA notice, data-subject rights
/paia-manual                   → PAIA manual (download/view)
/terms-of-use                  → Website terms, no-automatic-mandate disclaimer
```

Mark `/sectors` and `/insights` as **Phase 2** — scaffold the routes but the developer should not build full content for these at launch unless the client supplies copy.

---

## 5. PAGE-BY-PAGE SPECIFICATIONS

### Homepage (`/`)

**1. Hero**
- Layout: Asymmetric split — left 60% headline + subhead + 2 CTAs, right 40% image (attorney/office photography — see Section 9 for placeholder direction).
- Copy: H1 — "Integrated Legal & Financial Counsel, Built on a Real Litigation Record." Subhead — "Manala & Co Incorporated is a majority black-owned, multidisciplinary law firm in Menlyn Maine, Pretoria — combining legal and financial expertise across employment, competition, litigation, and forensic matters."
- CTAs: **"Book a Consultation →"** (destination: `/contact`), **"View Our Practice Areas"** (destination: `/practice-areas`).
- Trust signal strip directly under hero: "Publicly reported appearances in Special Tribunal and High Court matters" + "Menlyn Maine, Pretoria" + "Majority Black-Owned" — three short badges, not full claims, per LPC publicity constraints.
- Animation: fade-up on load, staggered 0.1s per element.

**2. What We Do / Who We Help / How We Work**
- Three-column scannable block, equal width, icon + heading + 2-line description each.
- "What we do": integrated legal + financial/accounting support.
- "Who we help": executives, HR leaders, regulated businesses, litigants, public-sector-adjacent organisations.
- "How we work": practical, client-focused, transformation-driven.

**3. Practice Areas Bento Grid**
- 6 tiles (Employment, Competition, Civil Litigation & ADR, Corporate & Commercial, Administrative & Constitutional, Forensic Investigations).
- Layout: 2 featured tiles (col-span-2), 4 standard. Hover: lift + overlay reveals "Learn more →".
- Each tile links to its practice-area page.

**4. Credibility Section (replaces generic "stats bar")**
- **Do not use animated vanity-metric counters here** — the firm has no published staff count, case-win numbers, or client counts to safely claim. Instead: a restrained "Publicly Reported Matters" panel listing matter types (without naming private clients) — e.g. "Special Tribunal forfeiture proceedings," "Municipal litigation, City of Tshwane," "High Court commercial disputes" — sourced only from public case records.
- Framing line: "We don't publish client names. Here's the kind of work that's already a matter of public record."

**5. About the Firm (asymmetric)**
- Portrait/office image + short firm story + pull-quote from mission statement.
- CTA: "Meet Our Team →" → `/team`

**6. Fees & Process teaser**
- Two-column: "How We Bill" (plain-English summary, no numbers promised) + "What Happens Next" (3-step process: enquire → confidential scoping call → engagement letter).
- CTA: "Read Our Fees & Process →" → `/fees-and-process`

**7. Compliance-Safe Enquiry Section**
- Dark navy full-bleed section.
- Headline: "Start With a Confidential Conversation."
- Confidentiality warning text (required — see Section 10): "Please do not include privileged or highly sensitive case details in this form. We'll follow up to arrange a secure, confidential discussion."
- Form fields: Name, Email, Phone, Matter type (dropdown of the 6 practice areas), Message. **No newsletter opt-in checked by default — must be a separate, unticked opt-in.**
- CTA: "Send Enquiry →"

**8. Footer**
- 4 columns: Firm (logo, one-line tagline), Practice Areas (linked list), Contact (address, phone x2, email), Legal (Privacy Notice, PAIA Manual, Terms of Use — permanent links, per compliance requirement).
- Social icons **only if/when real, active accounts exist** — do not ship dead icons (see Content Gaps).

---

### About (`/about`)

Sections: Firm overview (reconciled single narrative — see Section 8 copy notes), Mission & Vision, Transformation Story (majority black-owned, equal opportunity, inclusivity — handled with substance, not tokenism per the firm's own stated tone preference), Working Philosophy (why integrated legal + financial matters to clients). CTA at bottom: "Meet Our Team →".

### Team (`/team`)

Grid of attorney profile cards: Thato Raymond Manala (CEO), Kgora Ledwaba (Candidate Attorney), Pfananani Munzhedzi (role to confirm with client). Each card: photo placeholder, name, role, **fields for LPC admission status, qualifications, courts of appearance, languages, sectors served — all marked "pending client confirmation," do not invent.** CTA per card: "Contact [Name] →" → `/contact?attorney=[slug]`.

### Practice Areas hub (`/practice-areas`)

Intro paragraph (multidisciplinary positioning) + the same 6-tile bento grid as homepage, full-width, each tile linking through.

### Individual practice-area pages (×6)

Each page, same template:
- Hero: practice-area name + 1-sentence description (from scrape) + CTA ("Discuss a [practice area] matter →" → `/contact`)
- "Matter types we handle" — bullet list (use the descriptive copy already captured per area, e.g. Competition: mergers, prohibited practices, Tribunal hearings)
- "Our process" — generic 3–4 step process per area, plain-English
- "Related practice areas" — 2 cross-links
- Confidential enquiry CTA block (reuse homepage Section 7 component)

### Fees & Process (`/fees-and-process`)

Plain-English explanation of billing model (no blanket "no win no fee" claims across unrelated areas — see Section 10), consultation process, and — only if the firm confirms it lawfully offers them — a contingency-fee note explicitly scoped to litigation matters and subject to a written Contingency Fees Act–compliant agreement.

### Contact (`/contact`)

Confidentiality warning (mandatory, verbatim style as in homepage Section 7), enquiry form, embedded map (Park Lane West, 180 Amarand Avenue, Menlyn Maine), office hours table, both phone numbers, both emails.

### Privacy Notice / PAIA Manual / Terms of Use

Static content pages. Privacy Notice must cover: purpose of collection, responsible-party details, voluntariness, data-subject rights, complaint route (Information Regulator), security measures. PAIA Manual: downloadable PDF placeholder + summary of access-to-information rights. Terms of Use: no-automatic-mandate disclaimer, general-information-only disclaimer, jurisdiction.

---

## 6. GLOBAL INTERACTIVE COMPONENTS

**Sticky Navigation**
- Transparent over hero → solid navy/white on scroll.
- Logo left | Nav center (About, Team, Practice Areas, Fees & Process, Contact) | "Book a Consultation" CTA button right.
- Mobile: hamburger → full-screen overlay, staggered link reveals.

**Scroll Reveal System**
- Standard fade-up on all sections (see Section 3).

**Page Transitions**
- Framer Motion `AnimatePresence`, as specified in Section 3.

**No WhatsApp floating button by default** — only add if/once the client confirms a monitored WhatsApp number; an unmonitored "confidential enquiry" channel is a worse trust signal than none at all for a law firm.

**No custom cursor, no loading screen** — deliberately omitted (see Section 3).

---

## 7. PERFORMANCE & SEO

- `next/image` on all images, `priority` on hero image.
- Fonts via `next/font` only.
- Unique `<title>` and `<meta description>` per page.
- JSON-LD structured data on homepage using `schema.org/LegalService` or `Attorney` type as appropriate.
- Auto-generated `sitemap.xml` and `robots.txt` — **note the live site currently disallows all crawling; the new build should allow indexing of marketing pages while still being able to block sensitive admin routes if any exist.**
- Target: LCP < 2.5s, CLS = 0.
- Primary keyword targets: see SEO section of content scrape (e.g. "law firm Menlyn Maine Pretoria," "employment lawyer Pretoria," "competition law attorney Pretoria").

---

## 8. ALL COPY VERBATIM / CONFIRMED CONTENT

**Firm name:** Manala & Co Incorporated
**Tagline (current, for reference only — to be reconciled, not copied as-is):** "Legal & Financial Excellence"
**Address:** Park Lane West, 180 Amarand Avenue, Menlyn Maine, Waterkloof, Pretoria
**Phone:** (012) 881 6539 / (073) 376-1053
**Email (general):** info@manala-inc.co.za
**Email (CEO):** thato@manala-inc.co.za
**Office hours:** Mon–Fri 08:00–17:00, Sat by appointment, Sun & public holidays closed

**Mission (verbatim, usable as pull-quote):**
> "We seek to achieve and put together talented black lawyers and occupy a position in the top 10 largest law firms in South Africa."

**Team:**
- Thato Raymond Manala — Chief Executive Officer
- Kgora Ledwaba — Candidate Attorney
- Pfananani Munzhedzi — role to confirm

**Copy reconciliation required before launch:** the live site currently runs two incompatible "About" narratives — a multidisciplinary legal+financial story on the homepage, and a generic "pre-eminent corporate and commercial law firm" story on `about.html`. **Do not migrate the about.html copy verbatim.** Write a single reconciled narrative combining: majority black-owned identity + multidisciplinary legal/financial offering + transformation mission + (pending client confirmation) corporate & commercial as a named sixth practice area.

**No verified testimonials exist for reuse** — the one unattributed quote on the current site ("You guys were great, knowledgeable, well experienced, efficient and coherent") must not be migrated without written client/reviewer consent and full attribution, per LPC Code 7.2.6.

---

## 9. IMAGE PLACEHOLDERS

| Use | Source |
|---|---|
| Logo | Request from client — none recoverable from current site |
| Hero image | Stock direction: professional, diverse South African legal/business team in a modern Pretoria office setting — search Unsplash/Pexels "African business meeting boardroom" or "South African lawyer office." Avoid generic Western stock-law-firm clichés (gavel close-ups, scales-of-justice clipart). |
| Attorney portraits x3 | Request from client — none recoverable |
| Office/Menlyn Maine exterior | Could be sourced from public Menlyn Maine precinct photography, or request from client for an authentic shot of Park Lane West |
| Practice-area icons | Lucide React icon set — use Scale, Gavel, FileSearch, Building2, Landmark, ShieldCheck as a starting mapping for the six practice areas |

---

## 10. "WHAT PREMIUM MEANS" CHECKLIST — LAW FIRM EDITION

**DO NOT build with:**
- Generic Bootstrap-style card layouts
- Inter, Roboto, or Arial fonts
- Gavel/scales-of-justice clipart or stock icon clichés
- CTA buttons labelled "Submit" or "Click Here"
- **Superlative claims** — "best," "leading," "top," "unmatched," "No. 1" — unless objectively provable (LPC Code 7.2.5)
- **Comparative claims against named or implied competitors**
- **Client logos, named testimonials, or case studies without signed written consent** (LPC Code 7.2.6)
- **A generic "send us your case details" form with no confidentiality warning** — privilege and confidentiality risk
- **Newsletter/remarketing sign-up that is opt-out or pre-ticked** — POPIA section 69 / ECTA section 45 require opt-in, recorded consent, unsubscribe
- **Blanket "no win, no fee" messaging** across practice areas where it isn't lawful or relevant
- Animated vanity-metric counters claiming case counts, win rates, or client numbers that aren't independently verifiable

**DO build with:**
- Named display font (Playfair Display) for all headings, Outfit for body
- Generous whitespace, asymmetric but restrained layouts — authority, not minimalism-for-its-own-sake
- Navy + amber as the named brand palette, consistently applied
- Every CTA has a purpose and a verb: "Book a Consultation →," "Discuss an Employment Matter →"
- A footer that permanently surfaces Privacy Notice, PAIA Manual, and Terms of Use
- A confidentiality warning anywhere a form invites case-detail input
- Public-matter credibility framed as "publicly reported appearances," never as "notable clients"
- Plain-English fee and process explanation, even without numbers

---

## 11. DEPLOYMENT

- Platform: Vercel (free tier)
- Prototype URL: `manala-co.vercel.app`
- Production: connect to `manala-inc.co.za` after client approval and DNS handover
- Share prototype link with client (Thato Manala) before final handover; flag the current host's apparent suspension history as a reason to consider a more reliable host/DNS setup going forward

---

*Build prompt compiled by Carter Digitals — carterdigitals.co.za — for ProtoLead pitch delivery.*
