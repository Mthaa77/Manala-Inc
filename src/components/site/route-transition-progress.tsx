"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Route-transition progress bar (NProgress-style).
 *
 * Complements `ScrollProgress` (which tracks scroll position within a page)
 * by showing a top loading bar during client-side route transitions. This
 * gives the user immediate feedback that navigation has begun — important
 * because the `template.tsx` page transition uses `mode="wait"`, which
 * means there's a brief ~0.35s exit animation before the new page enters.
 *
 * Visual design:
 *   - A 3px brass bar at the very top of the viewport (above the 2px
 *     ScrollProgress bar, which sits at z-[60]).
 *   - A soft brass glow trail behind the bar for a premium feel.
 *   - The bar grows from 0 → 88% over ~400ms when a route change is
 *     detected, then snaps to 100% and fades out once the new page has
 *     mounted (detected via a microtask after pathname settles).
 *
 * Behaviour:
 *   - On `pathname` change: set phase to "loading" (bar grows to 88%).
 *   - After 120ms: set phase to "completing" (bar snaps to 100%).
 *   - After 320ms more: set phase to "idle" (bar fades out).
 *   - If the user navigates again before the cycle completes, the phase
 *     resets to "loading" — no visual glitch.
 *   - Reduced motion: the component renders nothing. Route changes are
 *     instant (the template.tsx already skips its own animation for
 *     reduced-motion users), so a progress bar would be misleading.
 *   - Hydration-safe: renders `null` on the server. The initial state
 *     is "idle" and the first pathname is recorded during render without
 *     triggering a transition.
 *
 * Implementation note — "adjust state during render":
 *   React's recommended pattern for adjusting state when a prop changes
 *   is to call setState *during render* (not in an effect). This avoids
 *   the cascading-render problem flagged by `react-hooks/set-state-in-effect`.
 *   We track `prevPath` and, when `pathname` differs, update both
 *   `prevPath` and `phase` during render. React discards the in-flight
 *   render and re-renders immediately with the new state — no extra
 *   commit, no cascading effect.
 *
 * Accessibility:
 *   - `aria-hidden="true"` — this is purely decorative feedback. Screen
 *     reader users get the page title change announced by the browser
 *     when the new page loads, which is sufficient.
 *   - `role="presentation"` — not a progress indicator in the ARIA sense
 *     (which would require `role="progressbar"` with `aria-valuenow`).
 *     This is a visual flourish, not a semantic progress indicator.
 */
type Phase = "idle" | "loading" | "completing";

export function RouteTransitionProgress() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const [prevPath, setPrevPath] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  // "Adjust state during render" — React's documented pattern for
  // responding to prop/state changes without cascading effects.
  // On first render, record the pathname without triggering a transition.
  // On subsequent renders, if pathname changed, start the loading phase.
  if (prevPath === null) {
    setPrevPath(pathname);
  } else if (prevPath !== pathname) {
    setPrevPath(pathname);
    setPhase("loading");
  }

  // Timer: loading → completing (after 120ms).
  useEffect(() => {
    if (phase !== "loading") return;
    const timer = setTimeout(() => setPhase("completing"), 120);
    return () => clearTimeout(timer);
  }, [phase]);

  // Timer: completing → idle (after 320ms).
  useEffect(() => {
    if (phase !== "completing") return;
    const timer = setTimeout(() => setPhase("idle"), 320);
    return () => clearTimeout(timer);
  }, [phase]);

  // Reduced motion or idle: render nothing.
  if (reduce || phase === "idle") return null;

  const completing = phase === "completing";

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[61] pointer-events-none"
      aria-hidden="true"
      role="presentation"
    >
      {/* Soft glow trail behind the bar */}
      <motion.div
        className="absolute top-0 left-0 h-[3px]"
        initial={{ width: "0%" }}
        animate={{ width: completing ? "100%" : "88%" }}
        transition={{
          duration: completing ? 0.22 : 0.4,
          ease: completing ? [0.4, 0, 0.2, 1] : [0.22, 1, 0.36, 1],
        }}
        style={{
          background:
            "linear-gradient(90deg, rgba(168,138,87,0.4) 0%, #A88A57 30%, #C9A86A 60%, rgba(168,138,87,0.6) 100%)",
          boxShadow: "0 0 8px 1px rgba(168,138,87,0.45)",
        }}
      />
      {/* Leading edge bright dot for a premium "comet" feel */}
      <motion.div
        className="absolute top-0 h-[3px] w-12"
        initial={{ left: "-10%" }}
        animate={{
          left: completing ? "100%" : "88%",
          opacity: completing ? 0 : 1,
        }}
        transition={{
          duration: completing ? 0.22 : 0.4,
          ease: completing ? [0.4, 0, 0.2, 1] : [0.22, 1, 0.36, 1],
        }}
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(246,242,234,0.9) 50%, transparent 100%)",
          filter: "blur(1px)",
        }}
      />
      {/* Fade out the whole container when completing */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: completing ? 0 : 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </div>
  );
}
