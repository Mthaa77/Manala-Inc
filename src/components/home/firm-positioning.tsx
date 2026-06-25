"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SubtleReveal } from "@/components/site/reveal";
import { CtaButton } from "@/components/site/cta-button";

export function FirmPositioning() {
  const reduce = useReducedMotion();

  return (
    <section className="relative py-20 md:py-32 bg-ivory overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: editorial statement */}
          <div className="lg:col-span-7">
            <SubtleReveal>
              <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-6 block">
                Firm Positioning
              </span>
            </SubtleReveal>
            <SubtleReveal delay={0.08}>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] text-charcoal text-balance">
                Built for complexity.{" "}
                <span className="text-forest">Trusted for clarity.</span>
              </h2>
            </SubtleReveal>

            {/* Animated vertical progress line */}
            <div className="mt-10 flex gap-6">
              <div className="relative w-px flex-shrink-0">
                <div className="absolute inset-0 bg-border" />
                <motion.div
                  className="absolute top-0 left-0 right-0 bg-gradient-to-b from-brass via-forest to-transparent origin-top"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: "100%", position: "absolute" }}
                />
              </div>
              <div className="flex-1 pt-1 space-y-8">
                <SubtleReveal delay={0.2}>
                  <p className="text-base md:text-lg text-stone leading-relaxed text-pretty">
                    Manala & Co Incorporated is a majority black-owned,
                    multidisciplinary law firm structured around the reality that
                    the matters clients face rarely fit neatly into a single
                    discipline.
                  </p>
                </SubtleReveal>
                <SubtleReveal delay={0.3}>
                  <p className="text-base md:text-lg text-stone leading-relaxed text-pretty">
                    We combine legal counsel with financial and accounting
                    perspective, supporting corporate executives, business owners,
                    regulated entities and parties involved in disputes — with
                    discretion, strategic focus and a commitment to transformation
                    in the South African legal profession.
                  </p>
                </SubtleReveal>
                <SubtleReveal delay={0.4}>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <CtaButton href="/about" variant="outline">
                      About the Firm
                    </CtaButton>
                    <CtaButton href="/team" variant="ghost">
                      Meet Our Team
                    </CtaButton>
                  </div>
                </SubtleReveal>
              </div>
            </div>
          </div>

          {/* Right: stat panels */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {[
                { stat: "5", label: "Core practice areas", sub: "Employment, competition, litigation, public law, forensics" },
                { stat: "2", label: "Integrated disciplines", sub: "Legal + financial/accounting perspective" },
                { stat: "100%", label: "Majority black-owned", sub: "Transformation-led positioning" },
                { stat: "1", label: "Coordinated team", sub: "Single mandate, integrated advice" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`p-6 rounded-2xl border border-border bg-card ${
                    i % 2 === 1 ? "mt-8" : ""
                  }`}
                >
                  <div className="font-serif text-4xl md:text-5xl font-semibold text-forest mb-2">
                    {item.stat}
                  </div>
                  <div className="text-sm font-medium text-charcoal mb-1">
                    {item.label}
                  </div>
                  <div className="text-xs text-stone leading-relaxed">
                    {item.sub}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
