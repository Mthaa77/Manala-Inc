"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * A section reference passed into the sub-nav. The `id` must match a
 * renderable section's `id` attribute on the same page (URL-addressable).
 */
export interface PracticeAreaSubNavSection {
  id: string;
  label: string;
}

interface PracticeAreaSubNavProps {
  sections: PracticeAreaSubNavSection[];
  /**
   * Optional className applied to the outer <nav>. Useful when the parent
   * wants to tweak positioning or visibility.
   */
  className?: string;
}

/**
 * PracticeAreaSubNav
 * ------------------
 * A sticky horizontal sub-navigation bar mounted directly below the practice
 * area hero. It surfaces the major in-page sections and:
 *  - tracks the section currently in view via IntersectionObserver (with a
 *    `0px 0px -70% 0px` rootMargin so the active section is the one whose
 *    top has crossed ~30% from the viewport top);
 *  - highlights the active section with a brass underline (Framer Motion
 *    `layoutId` for a smooth slide between items);
 *  - smooth-scrolls on click (reduced-motion aware: `behavior: "auto"` if
 *    the user prefers reduced motion);
 *  - scrolls horizontally on mobile when items overflow;
 *  - hides itself on small viewports when there are fewer than 3 sections
 *    (small lists don't need a sub-nav);
 *  - honours a `#section-id` URL hash on mount by smooth-scrolling to that
 *    section after a short settling delay.
 *
 * Accessibility:
 *  - Each item is a real <button> (keyboard-navigable).
 *  - The active item carries `aria-current="location"`.
 *  - The outer <nav> carries an `aria-label`.
 *  - The IntersectionObserver is fully cleaned up on unmount.
 */
