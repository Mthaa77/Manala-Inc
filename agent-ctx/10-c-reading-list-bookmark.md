# Task 10-c — Reading List / Bookmark Feature

**Agent:** full-stack-developer subagent
**Date:** 2025-06-25

## Summary

Built a complete reading list / bookmark feature for the Manala & Co Incorporated
insights hub, with localStorage persistence, a Zustand store, bookmark buttons
on insight cards and article pages, and a reading list panel on the insights hub.

## Files Created

- `src/lib/reading-list-store.ts` — Zustand store with manual localStorage
  persistence (no `persist` middleware) + `useReadingListMounted()` hook for
  SSR-safe hydration.
- `src/components/site/bookmark-button.tsx` — Client component with 3 variants
  (`icon`, `pill`, `outline`), 3 sizes, spring-bounce icon animation, full
  a11y (`aria-pressed`, `aria-label`), sonner toast on toggle.
- `src/components/site/reading-list-panel.tsx` — Client panel with count
  badge, Clear all (with Undo via sonner action), per-item X remove (with
  Undo), empty-state CTA, Framer Motion `AnimatePresence` + `layout`
  animations, SSR skeleton placeholder.

## Files Modified

- `src/components/site/insight-card.tsx` — Added optional `showBookmark`
  prop (default `true`); renders a `BookmarkButton` (icon variant, sm) in
  the top-right corner of the visual header. Visible on hover; always
  visible when the article is saved. Rendered as a sibling of the `<Link>`
  (not nested inside it) to keep the HTML valid.
- `src/app/insights/page.tsx` — Mounted `<ReadingListPanel>` (wrapped in
  `<SubtleReveal>`) between `<InsightsStats>` and the `<section>` containing
  the `<InsightsExplorer>`.
- `src/app/insights/[slug]/page.tsx` — Added `<BookmarkButton variant="outline"
  size="sm">` as the first button in the author/share row (before "Discuss
  This Matter" and "More Insights").

## Design Decisions

1. **Manual localStorage (no `persist` middleware).** Zustand's `persist`
   middleware auto-rehydrates synchronously on store creation, which can
   cause hydration mismatches when the server renders "not saved" but the
   client renders "saved" on first paint. The manual approach with a
   `hasHydrated` flag + `hydrate()` called from a `useEffect` guarantees
   the server HTML always matches the first client render.

2. **`useReadingListMounted()` hook.** Centralizes the hydration trigger
   so any component that depends on persisted state can opt in by calling
   the hook. Returns `false` on SSR + first client render, `true` after
   mount. Components gate visible saved state on this flag.

3. **`showBookmark` prop on InsightCard.** The reading list panel needs
   its own remove (X) button at the top-right of each saved card, which
   would conflict with the InsightCard's own bookmark button (also at
   top-right). The `showBookmark={false}` prop lets the panel suppress
   the card's bookmark button and use its own X button exclusively.

4. **Undo via sonner `action`.** Both the per-item remove and the
   "Clear all" actions fire a sonner toast with an "Undo" button that
   restores the previous state. Duration is 8 seconds (vs. sonner's
   default 4s) to give users ample time to click Undo.

