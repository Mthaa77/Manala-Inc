"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * PremiumCursor — a refined dual-element cursor for the desktop experience.
 *
 * Architecture:
 *  - A small brass dot (8px) tracks the pointer 1:1 (no spring) — it is the
 *    "precise" indicator, sitting exactly where the user points.
 *  - A larger brass ring (36px) follows with a soft spring lag (stiffness 350,
 *    damping 32) — it is the "atmospheric" indicator, catching up smoothly
 *    as the user moves.
 *  - On hover over interactive elements (`a, button, [role="button"], input,
 *    textarea, select, label, summary, [data-cursor="interactive"]`) the ring
 *    expands to 64px and its border thickens slightly — a subtle "you can
 *    act here" affordance without resorting to a pointer-finger or hand icon
 *    (which would clash with the editorial tone).
 *  - On press (mouse down) the ring contracts slightly to 28px for a
 *    tactile "click" feel.
 *  - When the pointer leaves the window the cursor fades out (opacity 0)
 *    rather than snapping to a corner.
 *
 * Hydration safety:
 *  - The component renders `null` until mounted (so the server-rendered HTML
 *    has no cursor elements — no hydration mismatch possible).
 *  - On mount, it checks `window.matchMedia("(pointer: fine)")` — only
 *    devices with a precise pointer (mouse, trackpad) get the custom cursor.
 *    Touch devices keep the native cursor / no cursor, so mobile UX is
 *    unaffected.
 *  - `prefers-reduced-motion: reduce` disables the cursor entirely —
 *    reduced-motion users get the native OS cursor for maximum clarity.
 *
 * Performance:
 *  - The dot uses `transform: translate3d()` via `motion`'s `useMotionValue`
 *    + `useSpring`, so updates run on the compositor (not the main thread).
 *  - A single `pointermove` listener is attached to `window`; we do NOT
 *    attach listeners per interactive element. Instead, on each move we
 *    check `document.elementFromPoint(x, y)` and look up the closest
 *    interactive ancestor via `closest()`. This is O(1) per move and avoids
 *    N event listeners.
 *  - The elementFromPoint check is throttled to every ~60ms (rAF-gated) so
 *    we don't hit-test on every pixel of movement.
 *
 * Accessibility:
 *  - The cursor is purely decorative — `aria-hidden="true"` on both elements.
 *  - It never intercepts pointer events (`pointer-events: none`).
 *  - It is hidden from screen readers entirely.
 *  - Keyboard users never see it (it only renders after a `pointermove`).
 */

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="link"], input, textarea, select, label, summary, [data-cursor="interactive"], [tabindex]:not([tabindex="-1"])';

export function PremiumCursor() {
  const [mounted, setMounted] = React.useState(false);
  const [enabled, setEnabled] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const [pressing, setPressing] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const reduceMotion = useReducedMotion();

  // Raw pointer position (updated on every pointermove).
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Ring position is spring-smoothed for the trailing effect.
  const ringX = useSpring(x, { stiffness: 350, damping: 32, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 350, damping: 32, mass: 0.4 });

  React.useEffect(() => {
    // Respect reduced-motion preference — reduced-motion users get the
    // native cursor for maximum clarity.
    if (reduceMotion) return;

    // Only enable on devices with a precise pointer (mouse / trackpad).
    // Touch / pen-primary devices keep the native cursor.
    const mql = window.matchMedia("(pointer: fine)");
    if (!mql.matches) return;

    setMounted(true);
    setEnabled(true);

    // Mark the document as "premium cursor active" so the CSS rule in
    // globals.css can hide the native cursor. We set this on <html> only
    // after we've confirmed (a) reduced-motion is not preferred, (b) the
    // device has a fine pointer, and (c) the component has mounted — so
    // SSR / pre-mount / touch / reduced-motion users keep their native
    // cursor.
    document.documentElement.setAttribute(
      "data-premium-cursor-active",
      "true",
    );

    let rafId: number | null = null;
    let lastHitTest = 0;

    const handleMove = (e: PointerEvent) => {
      // Update raw position immediately (the dot tracks 1:1).
      x.set(e.clientX);
      y.set(e.clientY);

      if (!visible) setVisible(true);

      // Throttle the hit-test to ~60ms (rAF-gated) so we don't query the DOM
      // on every pixel of movement.
      const now = performance.now();
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const t = performance.now();
        if (t - lastHitTest < 60) return;
        lastHitTest = t;

        const el = document.elementFromPoint(e.clientX, e.clientY);
        if (!el) {
          setHovering(false);
          return;
        }
        const isInteractive = !!el.closest(INTERACTIVE_SELECTOR);
        setHovering(isInteractive);
      });
    };

    const handleDown = () => setPressing(true);
    const handleUp = () => setPressing(false);
    const handleLeave = () => {
      setVisible(false);
      setHovering(false);
      setPressing(false);
    };
    const handleEnter = () => setVisible(true);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    document.addEventListener("pointerenter", handleEnter);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("pointerleave", handleLeave);
      document.removeEventListener("pointerenter", handleEnter);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      // Clean up the data attribute so the CSS rule stops hiding the
      // native cursor if the component is unmounted.
      document.documentElement.removeAttribute(
        "data-premium-cursor-active",
      );
    };
  }, [reduceMotion, x, y, ringX, ringY, visible]);

  // Don't render anything on the server, before mount, when reduced-motion
  // is preferred, or on touch-primary devices.
  if (!mounted || !enabled || reduceMotion) {
    return null;
  }

  return (
    <>
      {/* Outer ring — atmospheric, spring-smoothed */}
      <motion.div
        aria-hidden="true"
        data-premium-cursor-ring
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: pressing ? 28 : hovering ? 64 : 36,
          height: pressing ? 28 : hovering ? 64 : 36,
          borderColor: hovering ? "rgba(168, 138, 87, 0.7)" : "rgba(168, 138, 87, 0.35)",
          borderWidth: hovering ? 1.5 : 1,
          backgroundColor: hovering ? "rgba(168, 138, 87, 0.06)" : "rgba(168, 138, 87, 0)",
          opacity: visible ? 1 : 0,
        }}
        transition={{
          width: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
          height: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
          borderColor: { duration: 0.28 },
          borderWidth: { duration: 0.28 },
          backgroundColor: { duration: 0.28 },
          opacity: { duration: 0.2 },
        }}
      />
      {/* Inner dot — precise, tracks 1:1 */}
      <motion.div
        aria-hidden="true"
        data-premium-cursor-dot
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-brass"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: pressing ? 6 : hovering ? 4 : 8,
          height: pressing ? 6 : hovering ? 4 : 8,
          opacity: visible ? (hovering ? 0.9 : 1) : 0,
        }}
        transition={{
          width: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
          height: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.2 },
        }}
      />
    </>
  );
}
