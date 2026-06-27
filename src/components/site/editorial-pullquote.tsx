"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface EditorialPullquoteProps {
  quote: string;
  attribution?: string; // default: "Manala & Co Incorporated"
  location?: string; // default: "Pretoria · South Africa"
  tagline?: string; // optional secondary line
  className?: string;
}

/**
 * EditorialPullquote
 *
 * A high-impact, cinematic editorial pullquote section. Renders a large serif
 * quote centered on a warm gradient with a faint grain overlay, a decorative
 * oversized opening quotation mark, vertical brass hairlines framing the
 * quote at desktop widths, and a small brass dot pattern above the quote.
 *
 * Entrance animation is staggered: the quotation mark fades in first, then
 * the quote text, then the attribution — using Framer Motion `whileInView`.
 * Reduced-motion users see the full content rendered immediately, no motion.
 *
 * Voice: philosophical / methodological. Never attribute to a named
 * individual — attribution is to the firm only, to avoid fabricating
 * attorney quotes.
 */
export function EditorialPullquote({
  quote,
  attribution = "Manala & Co Incorporated",
  location = "Pretoria · South Africa",
  tagline,
  className,
}: EditorialPullquoteProps) {
  const reduce = useReducedMotion();

  // Shared easing — matches the rest of the site's reveal cadence.
  const ease = [0.22, 1, 0.36, 1] as const;

  // Staggered entrance variants — quote mark → quote → attribution.
  const markVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 8 },
    visible: {
      opacity: 0.35,
      y: 0,
      transition: { duration: 0.8, ease },
    },
  };

  const quoteVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: reduce ? 0 : 0.15, ease },
    },
  };

  const attributionVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: reduce ? 0 : 0.45, ease },
    },
  };

  const dotVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        delay: reduce ? 0 : 0.05,
        ease,
        staggerChildren: reduce ? 0 : 0.08,
      },
    },
  };

  const dotItemVariants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 0.6 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease },
    },
  };

  const viewport = { once: true, margin: "-80px" } as const;

  return (
    <section
      className={cn(
        "relative overflow-hidden grain-overlay band-jewel-top",
        // Subtle warm gradient — gives the section depth without
        // competing with the dark forest positioning section above.
        "bg-gradient-to-b from-ivory via-ivory-warm/40 to-ivory",
        className
      )}
      aria-label="Editorial pullquote"
    >
      {/* Vibrant jewel mesh overlay — multi-colour atmospheric depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mesh-jewel-light opacity-45 pointer-events-none"
      />

      {/* Ambient colour orbs — teal + brass + copper for richness */}
      <div aria-hidden className="absolute top-1/4 -left-20 w-[320px] h-[320px] rounded-full opacity-[0.05] blur-3xl bg-teal pointer-events-none" />
      <div aria-hidden className="absolute bottom-1/4 -right-20 w-[360px] h-[360px] rounded-full opacity-[0.06] blur-3xl bg-brass pointer-events-none" />
      <div aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full opacity-[0.03] blur-3xl bg-copper pointer-events-none" />
      {/* Decorative vertical brass hairlines — desktop-only newspaper-style framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-8 hidden lg:block"
      >
        <div className="h-32 w-px bg-brass/30" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-8 hidden lg:block"
      >
        <div className="h-32 w-px bg-brass/30" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 py-24 md:py-32 text-center">
        {/* Brass dot pattern above the quote mark */}
        <motion.div
          aria-hidden="true"
          className="mb-8 flex flex-col items-center gap-1.5"
          variants={dotVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              variants={dotItemVariants}
              className="block h-1 w-1 rounded-full bg-brass/60"
            />
          ))}
        </motion.div>

        {/* Oversized decorative opening quotation mark — vibrant jewel gradient fill */}
        <motion.div
          aria-hidden="true"
          className="font-serif leading-[0.8] select-none text-gradient-jewel"
          style={{
            fontSize: "clamp(6rem, 14vw, 9.5rem)",
            fontFamily: "var(--font-fraunces), var(--font-cormorant), Georgia, serif",
            fontOpticalSizing: "auto",
            fontVariationSettings: '"opsz" 144',
          }}
          variants={markVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <span className="block">&ldquo;</span>
        </motion.div>

        {/* The quote itself — Fraunces display serif with subtle warm shadow */}
        <motion.blockquote
          variants={quoteVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className={cn(
            "mx-auto font-serif font-medium text-charcoal leading-[1.2]",
            "tracking-[-0.01em] text-balance",
            // Slight negative top margin to optically tuck the quote under
            // the decorative quotation mark.
            "-mt-4 md:-mt-6",
            "text-3xl md:text-4xl lg:text-5xl",
            "max-w-[860px]"
          )}
          style={{
            fontFamily: "var(--font-fraunces), var(--font-cormorant), Georgia, serif",
            fontOpticalSizing: "auto",
            fontVariationSettings: '"opsz" 60, "SOFT" 0, "WONK" 0',
            textShadow: "0 2px 4px rgba(28,27,25,0.06), 0 16px 40px -10px rgba(168,138,87,0.18)",
          }}
        >
          {quote}
        </motion.blockquote>

        {/* Brass hairline divider */}
        <motion.div
          aria-hidden="true"
          className="mx-auto my-6 h-px w-12 bg-brass"
          variants={attributionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        />

        {/* Attribution */}
        <motion.figcaption
          variants={attributionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-xs font-medium uppercase tracking-luxury text-stone">
            — {attribution}
          </span>
          <span className="text-xs uppercase tracking-luxury text-stone/70">
            {location}
          </span>
          {tagline && (
            <span className="mt-2 font-serif text-sm italic text-stone/80">
              {tagline}
            </span>
          )}
        </motion.figcaption>
      </div>
    </section>
  );
}