5. **SSR skeleton for the panel.** Until the store hydrates on the
   client, the panel renders a neutral placeholder (matching the empty
   state's vertical footprint) so the page doesn't jump on hydration.

6. **Spring bounce on saved transition.** When the bookmark icon
   transitions from "not saved" to "saved", it does a small spring
   bounce (`type: "spring", stiffness: 480, damping: 18, mass: 0.6`).
   Skipped entirely when `useReducedMotion()` returns true.

7. **Bookmark button positioned as sibling of `<Link>`.** A `<button>`
   cannot be nested inside an `<a>` (invalid HTML). The bookmark button
   is rendered as a sibling of the `<Link>` inside `<motion.article>`,
   positioned absolutely at the top-right. The click handler calls
   `preventDefault()` + `stopPropagation()` to prevent card navigation.

## Lint Result

`bun run lint` on my files only: **0 errors, 0 warnings.**

```bash
npx eslint src/lib/reading-list-store.ts \
  src/components/site/bookmark-button.tsx \
  src/components/site/reading-list-panel.tsx \
  src/components/site/insight-card.tsx \
  src/app/insights/page.tsx \
  src/app/insights/[slug]/page.tsx
# exit 0
```

Note: the project-wide `bun run lint` currently reports 1 error + 1 warning
in `src/components/site/command-palette.tsx` — a file created by a parallel
subagent (Task 10-a/b), not by this task. Those errors are out of scope for
10-c.

## Verification

Tested via `agent-browser --session 10c` (isolated session to avoid
interference from parallel subagents sharing the default browser):

### `/insights`
- Page loads with HTTP 200, no console errors, no page errors.
- Reading list panel renders with `region[aria-label="Your reading list"]`,
  heading "Your reading list", and empty-state "No saved articles yet." +
  "Browse insights" CTA.
- All 4 InsightCards in the grid show a `button` with `aria-label="Save
  '<title>' to your reading list"` in the top-right corner.
- Clicking a Save button: stays on `/insights` (no navigation), updates
  `localStorage.manala-reading-list` to `["<slug>"]`, fires a sonner toast
  "Saved to your reading list" with the article title as description.
- Panel reactively updates: heading becomes "Your reading list 1 saved"
  with a count badge, the saved InsightCard (compact, no excerpt) appears
  with a Remove (X) button at top-right, "Clear all saved articles" button
  appears.
- The corresponding InsightCard in the grid below switches its bookmark
  button label from "Save" to "Remove" (synced state).
- Clicking the X remove button on a saved card: removes from localStorage,
  fires "Removed from your reading list" toast with Undo action, panel
  reverts to empty state, grid card switches back to "Save".
- Clicking "Clear all": empties localStorage, fires "Reading list cleared
  / N articles removed" toast with Undo action, panel reverts to empty
  state, all grid cards switch back to "Save".
- Clicking Undo on either toast: restores the previous saved state
  correctly (verified via localStorage + panel + grid card labels).

### `/insights/understanding-ccma-processes`
- Page loads with HTTP 200, no console errors, no page errors.
- BookmarkButton (outline variant, sm size) renders in the author/share
  row as the first button, before "Discuss This Matter" and "More
  Insights".
- Bookmark button label reflects saved state: "Save '...' to your reading
  list" (not saved) or "Remove '...' from your reading list" (saved).
- Clicking the bookmark button: stays on the article page (no navigation),
  updates localStorage, fires the appropriate toast.
- The 3 related InsightCards at the bottom each show their own bookmark
  buttons (icon variant, sm size) in the top-right corner.
- State persists across navigation: saving on the article page, then
  navigating to `/insights`, shows the article in the reading list panel.

### Reduced motion
- All Framer Motion animations are gated on `useReducedMotion()`:
  - `BookmarkButton`: icon transition uses `type: "spring"` normally,
    `{ duration: 0.15 }` when reduced.
  - `ReadingListPanel`: list items use opacity/scale/y animations
    normally, opacity-only when reduced; `layout` is disabled when
    reduced.
  - The `SubtleReveal` wrapper around the panel already respects
    reduced motion (returns a plain `<div>`).

### Hydration safety
- No React hydration warnings in the console on either route.
- The `useReadingListMounted()` hook + the `mounted &&` gate in
  `BookmarkButton` and `InsightCard` ensure the server-rendered HTML
  (always "not saved") matches the first client render. The persisted
  state is only reflected after `hydrate()` runs in a `useEffect`.

## Screenshots

- `agent-ctx/round5-qa/reading-list-panel.png` — /insights with 2 saved
  articles in the panel.
- `agent-ctx/round5-qa/reading-list-panel-with-saved.png` — /insights
  with 1 saved article.
- `agent-ctx/round5-qa/article-bookmark.png` — article page with the
  outline-variant bookmark button in the author/share row.
- `agent-ctx/round5-qa/article-bookmark-button.png` — earlier screenshot
  of the article page.

## Concerns / Follow-ups

1. **Sonner toast duration.** Default is 4s; bumped to 8s for Undo-bearing
   toasts. Could be made user-configurable in a future settings panel.

2. **No cross-device sync.** The reading list is per-browser (localStorage
   only). If the firm wants cross-device sync, this would need a backend
   table + auth integration (NextAuth is available). The store's API
   (`add`, `remove`, `clear`, `has`, `snapshot`) is already shaped to
   accommodate a future API-backed implementation.

3. **No "Saved" page or route.** The reading list is only visible on the
   `/insights` hub. A dedicated `/reading-list` route (or a slide-over
   panel triggered from the navbar) would make it easier to return to
   saved articles from anywhere on the site. The `ReadingListPanel`
   component is reusable and could be mounted on such a route.

4. **ReadingListPanel always renders (even when empty).** The task spec
   says "Only show the panel if there is at least one saved article (the
   panel itself handles the empty state, but you can also conditionally
   render it)." I chose to always render it (with the empty state) so
   users discover the feature. If the firm prefers to hide it when empty,
   wrap the `<ReadingListPanel>` in a client component that reads
   `savedSlugs.length > 0` and conditionally renders.

5. **`InsightCard` is now a client component.** Previously it was already
   a client component (uses `motion` from Framer Motion), so this is not
   a regression. But it now also subscribes to the reading list store,
   which means every InsightCard re-renders when the saved state changes.
   With only 4 insights this is fine; if the article count grows
   significantly, consider memoizing or splitting the bookmark button
   into a separate child component with its own subscription.

6. **`command-palette.tsx` lint errors.** A parallel subagent's file has
   1 error + 1 warning that are out of scope for 10-c. They do not affect
   the reading list feature.
