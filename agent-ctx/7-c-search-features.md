---
Task ID: 7-c
Agent: full-stack-developer (Search Features)
Task: Build insights search/filter on /insights + FAQ search on /fees-and-process

## Context Reviewed

- Read prior worklog (Tasks 1, 4, 5, 6-7, cron-1) — established design system (ivory / charcoal / forest / brass / stone, Playfair + Inter, Framer Motion), shared components, and full 15-page site status.
- Read `src/data/insights.ts` (4 published insights with title/excerpt/category/author/content[]), `src/data/faqs.ts` (generalFaqs + feesFaqs with 4 items), `src/app/insights/page.tsx` (server component rendering static grid of InsightCard), `src/app/fees-and-process/page.tsx` (used `<FAQAccordion items={feesFaqs} />`), `src/components/site/faq-accordion.tsx` (exports FAQAccordion + FaqAccordion alias, prop is `items`), `src/components/site/insight-card.tsx`, `src/components/site/reveal.tsx`, `src/components/ui/input.tsx` / `badge.tsx` / `accordion.tsx`, and `src/app/globals.css` (brand tokens).

## Work Log

### Feature 1 — Insights Search & Filter (`/insights`)

1. **Created `src/components/site/insights-explorer.tsx`** (`"use client"`):
   - Accepts `insights: Insight[]` and optional `hint?: string` props so the page stays a server component.
   - Search input: `<input type="search">` styled `h-12 rounded-full border-border bg-card pl-12 pr-12 text-base focus:border-forest focus:ring-2 focus:ring-brass/30`, with a `Search` icon (lucide) absolutely positioned at `left-4` and a `Clear` (`X`) button appearing on the right only when query is non-empty. WebKit's native search cancel button is hidden to avoid duplicate controls.
   - Category chips: pill style buttons built from unique categories in data (preserving first-seen order), prefixed with an `All` chip. Selected = `bg-forest text-ivory border-forest`; unselected = `bg-card border-border text-charcoal hover:border-forest/40`. Chips use `motion.button` with `layout` so the active pill animates smoothly between selections (disabled under reduced motion).
   - Client-side filter: case-insensitive match across title, excerpt, category, author, and full `content[]` body — so e.g. "forensic" surfaces the "integrated counsel" article even though the word only appears in the body.
   - Result count: "Showing N of M insights" with a "Clear filters" link that appears whenever any filter is active.
   - Results grid: `grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10` rendering `InsightCard` per item. Wrapped in `motion.div` with `layout` and per-card `<motion.div>` inside `<AnimatePresence mode="popLayout">` so cards fade/slide in/out smoothly when filters change. All animations are bypassed when `useReducedMotion()` returns true.
   - Empty state: dashed-border card with `SearchX` icon, "No insights match your search." headline, helpful copy, plus a `Clear filters` button and a `Contact us` ghost CTA (via `CtaButton`).
2. **Updated `src/app/insights/page.tsx`**:
   - Replaced `InsightCard` import with `InsightsExplorer`.
   - Replaced the static `<div className="grid …">` block with `<InsightsExplorer insights={published} hint="Search by keyword or filter by category to find what's relevant to you." />`.
   - Kept `PageHero`, `AnimatedSectionHeading`, disclaimer card, `CTASection`, `BreadcrumbJsonLd` and the server-component shape (page is still `"use server"` — only the explorer island is client).

### Feature 2 — FAQ Search (`/fees-and-process`)

3. **Widened `src/components/site/faq-accordion.tsx`** prop type:
   - Added `import { type ReactNode } from "react"` and changed `items` to accept `FaqItem | PracticeAreaFaq | { question: ReactNode; answer: string }`.
   - This is fully backward-compatible (strings are still valid ReactNodes) but allows callers to pass decorated ReactNode questions (e.g. `<mark>` highlights) without forking the component. Render path `{item.question}` already handles both.
4. **Created `src/components/site/faq-search.tsx`** (`"use client"`):
   - Accepts `faqs: FaqItem[]` and optional `placeholder?: string`.
   - Search input: identical styling to the insights search (`h-12 rounded-full … focus:border-forest focus:ring-2 focus:ring-brass/30`) with `Search` icon left, `Clear` button right when query is non-empty, native WebKit cancel hidden.
   - Filter: case-insensitive match across `question` and `answer` text.
   - Results: rendered with the existing `FAQAccordion` component so the visual style stays consistent with the rest of the site (radix accordion, `bg-card`, `border-border`, `data-[state=open]:border-forest/30`).
   - **Highlighting**: `highlightMatch()` helper wraps matched substrings (case-insensitive, regex-escaped) in `<mark class="bg-brass/30 text-charcoal rounded px-1">` per the design spec. Applied only to the question text (answer is rendered verbatim). When query is empty the function returns the original string.
   - Result count: "Showing N of M questions" appears above the accordion when a query is active and there are matches.
   - Empty state: dashed-border card with `SearchX` icon, "No questions match your search." headline, copy referencing contact, and a `Contact us` link to `/contact`.
   - Reduced-motion aware (entrance/exit animations bypassed via `useReducedMotion()`).
