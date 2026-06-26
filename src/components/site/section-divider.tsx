"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * SectionDivider — an ornamental 3-piece brass divider used between major
 * page sections. Renders a centered horizontal arrangement of:
 *
 *   ───  •  ─────────  •  ───
 *
 * Three brass elements with varying weights, separated by two small brass
 * dots. The composition is intentionally asymmetric (short line / dot /
 * long line / dot / short line) to feel editorial rather than mechanical.
 *
 * Variants:
 *  - `default`  — centered, used between full-width sections
 *  - `left`     — left-aligned, used at the start of a section heading block
 *  - `compact`  — smaller, used in tighter spaces (e.g. inside cards)
 *
 * Animation: a subtle width-sweep reveal on the long line, gated by
 * `whileInView` and `useReducedMotion`. The dots fade + scale in with a
 * small stagger.
 *
 * Accessibility: the divider is purely decorative — `aria-hidden="true"`
 * and `role="presentation"`.
 */

interface SectionDividerProps {
  variant?: "default" | "left" | "compact";
  className?: string;
}

export function SectionDivider({
  variant = "default",
  className,
}: SectionDividerProps) {
  const reduceMotion = useReducedMotion();

  // Sizing per variant.
  const sizes = {
    default: {
      shortLine: "h-px w-10",
      longLine: "h-px w-24",
      dot: "h-1.5 w-1.5",
      gap: "gap-3",
    },
    left: {
      shortLine: "h-px w-8",
      longLine: "h-px w-16",
      dot: "h-1 w-1",
      gap: "gap-2.5",
    },
    compact: {
      shortLine: "h-px w-6",
      longLine: "h-px w-12",
      dot: "h-1 w-1",
      gap: "gap-2",
    },
  }[variant];

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex items-center",
        sizes.gap,
        variant === "left" ? "justify-start" : "justify-center",
        className,
      )}
    >
      {/* Short line (left) */}
      <motion.span
        className={cn("bg-brass/50", sizes.shortLine)}
        initial={reduceMotion ? false : { opacity: 0, scaleX: 0 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "right" }}
      />
      {/* Dot (left) */}
      <motion.span
        className={cn("rounded-full bg-brass/70", sizes.dot)}
        initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.4,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
      {/* Long line (centre) — sweeps in from the left */}
      <motion.span
        className={cn("bg-brass", sizes.longLine)}
        initial={reduceMotion ? false : { opacity: 0, scaleX: 0 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.6,
          delay: 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: "left" }}
      />
      {/* Dot (right) */}
      <motion.span
        className={cn("rounded-full bg-brass/70", sizes.dot)}
        initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.4,
          delay: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
      {/* Short line (right) */}
      <motion.span
        className={cn("bg-brass/50", sizes.shortLine)}
        initial={reduceMotion ? false : { opacity: 0, scaleX: 0 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.4,
          delay: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: "left" }}
      />
    </div>
  );
}
