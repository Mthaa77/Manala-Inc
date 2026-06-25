# Task ID 7-d — Real-Time Office Hours Status Widget

**Agent:** full-stack-developer (Office Status Widget)
**Scope:** Build a real-time office hours status widget (compact + detailed variants) for Manala & Co Incorporated, integrate into footer + contact page.
**Date:** 2026-06-25

## Files Created / Modified

| Path | Status | Purpose |
| ---- | ------ | ------- |
| `src/components/site/office-status.tsx` | NEW | `"use client"` OfficeStatus component with `compact` and `detailed` variants. Computes SA-time status via `Intl.DateTimeFormat({ timeZone: 'Africa/Johannesburg' })`. Hydration-safe (mounted guard). 60s live updates. Reduced-motion aware. |
| `src/components/site/footer.tsx` | MODIFIED | Added import + `<OfficeStatus variant="compact" />` below the contact details column (after the address/phone/email/clock list). |
| `src/app/contact/page.tsx` | MODIFIED | Replaced the previous static "Office Hours" InfoCard (which only showed the table) with `<OfficeStatus variant="detailed" />` at the top of the contact-info column. Removed the now-unused `Clock` icon import. |

## Implementation Notes

### SA time computation
- `getSaNow(now: Date)` uses `Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Johannesburg', ... })` with `formatToParts` to extract year / month / day / hour / minute in SA time, regardless of the visitor's local timezone.
- Weekday (1=Mon..7=Sun) is derived from `new Date(\`${YYYY-MM-DD}T12:00:00Z\`).getUTCDay()` to avoid DST edge cases.
- Day name and long date are formatted via `Intl.DateTimeFormat('en-ZA', { timeZone: 'Africa/Johannesburg', ... })`.

### Status logic
- **Open** — Mon–Fri (isoWeekday 1–5) AND `08:00 <= now <= 17:00` (inclusive of exactly 17:00). Emerald dot + animated ping halo + "Open now" + tooltip "Open until 17:00 today".
- **By appointment** — Saturday (isoWeekday 6). Brass dot + "By appointment" + tooltip "Saturday — by appointment only".
- **Closed** — Sunday, outside Mon–Fri business hours, OR a public holiday. Stone dot + "Closed" + context-specific next-change copy:
  - Before 08:00 on a weekday → "Opens today at 08:00"
  - After 17:00 Mon–Thu → "Opens tomorrow at 08:00"
  - After 17:00 Friday → "Opens Monday at 08:00"
  - Sunday → "Opens Monday at 08:00"
  - Public holiday → "Closed for public holiday. Opens next business day at 08:00."

### Public holidays
- `saPublicHolidays` map covers 2024 (boundary safety), 2025 and 2026 — 12 holidays each.
- Includes observed-Monday entries for Sunday holidays (e.g. `2025-04-28` Freedom Day observed, `2026-08-10` National Women's Day observed) per the SA Public Holidays Act 36 of 1994.
- Code comment flags that this list must be reviewed annually.

### Hydration safety
- The component uses a `mounted` state that starts `false` on the server. The initial server render shows:
  - Compact: a "Checking…" pill with a stone dot.
  - Detailed: a card with "—:—" time + "Loading current time…" + "Checking…" status badge.
- The dynamic status badge / button (`aria-label="Office status: ..."`) is only rendered after mount on the client.
- Verified via curl: SSR HTML contains 0 hits for `aria-label="Office status`, 0 hits for "Open now", and exactly 1 hit for "Checking…".

### Live updates
- A 60-second `setInterval` re-computes `getSaNow(new Date())` after mount.

### Reduced motion
- `useReducedMotion` from framer-motion disables the `animate-ping` halo on the open status dot, and disables the `motion.div` fade-in on the detailed card.

### Design system adherence
- Compact pill: `inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border bg-card/80 backdrop-blur-sm` — border colour matches status (emerald-600/40, brass/40, or stone/40).
- Detailed card: `glass-panel rounded-2xl p-6 max-w-sm forest-glow` (uses existing utilities from `globals.css`).
- Status colours: open = `bg-emerald-500` (within forest palette), by-appointment = `bg-brass`, closed = `bg-stone`.
- Time display: `font-serif text-4xl tabular-nums`.
- Office hours table reuses `siteConfig.officeHours` data with today's row highlighted (`bg-forest/5` + "Today" chip).
- CTA: "Call now" → `tel:` when open, "Leave a message" → `/contact` when closed.

## Integration Points

### Footer (`src/components/site/footer.tsx`)
- Added the import and placed `<OfficeStatus variant="compact" />` in a `<div className="mt-5">` wrapper directly below the contact details `<ul>` (after the address / phone / email / clock list items).
- Sits unobtrusively beneath the static "Mon–Fri 08:00–17:00 / Sat by appointment" summary.

### Contact page (`src/app/contact/page.tsx`)
- Replaced the previous static "Office Hours" `InfoCard` (which only showed the table) with `<OfficeStatus variant="detailed" />` wrapped in `SubtleReveal`.
- Placed as the FIRST item in the contact-info column (right under the `AnimatedSectionHeading`), so visitors see the live status before scrolling through the address/phone/email cards.
- The widget's office hours table replaces the old static table — same data, plus the live status badge, today's-row highlight, and contextual CTA.

## Verification Results

### HTTP
```
GET /         → 200
GET /contact  → 200
```

### Lint
```
bun run lint → clean (0 errors, 0 warnings)
```

### SSR hydration safety (curl grep on raw HTML)
```
/contact  →  aria-label="Office status count: 0  |  "Checking…" count: 1  |  "Open now" count: 0
/         →  aria-label="Office status count: 0  |  "Checking…" count: 1  |  "Open now" count: 0
```
Confirms the initial server render shows only the neutral "Checking…" placeholder — no dynamic status in SSR HTML, so no hydration mismatch.

### Runtime (agent-browser)
- `/contact` detailed widget renders as a single element with text:
  ```
  Closed
  PRETORIA · SAST (UTC+2)
  23:28
  Thursday, 25 June 2026
  Opens tomorrow at 08:00
  Monday – Friday  TODAY  08:00 – 17:00
  Saturday         By appointment
  Sunday & Public Holidays  Closed
  Closed on South African public holidays.
  Leave a message
  ```
  Status correctly computed: 23:28 on Thursday is after 17:00, so → Closed → "Opens tomorrow at 08:00". Today's row highlighted. CTA is "Leave a message".
- `/` homepage footer (after scrolling): single pill button with `aria-label="Office status: Closed. Opens tomorrow at 08:00"` and visible text "Closed".
- No runtime/console errors on either page (only the pre-existing Three.js deprecation warnings from the homepage hero scene).

## What Other Agents Should Know

- **OfficeStatus is exported from `@/components/site/office-status`** and accepts `variant: "compact" | "detailed"` plus an optional `className`. Drop it anywhere — it computes its own status client-side.
- **It is a client component** (`"use client"`). When embedding inside a server component (e.g. the contact page or footer), no special wrapping is needed — Next.js handles the client/server boundary.
- **The public holiday list is hardcoded for 2024–2026.** If you need 2027+ holidays, add them to the `saPublicHolidays` map in `src/components/site/office-status.tsx`. The code comment flags this annual-review requirement.
- **The widget intentionally does NOT show "Open 24/7" or imply out-of-hours requests will get an immediate response.** Out-of-hours state shows "Leave a message" → `/contact`, which is informational only.
- **The compact pill uses a shadcn Tooltip**, which portals to the document body — this is why the tooltip wrapper only renders after mount (to keep SSR output deterministic).
