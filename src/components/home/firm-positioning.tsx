"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SubtleReveal } from "@/components/site/reveal";
import { CtaButton } from "@/components/site/cta-button";
import { CountUp } from "@/components/site/count-up";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Premium font constants (Tailwind 4 safe)                           */
/* ------------------------------------------------------------------ */
const FONT_DISPLAY =
  'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';
const FONT_UI = "var(--font-jakarta), system-ui, -apple-system, sans-serif";

const stats = [
  {
    stat: 5,
    suffix: "",
    label: "Core practice areas",
    sub: "Employment, competition, litigation, public law, forensics",
  },
  {
    stat: 2,
    suffix: "",
    label: "Integrated disciplines",
    sub: "Legal + financial/accounting perspective",
  },
  {
    stat: 100,
    suffix: "%",
    label: "Majority black-owned",
    sub: "Transformation-led positioning",
  },
  {
    stat: 1,
    suffix: "",
    label: "Coordinated team",
    sub: "Single mandate, integrated advice",
  },
];

export function FirmPositioning() {
  const reduce = useReducedMotion();
  const imageRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on the partners portrait
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const yImage = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -30, reduce ? 0 : 30]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 1.06, reduce ? 1 : 1.14]);

  return (
    <section className="relative py-16 md:py-24 bg-ivory overflow-hidden grain-overlay band-jewel-top">
      {/* Rich aurora mesh overlay — atmospheric depth (jewel tones) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mesh-aurora opacity-50 pointer-events-none"
      />

      {/* Dot grid background pattern — architectural rhythm at low opacity */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(28, 27, 25, 0.08) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, black 30%, transparent 80%)",
        }}
      />

      {/* Ambient architectural guide lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
        fill="none"
        aria-hidden="true"
      >
        <line x1="100" y1="0" x2="100" y2="800" stroke="#1C1B19" strokeWidth="1" />
        <line x1="1100" y1="0" x2="1100" y2="800" stroke="#1C1B19" strokeWidth="1" />
      </svg>

      {/* Top section divider — brass sweep */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/20 to-transparent" />

      {/* Ambient atmospheric orbs */}
      <div aria-hidden="true" className="absolute -top-40 right-[10%] w-[500px] h-[500px] rounded-full bg-forest/[0.04] blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="absolute -bottom-40 left-[5%] w-[400px] h-[400px] rounded-full bg-brass/[0.05] blur-3xl pointer-events-none" />

      {/* Subtle vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 30% 50%, transparent 40%, rgba(28, 27, 25, 0.03) 100%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: editorial statement */}
          <div className="lg:col-span-7">
            <SubtleReveal>
              <span
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-brass mb-6 block"
                style={{ fontFamily: "var(--font-plex-mono), ui-monospace, monospace" }}
              >
                Firm Positioning
              </span>
            </SubtleReveal>
            <SubtleReveal delay={0.08}>
              <h2
                className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] text-charcoal text-balance"
                style={{
                  fontFamily:
                    "var(--font-fraunces), var(--font-cormorant), Georgia, serif",
                  letterSpacing: "-0.015em",
                  fontOpticalSizing: "auto",
                  fontVariationSettings:
                    '"opsz" 60, "SOFT" 0, "WONK" 0',
                }}
              >
                Built for complexity.{" "}
                <span className="relative inline-block text-gradient-aurora-rich">
                  Trusted for clarity.
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    height="10"
                    viewBox="0 0 200 10"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 5 Q50 1 100 5 T200 5"
                      stroke="#A88A57"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </span>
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

          {/* Right: partners portrait + stat panels */}
          <div className="lg:col-span-5">
            {/* ---- Partners portrait — editorial feature ---- */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: reduce ? 0 : 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-2xl overflow-hidden shadow-teal-lg border border-teal/20 mb-6 group"
            >
              <div ref={imageRef} className="relative aspect-[4/3] overflow-hidden">
                <motion.div
                  style={{ y: yImage, scale: scaleImage }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/images/partners-1024.jpg"
                    alt="Two partners of Manala & Co Incorporated in conversation — leadership and collaboration at the firm"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                    quality={85}
                  />
                </motion.div>

                {/* Warm gradient overlay — harmonizes ambient lighting with site palette */}
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(28,27,25,0.82) 0%, rgba(28,27,25,0.30) 38%, rgba(61,81,66,0.12) 70%, transparent 100%)",
                  }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none opacity-50 mix-blend-soft-light"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(168,138,87,0.40) 0%, transparent 45%, rgba(15,107,102,0.32) 100%)",
                  }}
                />

                {/* Top-left label */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ivory/10 backdrop-blur-md border border-brass/25">
                    <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                    <span
                      className="text-[9px] uppercase tracking-[0.22em] text-amber"
                      style={{ fontFamily: FONT_MONO }}
                    >
                      Leadership
                    </span>
                  </span>
                </div>

                {/* Bottom caption */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <div
                    className="text-[9px] uppercase tracking-[0.24em] text-amber/90 mb-1.5 flex items-center gap-2"
                    style={{ fontFamily: FONT_MONO }}
                  >
                    <span className="h-px w-5 bg-brass/60" />
                    The people behind the practice
                  </div>
                  <div
                    className="text-ivory leading-tight text-balance"
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontStyle: "italic",
                      fontWeight: 500,
                      fontSize: "clamp(1.05rem, 1.6vw, 1.35rem)",
                      fontOpticalSizing: "auto",
                      fontVariationSettings: '"opsz" 36',
                    }}
                  >
                    Strategic counsel, delivered with{" "}
                    <span className="text-gradient-amber-soft not-italic font-semibold">
                      commercial instinct.
                    </span>
                  </div>
                </div>

                {/* Corner accent marks */}
                <span aria-hidden className="absolute top-2.5 left-2.5 h-4 w-4 border-t border-l border-brass/50" />
                <span aria-hidden className="absolute top-2.5 right-2.5 h-4 w-4 border-t border-r border-brass/50" />
                <span aria-hidden className="absolute bottom-2.5 left-2.5 h-4 w-4 border-b border-l border-brass/50" />
                <span aria-hidden className="absolute bottom-2.5 right-2.5 h-4 w-4 border-b border-r border-brass/50" />
              </div>
            </motion.div>

            {/* ---- Stat panels — premium gradient cards with count-up ---- */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((item, i) => {
                const isDark = i % 2 === 0;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: reduce ? 0 : 0.6,
                      delay: reduce ? 0 : 0.15 + i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={reduce ? undefined : { y: -6 }}
                    className={cn(
                      "group relative p-6 rounded-2xl border overflow-hidden",
                      "transition-[box-shadow,border-color] duration-500",
                      isDark
                        ? "bg-gradient-forest border-white/[0.06] shadow-teal hover:shadow-teal-lg hover:border-teal/30"
                        : "bg-gradient-ivory border-border shadow-amber hover:shadow-teal-lg hover:border-amber/30",
                      i % 2 === 1 ? "mt-8" : ""
                    )}
                  >
                    {/* Brass gradient hairline — draws across on scroll-into-view (scaleX 0→1, origin-left) */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{
                        duration: reduce ? 0 : 0.9,
                        delay: reduce ? 0 : 0.3 + i * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ transformOrigin: "left" }}
                      className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brass-deep via-brass to-copper-deep z-20"
                    />

                    {/* Glow pulse accent dot (brass) */}
                    <motion.span
                      aria-hidden="true"
                      className="absolute top-4 right-4 h-2 w-2 rounded-full bg-brass z-20"
                      style={{
                        boxShadow: isDark
                          ? "0 0 14px 2px rgba(168, 138, 87, 0.55)"
                          : "0 0 10px 1px rgba(168, 138, 87, 0.45)",
                      }}
                      animate={
                        reduce
                          ? undefined
                          : {
                              opacity: [0.45, 1, 0.45],
                              scale: [0.8, 1.2, 0.8],
                            }
                      }
                      transition={
                        reduce
                          ? undefined
                          : {
                              duration: 2.6,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: i * 0.35,
                            }
                      }
                    />

                    {/* Hover gradient overlay */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl pointer-events-none",
                        isDark
                          ? "bg-gradient-to-br from-brass/[0.10] via-transparent to-ivory/[0.05]"
                          : "bg-gradient-to-br from-forest/[0.04] via-transparent to-brass/[0.03]"
                      )}
                    />

                    {/* Corner glow on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-8 -right-8 h-16 w-16 rounded-full bg-brass/15 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    />

                    {/* Stat number — Cormorant Garamond, large bold */}
                    <div
                      className={cn(
                        "relative mb-2 transition-transform duration-500 group-hover:scale-105 origin-left",
                        isDark ? "text-brass-pale" : "text-gradient-forest"
                      )}
                      style={{
                        fontFamily: "var(--font-cormorant), Georgia, serif",
                        fontSize: "clamp(2.25rem, 5vw, 3rem)",
                        fontWeight: 600,
                        lineHeight: 1,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      <CountUp
                        value={item.stat}
                        suffix={item.suffix}
                        delay={0.2 + i * 0.1}
                      />
                    </div>

                    {/* Label — IBM Plex Mono */}
                    <div
                      className={cn(
                        "relative text-[11px] uppercase tracking-[0.18em] mb-1.5",
                        isDark ? "text-ivory" : "text-charcoal"
                      )}
                      style={{
                        fontFamily: "var(--font-plex-mono), ui-monospace, monospace",
                      }}
                    >
                      {item.label}
                    </div>

                    {/* Sub caption — IBM Plex Mono */}
                    <div
                      className={cn(
                        "relative text-xs leading-relaxed",
                        isDark ? "text-stone-light/80" : "text-stone"
                      )}
                      style={{
                        fontFamily: "var(--font-plex-mono), ui-monospace, monospace",
                      }}
                    >
                      {item.sub}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
    </section>
  );
}
