"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { teamMembers } from "@/data/team";
import { TeamCard } from "@/components/site/team-card";
import { AnimatedSectionHeading, SubtleReveal } from "@/components/site/reveal";
import { CtaButton } from "@/components/site/cta-button";
import { CountUp } from "@/components/site/count-up";

/* ------------------------------------------------------------------ */
/*  Team Preview — homepage "Our Team" section                          */
/* ------------------------------------------------------------------ */
/*  Premium interactive layout:                                         */
/*  • Editorial group-photo banner with parallax + layered scrims       */
/*    + an interactive "team at a glance" stats glass-card overlay      */
/*  • Count-up stats strip (3 professionals · 5 disciplines · 1 team)   */
/*  • Premium interactive team cards (3D tilt, Ken Burns, bio reveal)   */
/*  • Rich atmospheric mesh background + drifting orbs                  */
/* ------------------------------------------------------------------ */

const FONT_DISPLAY =
  'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';
const FONT_UI = "var(--font-jakarta), system-ui, -apple-system, sans-serif";

const EASE = [0.22, 1, 0.36, 1] as const;

const STATS = [
  { value: 3, suffix: "", label: "Legal professionals", sub: "A focused, senior team" },
  { value: 5, suffix: "", label: "Practice disciplines", sub: "One coordinated structure" },
  { value: 1, suffix: "", label: "Integrated team", sub: "Not adjacent practices" },
  { value: 100, suffix: "%", label: "Black-owned", sub: "Majority black-owned firm" },
];

