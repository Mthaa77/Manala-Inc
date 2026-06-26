"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { HeroScene } from "@/components/three/hero-scene";
import { CtaButton } from "@/components/site/cta-button";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-ivory pt-28 pb-16 md:pt-32 grain-overlay">
      {/* Background layers — atmospheric depth stack */}
      <div className="absolute inset-0 bg-radial-spotlight pointer-events-none" />
      {/* Deep ambient forest orb (top-right) */}
      <motion.div
        aria-hidden="true"
        className="absolute top-[-200px] right-[-150px] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-3xl bg-forest pointer-events-none"
        animate={reduce ? {} : { scale: [1, 1.08, 1], opacity: [0.06, 0.08, 0.06] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Brass orb (bottom-left) */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[-200px] left-[5%] w-[600px] h-[600px] rounded-full opacity-[0.07] blur-3xl bg-brass pointer-events-none"
        animate={reduce ? {} : { scale: [1, 1.12, 1], opacity: [0.07, 0.1, 0.07] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      {/* Center copper micro-glow (subtle warmth) */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-3xl bg-copper pointer-events-none"
      />

      {/* Architectural vertical lines + horizontal hairlines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
        fill="none"
        aria-hidden="true"
      >
        {/* Verticals */}
        <line x1="150" y1="0" x2="150" y2="800" stroke="#1C1B19" strokeWidth="1" />
        <line x1="450" y1="0" x2="450" y2="800" stroke="#1C1B19" strokeWidth="0.6" />
        <line x1="750" y1="0" x2="750" y2="800" stroke="#1C1B19" strokeWidth="0.6" />
        <line x1="1050" y1="0" x2="1050" y2="800" stroke="#1C1B19" strokeWidth="1" />
        {/* Brass horizontal accents */}
        <line x1="0" y1="180" x2="1200" y2="180" stroke="#A88A57" strokeWidth="0.4" opacity="0.5" />
        <line x1="0" y1="640" x2="1200" y2="640" stroke="#A88A57" strokeWidth="0.4" opacity="0.5" />
      </svg>

      {/* Soft vignette for cinematic depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 50%, transparent 50%, rgba(28, 27, 25, 0.06) 100%)",
        }}
      />

      {/* Floating particles — very subtle, reduced-motion safe */}
      {!reduce && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
          {[
            { left: "12%", top: "22%", size: 4, delay: 0, duration: 12 },
            { left: "78%", top: "18%", size: 3, delay: 2, duration: 14 },
            { left: "62%", top: "65%", size: 5, delay: 1, duration: 11 },
            { left: "32%", top: "72%", size: 3, delay: 3, duration: 13 },
            { left: "88%", top: "55%", size: 4, delay: 1.5, duration: 15 },
          ].map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-brass/30"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Corner brass accents — editorial framing */}
      <div aria-hidden="true" className="absolute top-24 left-6 lg:left-8 hidden md:block pointer-events-none">
        <div className="flex flex-col gap-1">
          <div className="w-12 h-px bg-brass/40" />
          <div className="w-6 h-px bg-brass/30" />
          <div className="w-3 h-px bg-brass/20" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-24 right-6 lg:right-8 hidden md:block pointer-events-none">
        <div className="flex flex-col items-end gap-1">
          <div className="w-3 h-px bg-brass/20" />
          <div className="w-6 h-px bg-brass/30" />
          <div className="w-12 h-px bg-brass/40" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Content */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-forest/20 bg-forest/5 mb-8 backdrop-blur-sm"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brass opacity-60 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-luxury text-forest">
                Manala & Co Incorporated
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.02] text-charcoal text-balance"
            >
              Strategic legal support for{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-forest">business</span>
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="10"
                  viewBox="0 0 200 10"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.path d="M0 5 Q50 1 100 5 T200 5" stroke="#A88A57" strokeWidth="2" fill="none" />
                </motion.svg>
              </span>
              , disputes and regulatory complexity.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 text-base md:text-lg lg:text-xl text-stone/90 leading-relaxed max-w-2xl text-pretty text-shadow-premium"
            >
              Manala & Co Incorporated is a Pretoria-based multidisciplinary law
              firm providing integrated legal and financial support across
              employment law, competition law, civil litigation, public law and
              forensic investigations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <CtaButton href="/contact" size="lg" withArrow>
                Book a Consultation
              </CtaButton>
              <CtaButton href="/practice-areas" size="lg" variant="outline">
                Explore Our Expertise
              </CtaButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.6 }}
              className="mt-10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm text-stone"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brass" />
                <span>Menlyn Maine, Pretoria · South Africa</span>
              </span>
              <span className="hidden sm:inline-block h-3 w-px bg-border" aria-hidden="true" />
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-1 w-1 rounded-full bg-forest/60"
                />
                <span>Majority black-owned</span>
              </span>
              <span className="hidden sm:inline-block h-3 w-px bg-border" aria-hidden="true" />
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-1 w-1 rounded-full bg-copper/60"
                />
                <span>Multidisciplinary practice</span>
              </span>
            </motion.div>
          </div>

          {/* Right: 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Layered spotlight backdrops */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-brass/10 to-transparent blur-2xl" />
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full opacity-[0.5] blur-xl"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, rgba(168, 138, 87, 0.12), transparent 60%)",
                }}
              />
              {/* Decorative outer ring */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 400 400"
                fill="none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="196"
                  stroke="#A88A57"
                  strokeOpacity="0.18"
                  strokeWidth="0.8"
                  strokeDasharray="2 6"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="180"
                  stroke="#2A3A2E"
                  strokeOpacity="0.08"
                  strokeWidth="0.5"
                />
              </svg>
              <HeroScene />
              {/* Caption */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-center">
                <span className="text-[10px] uppercase tracking-luxury text-stone/60">
                  Integrated · Precise · Discreet
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — animated */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 1.2, duration: reduce ? 0 : 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-luxury text-stone/50">
          Scroll
        </span>
        <div className="relative w-px h-10 bg-border overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-b from-brass to-transparent"
            animate={reduce ? {} : { y: [-12, 40] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeIn",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
