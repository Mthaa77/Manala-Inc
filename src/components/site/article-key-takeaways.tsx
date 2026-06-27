"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ListChecks, ArrowRight } from "lucide-react";

interface ArticleKeyTakeawaysProps {
  takeaways: string[];
}

/**
 * Renders a styled "Key Takeaways" callout that sits at the top of an
 * article body. Designed for scanners — gives the reader the article's
 * core conclusions in 3-5 bullets before they commit to reading.
 *
 * Visual treatment: ivory-warm background, brass left rail, forest
 * numbered counters, subtle grain. Animates in on mount with a stagger.
 */
export function ArticleKeyTakeaways({ takeaways }: ArticleKeyTakeawaysProps) {
  const reduce = useReducedMotion();
  const headingId = useId();

  if (!takeaways || takeaways.length === 0) return null;

  return (
    <motion.aside
      aria-labelledby={headingId}
      aria-label="Key takeaways"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-12 overflow-hidden rounded-2xl border border-brass/25 bg-gradient-to-br from-ivory-warm to-brass/[0.04] p-6 md:p-8"
    >
      {/* Brass left rail */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brass via-brass/70 to-brass/30"
      />
      {/* Corner sparkle decoration */}
      <div
        aria-hidden="true"
        className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-brass/[0.08] blur-2xl pointer-events-none"
      />

      <div className="relative flex items-center gap-3 mb-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest/8 border border-forest/15 text-forest">
          <ListChecks className="h-4.5 w-4.5" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div>
          <h3
            id={headingId}
            className="font-serif text-lg md:text-xl font-semibold text-charcoal leading-tight"
          >
            Key Takeaways
          </h3>
          <p className="text-[11px] uppercase tracking-wider text-stone/80 mt-0.5">
            At a glance
          </p>
        </div>
      </div>

      <ol className="relative space-y-3">
        {takeaways.map((point, i) => (
          <motion.li
            key={i}
            initial={reduce ? false : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.4, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex items-start gap-3.5 group/takeaway"
          >
            <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-forest text-ivory text-[11px] font-semibold tabular-nums">
              {i + 1}
            </span>
            <span className="text-sm md:text-[15px] text-charcoal leading-relaxed flex-1">
              {point}
            </span>
            <ArrowRight
              className="mt-1 h-3.5 w-3.5 flex-shrink-0 text-brass opacity-0 -translate-x-1 transition-all duration-300 group-hover/takeaway:opacity-100 group-hover/takeaway:translate-x-0"
              aria-hidden="true"
            />
          </motion.li>
        ))}
      </ol>

      <p className="mt-5 pt-4 border-t border-brass/15 text-[11px] text-stone/70 italic leading-relaxed">
        These points are general information only — read the full article
        below for context and detail.
      </p>
    </motion.aside>
  );
}