export function TeamPreview() {
  const reduce = useReducedMotion();
  const preview = teamMembers.slice(0, 3);
  const bannerRef = useRef<HTMLDivElement>(null);

  // Parallax on the group photo
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });
  const yImage = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -40, reduce ? 0 : 40]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 1.08, reduce ? 1 : 1.18]);
  // Stats card drifts at a different rate — parallax depth
  const yStats = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 20, reduce ? 0 : -30]);

  return (
    <section className="relative py-16 md:py-24 bg-ivory overflow-hidden band-jewel-top">
      {/* ---- Atmospheric mesh background ---- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mesh-jewel-light opacity-40 pointer-events-none"
      />
      {/* Drifting accent orbs */}
      <div
        aria-hidden
        className="absolute top-20 -left-20 w-[360px] h-[360px] rounded-full opacity-[0.07] blur-3xl bg-brass pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute bottom-20 -right-20 w-[400px] h-[400px] rounded-full opacity-[0.06] blur-3xl bg-forest pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full opacity-[0.04] blur-3xl bg-teal pointer-events-none"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        {/* ---- Section heading + CTA ---- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <AnimatedSectionHeading
            eyebrow="Our Team"
            title="A focused team built for serious matters."
            description="Experienced legal professionals committed to integrated, client-focused counsel."
            gradient
            gradientVariant="teal-amber"
          />
          <SubtleReveal delay={0.2} className="hidden md:block flex-shrink-0">
            <CtaButton
              href="/team"
              variant="outline"
              withArrow
              className="shadow-teal hover:shadow-teal-lg hover:border-teal/40"
            >
              Meet Our Team
            </CtaButton>
          </SubtleReveal>
        </div>

        {/* ---- Editorial group banner + interactive stats overlay ---- */}
        <SubtleReveal delay={0.1}>
          <div
            ref={bannerRef}
            className="relative rounded-2xl overflow-hidden shadow-teal-lg border border-teal/15 mb-14 md:mb-16 group"
          >
            {/* Parallax image layer */}
            <motion.div
              style={{ y: yImage, scale: scaleImage }}
              className="absolute inset-0"
            >
              <Image
                src="/images/team-group-1600.jpg"
                alt="The Manala & Co Incorporated team — six legal professionals in formal attire, photographed in studio"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
                className="object-cover object-center"
                quality={85}
              />
            </motion.div>

            {/* Gradient scrims */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(28,27,25,0.90) 0%, rgba(28,27,25,0.45) 28%, rgba(28,27,25,0.05) 55%, transparent 100%)",
              }}
            />
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none opacity-60 mix-blend-soft-light"
              style={{
                background:
                  "linear-gradient(135deg, rgba(168,138,87,0.35) 0%, transparent 40%, rgba(61,81,66,0.30) 100%)",
              }}
            />

            {/* Top-left editorial label */}
            <div className="absolute top-5 left-5 md:top-7 md:left-7 flex items-center gap-2.5 z-20">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory/10 backdrop-blur-md border border-brass/30">
                <span className="h-1.5 w-1.5 rounded-full bg-brass animate-pulse" />
                <span
                  className="text-[10px] uppercase tracking-[0.22em] text-amber"
                  style={{ fontFamily: FONT_MONO }}
                >
                  Official Portrait
                </span>
              </span>
            </div>

            {/* Top-right year stamp */}
            <div className="absolute top-5 right-5 md:top-7 md:right-7 z-20">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-charcoal/30 backdrop-blur-md border border-ivory/15">
                <span
                  className="text-[10px] uppercase tracking-[0.22em] text-ivory/90"
                  style={{ fontFamily: FONT_MONO }}
                >
                  Manala &amp; Co · 2026
                </span>
              </span>
            </div>

            {/* Bottom caption + stats glass-card */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-12 z-20">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                {/* Left: caption */}
                <div className="max-w-2xl">
                  <div
                    className="text-[10px] uppercase tracking-[0.24em] text-amber/90 mb-2.5 flex items-center gap-2"
                    style={{ fontFamily: FONT_MONO }}
                  >
                    <span className="h-px w-6 bg-brass/60" />
                    The team behind your matter
                  </div>
                  <h3
                    className="text-ivory leading-[1.08] tracking-[-0.015em] text-balance"
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 500,
                      fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
                      fontOpticalSizing: "auto",
                      fontVariationSettings: '"opsz" 60',
                    }}
                  >
                    One coordinated team —{" "}
                    <span className="italic text-gradient-amber-soft">
                      not adjacent practices.
                    </span>
                  </h3>
                  <p
                    className="mt-3 text-ivory/75 text-sm md:text-base max-w-lg leading-relaxed"
                    style={{ fontFamily: FONT_UI }}
                  >
                    A multidisciplinary group combining legal counsel with
                    financial perspective, photographed at our Pretoria studio.
                  </p>
                </div>

                {/* Right: interactive stats glass-card (parallax drift) */}
                <motion.div
                  style={{ y: yStats }}
                  className="flex-shrink-0 w-full lg:w-auto"
                >
                  <div className="rounded-xl bg-ivory/8 backdrop-blur-xl border border-ivory/15 p-5 md:p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]">
                    <div
                      className="text-[10px] uppercase tracking-[0.2em] text-amber/90 mb-4 flex items-center gap-2"
                      style={{ fontFamily: FONT_MONO }}
                    >
                      <span className="h-px w-5 bg-brass/60" />
                      Team at a glance
                    </div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4 lg:gap-x-8">
                      {STATS.slice(0, 2).map((s) => (
                        <div key={s.label}>
                          <div
                            className="text-ivory leading-none"
                            style={{
                              fontFamily: FONT_DISPLAY,
                              fontWeight: 500,
                              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                              letterSpacing: "-0.02em",
                            }}
                          >
                            <CountUp value={s.value} suffix={s.suffix} />
                          </div>
                          <div
                            className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-ivory/70 font-medium"
                            style={{ fontFamily: FONT_MONO }}
                          >
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Corner accent marks */}
            <span aria-hidden className="absolute top-3 left-3 h-5 w-5 border-t border-l border-brass/50 z-20" />
            <span aria-hidden className="absolute top-3 right-3 h-5 w-5 border-t border-r border-brass/50 z-20" />
            <span aria-hidden className="absolute bottom-3 left-3 h-5 w-5 border-b border-l border-brass/50 z-20" />
            <span aria-hidden className="absolute bottom-3 right-3 h-5 w-5 border-b border-r border-brass/50 z-20" />

            {/* Aspect ratio spacer */}
            <div className="relative w-full aspect-[16/10] md:aspect-[2/1]" />
          </div>
        </SubtleReveal>

        {/* ---- Full stats strip (count-up) ---- */}
        <SubtleReveal delay={0.15}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/60 rounded-2xl overflow-hidden border border-border/60 mb-14 md:mb-16">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : i * 0.08, ease: EASE }}
                className="bg-ivory p-5 md:p-6 text-center group hover:bg-ivory-warm/60 transition-colors duration-500"
              >
                <div
                  className="text-gradient-teal-amber leading-none"
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 500,
                    fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  <CountUp value={s.value} suffix={s.suffix} />
                </div>
                <div
                  className="mt-2 text-[10px] md:text-[11px] uppercase tracking-[0.16em] text-charcoal font-semibold"
                  style={{ fontFamily: FONT_MONO }}
                >
                  {s.label}
                </div>
                <div className="mt-1 text-[11px] text-stone leading-snug" style={{ fontFamily: FONT_UI }}>
                  {s.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </SubtleReveal>

        {/* ---- Individual team member cards (premium interactive) ---- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {preview.map((member, i) => (
            <TeamCard key={member.slug} member={member} index={i} />
          ))}
        </div>

        <SubtleReveal delay={0.3} className="mt-12 md:hidden">
          <CtaButton
            href="/team"
            variant="outline"
            withArrow
            className="w-full shadow-teal hover:shadow-teal-lg hover:border-teal/40"
          >
            Meet Our Team
          </CtaButton>
        </SubtleReveal>
      </div>
    </section>
  );
}
