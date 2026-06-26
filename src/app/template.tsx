"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Page transition template.
 *
 * Next.js App Router's `template.tsx` is a special file that wraps the
 * children of every layout. Unlike layouts (which persist across routes
 * and preserve state), templates create a fresh instance for each
 * navigation — which is exactly what we need for `AnimatePresence` exit
 * animations.
 *
 * The motion.div is keyed by `usePathname()` so AnimatePresence detects
 * route changes and triggers exit + enter animations. `mode="wait"`
 * ensures the exit completes before the enter begins (no overlap), which
 * reads as a cleaner, more deliberate transition.
 *
 * Animation is intentionally minimal: a subtle opacity fade plus a small
 * 8px upward translate. No scale, no rotate, no variants — those would
 * risk re-triggering on every route change and causing flashes (the
 * previous worklog flagged this as a hydration risk).
 *
 * Reduced motion: when the user prefers reduced motion, children are
 * rendered with no motion wrapper (`<>{children}</>`) so the experience
 * is instant and non-animated.
 *
 * The motion.div intentionally has NO className so it doesn't interfere
 * with the existing layout — it's a transparent wrapper around whatever
 * the route's page renders.
 *
 * Duration: 0.35s with the existing site easing `[0.22, 1, 0.36, 1]`
 * (the same easing used by hero-section, not-found, value-proposition,
 * and many other motion components across the site).
 */
export default function Template({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  // Reduced motion: render children with no motion wrapper.
  if (reduce) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
