"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { practiceAreas } from "@/data/practiceAreas";
import { PracticeAreaCard } from "@/components/site/practice-area-card";
import { AnimatedSectionHeading, SubtleReveal } from "@/components/site/reveal";
import { CtaButton } from "@/components/site/cta-button";

/* ------------------------------------------------------------------ */
/* PracticeAreasGrid — vibrant, colourful, premium section              */
/* ------------------------------------------------------------------ */
/* Section features:                                                    */
/*  • Rich jewel-tone mesh background with floating colour orbs         */
/*  • Upgraded heading with gradient fill + animated underline          */
/*  • 3-column grid of themed practice-area cards                       */
/*  • Featured CTA card with animated conic gradient backdrop           */
/*  • Staggered entrance animations (gated by reduced-motion)           */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1] as const;

const FONT_DISPLAY =
  'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = "var(--font-jakarta), system-ui, -apple-system, sans-serif";
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

export function PracticeAreasGrid() {
  const reduce = useReducedMotion();

  return (
    <section className="py-20 md:py-28 bg-ivory-warm/40 relative overflow-hidden band-jewel-top">
      {/* -------- Vibrant jewel mesh background (atmospheric) ---------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mesh-jewel-light opacity-50 pointer-events-none"
      />

      {/* -------- Floating colour orbs (slow drift, reduced-motion safe) -- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -left-20 h-72 w-72 rounded-full bg-teal/[0.08] blur-3xl"
        style={{
          animation: reduce ? "none" : "orbFloat 18s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-amber/[0.08] blur-3xl"
        style={{
          animation: reduce ? "none" : "orbFloatSlow 22s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-[#7A2E2E]/[0.06] blur-3xl"
        style={{
          animation: reduce ? "none" : "orbFloat 20s ease-in-out infinite reverse",
        }}
      />

      {/* -------- Brass hairline accent at top of section --------------- */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(168, 138, 87, 0.4), rgba(15, 107, 102, 0.3), rgba(216, 155, 63, 0.4), transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        {/* -------- Section heading + CTA ------------------------------- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <AnimatedSectionHeading
            eyebrow="Practice Areas"
            title="Integrated expertise across five core disciplines."
            description="From workplace disputes to forensic investigations, our practice areas are designed to meet the legal and regulatory challenges faced by modern organisations."
            gradient
            gradientVariant="jewel"
          />
          <SubtleReveal delay={0.2} className="hidden md:block flex-shrink-0">
            <CtaButton
              href="/practice-areas"
              variant="outline"
              withArrow
              className="shadow-teal hover:shadow-teal-lg hover:border-teal/60"
            >
              All Practice Areas
            </CtaButton>
          </SubtleReveal>
        </div>

        {/* -------- Vibrant theme legend (colour key) ------------------- */}
        <SubtleReveal delay={0.1} className="mb-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <span
              className="text-[10px] uppercase tracking-luxury text-stone/60"
              style={{ fontFamily: FONT_MONO }}
            >
              Colour key
            </span>
            {[
              { label: "Employment", colour: "#0F6B66" },
              { label: "Competition", colour: "#D89B3F" },
              { label: "Litigation", colour: "#7A2E2E" },
              { label: "Public Law", colour: "#2A3A2E" },
              { label: "Forensics", colour: "#B07556" },
            ].map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-1.5 text-stone/70"
                style={{ fontFamily: FONT_UI }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.colour }}
                  aria-hidden="true"
                />
                {item.label}
              </span>
            ))}
          </div>
        </SubtleReveal>

        {/* -------- Cards grid ----------------------------------------- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area, i) => (
            <PracticeAreaCard
              key={area.slug}
              area={area}
              index={i}
              featured={i === 0}
            />
          ))}

          {/* -------- Vibrant CTA card with animated conic gradient ---- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
            className="relative p-8 md:p-10 rounded-2xl overflow-hidden group shadow-premium-lg hover:shadow-forest-lg transition-shadow duration-500"
          >
            {/* Animated conic gradient backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-charcoal"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-60"
              style={{
                background:
                  "conic-gradient(from 0deg at 80% 20%, #0F6B66 0deg, #2A9D97 40deg, #D89B3F 100deg, #B07556 160deg, #7A2E2E 220deg, #2A3A2E 280deg, #0F6B66 360deg)",
                animation: reduce ? "none" : "paCardSpin 30s linear infinite",
                filter: "blur(40px)",
                transform: "scale(1.3)",
              }}
            />
            {/* Dark overlay for text legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-charcoal/75"
            />
            {/* Subtle grain */}
            <div
              aria-hidden="true"
              className="absolute inset-0 cine-grain opacity-40 pointer-events-none"
            />

            <div className="relative h-full flex flex-col justify-between text-ivory">
              <div>
                {/* Eyebrow with sparkles icon */}
                <span
                  className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-luxury text-gradient-teal-amber"
                  style={{ fontFamily: FONT_MONO }}
                >
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Multidisciplinary
                </span>

                <h3
                  className="text-2xl md:text-3xl font-semibold mt-5 mb-4 leading-tight text-ivory"
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontOpticalSizing: "auto",
                    fontVariationSettings: '"opsz" 36',
                    letterSpacing: "-0.02em",
                    textShadow:
                      "0 2px 8px rgba(21,20,15,0.4), 0 12px 40px -8px rgba(21,20,15,0.3)",
                  }}
                >
                  Need guidance across more than one area?
                </h3>

                <p
                  className="text-sm md:text-base text-ivory/75 leading-relaxed"
                  style={{ fontFamily: FONT_UI }}
                >
                  Our integrated approach means you can address related legal
                  and financial matters with a single coordinated team —
                  reducing friction, cost and risk.
                </p>
              </div>

              {/* CTA row with animated arrow */}
              <div className="mt-8 flex items-center gap-4">
                <a
                  href="/contact"
                  className="group/cta inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-teal via-teal-light to-amber text-ivory text-sm font-semibold uppercase tracking-luxury shadow-teal hover:shadow-teal-lg transition-all duration-500 hover:scale-[1.02]"
                  style={{ fontFamily: FONT_UI }}
                >
                  Discuss your matter
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-500 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>
                <a
                  href="/practice-areas"
                  className="text-sm text-ivory/60 hover:text-amber transition-colors duration-300 underline-offset-4 hover:underline"
                  style={{ fontFamily: FONT_UI }}
                >
                  Browse all
                </a>
              </div>

              {/* Bottom decorative line */}
              <div
                aria-hidden="true"
                className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-teal-light/30 to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
