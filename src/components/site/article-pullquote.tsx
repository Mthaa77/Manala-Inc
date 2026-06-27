"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ArticlePullquoteProps {
  /** The quote text (no surrounding quotation marks — they're added decoratively). */
  quote: string;
  /** Optional attribution line, e.g. "Editorial perspective". */
  attribution?: string;
  className?: string;
}

/**
 * ArticlePullquote
 *
 * A compact inline pull-quote for use within article body content
 * (between paragraphs). Smaller and more typographic than the
 * full-width `EditorialPullquote` section component — designed to
 * break up long-form reading with a visual pause, not to dominate.
 *
 * Visual treatment:
 *   - Oversized decorative opening quote mark (brass, faint)
 *   - Serif quote text in charcoal, larger than body
 *   - Optional attribution in tracked uppercase stone
 *   - Left brass accent bar (full height of the quote)
 *   - Subtle warm ivory background with a faint grain
 *
 * Animation: simple whileInView fade + small upward translate,
 * respecting reduced-motion.
 *
 * Voice: structural / methodological. Never used to fabricate quotes
 * from named individuals.
 */
export function ArticlePullquote({
  quote,
  attribution,
  className,
}: ArticlePullquoteProps) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <motion.aside
      aria-label="Editorial pull-quote"
      initial={{ opacity: 0, y: reduce ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease }}
      className={cn(
        "relative my-10 overflow-hidden rounded-2xl border border-brass/20 bg-ivory-warm/40 p-6 md:p-8 grain-overlay",
        className,
      )}
    >
      {/* Left brass accent bar — editorial framing */}
      <span
        aria-hidden="true"
        className="absolute top-6 bottom-6 left-0 w-px bg-gradient-to-b from-transparent via-brass/50 to-transparent"
      />

      {/* Decorative oversized opening quotation mark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 left-5 font-serif leading-none text-brass/30 select-none"
        style={{ fontSize: "4rem" }}
      >
        &ldquo;
      </span>

      {/* Brass corner micro-glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-brass/[0.06] blur-2xl"
      />

      <div className="relative pl-4">
        <blockquote
          className="font-serif text-lg md:text-xl font-medium text-charcoal leading-snug text-balance"
        >
          {quote}
        </blockquote>
        {attribution && (
          <figcaption className="mt-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-luxury text-stone">
            <span aria-hidden="true" className="h-px w-6 bg-brass/60" />
            {attribution}
          </figcaption>
        )}
      </div>
    </motion.aside>
  );
}