5. **Updated `src/app/fees-and-process/page.tsx`**:
   - Replaced `FAQAccordion` import with `FaqSearch`.
   - Replaced `<FAQAccordion items={feesFaqs} />` with `<FaqSearch faqs={feesFaqs} placeholder="Search fees & process questions…" />` inside the existing `SubtleReveal`.
   - Kept the section heading ("Frequently Asked Questions" / "Questions about fees and process.") and the "Still have questions?" CTA row below. No FAQ answer content was modified — only the existing `feesFaqs` array is consumed.

### Design-system adherence
- Inputs use the exact spec classes (`h-12 rounded-full border-border bg-card pl-12 pr-4 text-base focus:border-forest focus:ring-2 focus:ring-brass/30`, with `pr-12` to make room for the clear button).
- Brand tokens only: `bg-ivory`, `bg-card`, `bg-ivory-warm/40`, `text-charcoal`, `text-stone`, `text-forest`, `text-brass`, `border-border`, `bg-forest text-ivory`.
- Headings `font-serif`; body/UI `font-sans`.
- Reduced-motion respected on every animation surface (layout, initial/animate/exit, entrance transitions).
- Empty states use the same dashed-border + circular icon treatment as the rest of the site.

### Integrity
- No fake FAQs added — only the existing `feesFaqs` array is consumed.
- No FAQ answer text was modified.
- All insights data is consumed as-is.

## Verification

### HTTP
```
200  /insights
200  /fees-and-process
```

### Lint
```
$ bun run lint   → exit 0 (0 errors, 0 warnings)
```

### agent-browser smoke test
**`/insights`** (after dismissing cookie banner):
- Search input visible (`searchbox "Search insights"`), category chips visible (`All`, `Employment Law`, `Competition Law`, `Civil Litigation & ADR`, `Firm Perspective`).
- Typing `competition` → grid filtered to 1 card ("Competition law compliance…"), result count reads "Showing 1 of 4 insights", "Clear search" button + "Clear filters" link appear.
- Clicking the `Competition Law` chip (after clearing) → same single card; "Clear filters" present.
- Typing `zzznonexistent` → empty state appears with "No insights match your search." heading, "Clear filters" button, and "Contact us" link.
- Clicking "Clear filters" in the empty state → all 4 cards restored.
- Content-body search verified: `forensic` surfaced the "integrated legal and financial counsel" article (the word only appears in the body), proving the filter scans the full `content[]` array.

**`/fees-and-process`**:
- All 4 FAQ accordions visible initially.
- Typing `fees` → 3 of 4 FAQs visible ("How are your fees structured?", "Do you offer 'no win, no fee' arrangements?", "What are disbursements?"). Result count reads "Showing 3 of 4 questions".
- Inspected HTML of the trigger button → confirmed `<mark class="bg-brass/30 text-charcoal rounded px-1">fees</mark>` highlighting is rendered (per spec).
- Typing `disbursement` → 1 of 4 visible, `disbursement` highlighted inside "What are disbursements?".
- Typing `zzznonexistent` → empty state "No questions match your search." with `Contact us` link to `/contact`.

### Dev log
Server log shows successful compiles and 200 responses for both routes; no runtime errors. (An `EADDRINUSE` message appears from a stale second dev.sh attempt — the primary server on PID 9549 continues serving correctly.)

## Stage Summary

Both search features shipped and verified end-to-end.

**Files created:**
- `src/components/site/insights-explorer.tsx` — client-side insights search + category filter with animated grid, empty state, reduced-motion support.
- `src/components/site/faq-search.tsx` — client-side FAQ search using the existing `FAQAccordion`, with `<mark>` term highlighting and empty state.

**Files modified:**
- `src/components/site/faq-accordion.tsx` — widened `items` prop type to accept `{ question: ReactNode; answer: string }` so the accordion can render highlighted question markup (backward compatible — existing string callers unaffected).
- `src/app/insights/page.tsx` — server component now delegates the grid to `<InsightsExplorer>` and surfaces the hint text.
- `src/app/fees-and-process/page.tsx` — FAQ section now uses `<FaqSearch>` instead of `<FAQAccordion>` directly.

**Verification results:** Both routes return HTTP 200; `bun run lint` is clean (exit 0); agent-browser confirmed search input visibility, live filtering by query and category, content-body keyword search, `<mark>` highlighting in DOM, result counts, and empty-state behaviour on both pages.