export function PracticeAreaSubNav({
  sections,
  className,
}: PracticeAreaSubNavProps) {
  const reduce = useReducedMotion();
  const items = useMemo(
    () => sections.filter((s) => s.id && s.label),
    [sections]
  );

  /** Index into `items` of the section currently in view. -1 = none. */
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  /**
   * Refs to the actual section DOM nodes, keyed by entry index. Resolved
   * once on mount (and again if `items` changes, which only happens on
   * slug navigation).
   */
  const elementRefs = useRef<Array<HTMLElement | null>>([]);
  /**
   * Refs to the button DOM nodes — used to scroll the active item into
   * view horizontally when the active index changes (mobile UX).
   */
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  /** True only after we've performed the initial hash-based jump (if any). */
  const didHashJumpRef = useRef(false);

  /**
   * Compute the active entry: the *latest* entry whose section top is at or
   * above the 30%-from-top line. This matches the spec's "active section is
   * the one whose top has crossed ~30% from the top of the viewport".
   */
  const computeActive = useCallback(() => {
    const line = window.innerHeight * 0.3;
    let activeIdx = -1;
    for (let i = 0; i < elementRefs.current.length; i++) {
      const el = elementRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= line) {
        activeIdx = i;
      } else {
        break;
      }
    }
    setActiveIndex(activeIdx);
  }, []);

  // Resolve DOM elements + (re)attach observer whenever items change.
  useEffect(() => {
    if (items.length === 0) return;
    if (typeof document === "undefined") return;

    elementRefs.current = items.map((entry) =>
      document.getElementById(entry.id)
    );

    const elements = elementRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    // Initial compute (covers the case the page is loaded mid-section).
    // Deferred to the next animation frame so we don't trigger a synchronous
    // setState inside this effect body (avoids cascading renders).
    const rafId = requestAnimationFrame(() => {
      computeActive();
    });

    // Primary mechanism: IntersectionObserver with the spec'd rootMargin.
    // The callback just triggers a recompute — deriving the active index
    // from live DOM positions is more robust than trusting the observed
    // entries alone (handles short sections and rapid scrolling).
    const observer = new IntersectionObserver(
      () => {
        computeActive();
      },
      {
        root: null,
        rootMargin: "0px 0px -70% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Backup: scroll + resize listeners ensure the active index tracks the
    // user's position even if IntersectionObserver callbacks are batched
    // or skipped (e.g. very fast scrolling between two adjacent sections).
    window.addEventListener("scroll", computeActive, { passive: true });
    window.addEventListener("resize", computeActive);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", computeActive);
      window.removeEventListener("resize", computeActive);
      cancelAnimationFrame(rafId);
    };
  }, [items, computeActive]);

  /**
   * On mount, if a URL hash is present and matches one of our section IDs,
   * smooth-scroll to that section after a short delay so the page can
   * finish its initial layout (images, fonts, reveals).
   */
  useEffect(() => {
    if (items.length === 0) return;
    if (typeof window === "undefined") return;
    if (didHashJumpRef.current) return;

    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) {
      didHashJumpRef.current = true;
      return;
    }

    const matchIdx = items.findIndex((s) => s.id === hash);
    if (matchIdx === -1) {
      didHashJumpRef.current = true;
      return;
    }

    didHashJumpRef.current = true;

    // Slight delay to allow the page (hero image, fonts, reveals) to settle
    // before we jump. 400ms is enough for first paint + a frame of layout
    // without making the user wait perceptibly.
    const t = window.setTimeout(() => {
      const el = document.getElementById(hash);
      if (!el) return;
      el.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
      // Update the active state immediately for responsiveness — the
      // observer will confirm once the scroll settles.
      setActiveIndex(matchIdx);
    }, 400);

    return () => window.clearTimeout(t);
  }, [items, reduce]);

  /**
   * When the active index changes, scroll the active button horizontally
   * into view (mobile UX — overflow-x-auto container).
   */
  useEffect(() => {
    if (activeIndex < 0) return;
    const btn = buttonRefs.current[activeIndex];
    if (!btn) return;
    // `inline: 'nearest'` avoids the page jumping vertically; we only want
    // to bring the button into the visible horizontal range.
    btn.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
  }, [activeIndex, reduce]);

  /** Smooth-scroll to the section corresponding to the clicked item. */
  const handleJump = useCallback(
    (idx: number) => {
      const item = items[idx];
      if (!item) return;
      if (typeof document === "undefined") return;
      const el = document.getElementById(item.id);
      if (!el) return;

      el.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });

      // Move keyboard focus to the target section for accessibility.
      // `tabindex="-1"` makes the <section> programmatically focusable
      // without adding it to the tab order.
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });

      // Update active immediately for responsiveness — the observer will
      // confirm once the scroll settles.
      setActiveIndex(idx);

      // Update the URL hash without adding a noisy history entry and
      // without triggering the browser's own jump (we've already scrolled).
      if (typeof window !== "undefined" && typeof history !== "undefined") {
        try {
          history.replaceState(null, "", `#${item.id}`);
        } catch {
          // Some sandbox environments throw on history manipulation —
          // the visual scroll is the important part; ignore the failure.
        }
      }
    },
    [items, reduce]
  );

  // Hide entirely on mobile when there are fewer than 3 sections.
  // (Spec: "Hide on mobile if fewer than 3 sections".) On md+ we still
  // render — a 2-item sub-nav is fine when there's horizontal room.
  if (items.length === 0) return null;
  const fewItems = items.length < 3;

  return (
    <nav
      aria-label="Practice area sections"
      data-practice-subnav
      className={cn(
        // Sticky just below the fixed h-20 (80px) main navbar.
        "sticky top-20 z-30",
        // Glass-panel treatment (warm ivory + backdrop blur) with a thin
        // bottom border to visually separate it from the content below.
        "border-b border-border/60 bg-ivory/85 backdrop-blur-md",
        fewItems && "md:block hidden",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ul
          role="list"
          className={cn(
            "flex items-center gap-x-6 overflow-x-auto",
            // Hide the horizontal scrollbar visually while keeping it
            // functional for direct-drag users.
            "[scrollbar-width:none] [-ms-overflow-style:none]",
            "[&::-webkit-scrollbar]:hidden",
            // Reserve enough vertical padding so the 2px underline (absolutely
            // positioned at the bottom of each <button>) has breathing room
            // below the text.
            "py-0"
          )}
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={item.id} className="flex-shrink-0">
                <button
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleJump(idx)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative inline-flex items-center py-3 px-1 text-sm font-medium transition-colors duration-200",
                    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brass/40 rounded-sm",
                    isActive
                      ? "text-charcoal"
                      : "text-stone hover:text-charcoal"
                  )}
                >
                  <span className="whitespace-nowrap">{item.label}</span>
                  {/* Brass underline that slides between items via layoutId */}
                  {isActive && (
                    <motion.span
                      layoutId="practice-subnav-active"
                      className="absolute left-0 right-0 -bottom-px h-0.5 origin-center bg-brass"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {/* Subtle right-edge gradient hint that there's more to scroll on
          mobile. Only visible when the container can overflow (md-). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-ivory/85 to-transparent md:hidden"
      />
    </nav>
  );
}
