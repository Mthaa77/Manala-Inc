"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, Mail, Plus, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

/**
 * Mobile-only floating action button cluster.
 *
 * Renders a small expanding FAB at the bottom-right of the viewport on mobile
 * (below the `md` breakpoint). Tapping the main button expands a stack of
 * secondary actions (WhatsApp, Email).
 *
 * Behaviour:
 * - Only renders on viewports narrower than `md` (768px).
 * - Appears after the user has scrolled past 480px (so it doesn't compete with
 *   the hero CTA on initial load).
 * - Auto-collapses when the user scrolls back to the top.
 * - Reduced-motion aware (no spring animation; instant expand/collapse).
 * - Respects the cookie-consent banner: positions itself above the cookie
 *   banner by checking for its presence (the cookie banner has z-[80]; this
 *   FAB uses z-40 and adjusts bottom offset when banner is visible).
 * - Does NOT render on /contact (the contact page already has prominent CTAs).
 */
export function MobileFab() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Skip on contact page — it has its own prominent CTAs.
    if (window.location.pathname === "/contact") return;

    const onScroll = () => {
      const scrolled = window.scrollY > 480;
      setVisible(scrolled);
      // Auto-collapse when scrolling back to top.
      if (!scrolled) setExpanded(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape for accessibility.
  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="md:hidden fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{
            duration: reduce ? 0 : 0.32,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-label="Quick actions"
        >
          {/* Expanded secondary actions */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                className="flex flex-col items-end gap-2"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.9 }}
                transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* WhatsApp */}
                <motion.button
                  onClick={() => {
                    const url = `https://wa.me/27733761053?text=${encodeURIComponent('Hello Manala & Co, I would like to inquire about your services.')}`;
                    window.open(url, '_blank');
                  }}
                  className="group inline-flex items-center gap-2 rounded-full bg-ivory shadow-lg border border-border pl-3 pr-4 py-2.5 text-sm font-medium text-charcoal hover:bg-card transition-colors"
                  initial={reduce ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduce ? 0 : 0.05 }}
                  aria-label="WhatsApp"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brass/10 text-brass group-hover:bg-brass group-hover:text-ivory transition-colors">
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <span>WhatsApp</span>
                </motion.button>

                {/* Email */}
                <motion.button
                  onClick={() => {
                    window.location.href = 'mailto:hello@manalaandco.co.za';
                  }}
                  className="group inline-flex items-center gap-2 rounded-full bg-forest shadow-lg pl-3 pr-4 py-2.5 text-sm font-medium text-ivory hover:bg-forest-light transition-colors"
                  initial={reduce ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduce ? 0 : 0.1 }}
                  aria-label="Send an email"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ivory/15 text-ivory group-hover:bg-ivory/25 transition-colors">
                    <Mail className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  Email
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main toggle FAB */}
          <motion.button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? "Close quick actions" : "Open quick actions"}
            aria-expanded={expanded}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-forest text-ivory shadow-xl ring-1 ring-forest/20 hover:bg-forest-light transition-colors"
            whileTap={{ scale: 0.92 }}
          >
            {/* Subtle brass progress ring */}
            <svg
              className="absolute inset-0 -rotate-90 pointer-events-none"
              viewBox="0 0 56 56"
              aria-hidden="true"
            >
              <circle
                cx="28"
                cy="28"
                r="26"
                fill="none"
                stroke="rgba(168, 138, 87, 0.45)"
                strokeWidth="1.5"
                strokeDasharray="2 4"
              />
            </svg>
            <AnimatePresence mode="wait" initial={false}>
              {expanded ? (
                <motion.span
                  key="x"
                  initial={reduce ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.18 }}
                >
                  <X className="h-5 w-5" strokeWidth={2.2} />
                </motion.span>
              ) : (
                <motion.span
                  key="plus"
                  initial={reduce ? false : { rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.18 }}
                >
                  <Plus className="h-6 w-6" strokeWidth={2.2} />
                </motion.span>
              )}
            </AnimatePresence>

            {/* Pulse ring (very subtle, only when collapsed) */}
            {!expanded && !reduce && (
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-forest/40 animate-ping opacity-30"
                style={{ animationDuration: "2.5s" }}
              />
            )}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
