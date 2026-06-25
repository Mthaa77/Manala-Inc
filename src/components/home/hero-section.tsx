"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { HeroScene } from "@/components/three/hero-scene";
import { CtaButton } from "@/components/site/cta-button";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-ivory pt-28 pb-16 md:pt-32 grain-overlay">
      {/* Background layers */}
      <div className="absolute inset-0 bg-radial-spotlight pointer-events-none" />
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full opacity-[0.05] blur-3xl bg-forest pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.06] blur-3xl bg-brass pointer-events-none" />

      {/* Architectural vertical lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
        fill="none"
        aria-hidden="true"
      >
        <line x1="150" y1="0" x2="150" y2="800" stroke="#1C1B19" strokeWidth="1" />
        <line x1="450" y1="0" x2="450" y2="800" stroke="#1C1B19" strokeWidth="1" />
        <line x1="750" y1="0" x2="750" y2="800" stroke="#1C1B19" strokeWidth="1" />
        <line x1="1050" y1="0" x2="1050" y2="800" stroke="#1C1B19" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Content */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-forest/20 bg-forest/5 mb-8"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brass animate-pulse" />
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
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="10"
                  viewBox="0 0 200 10"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0 5 Q50 1 100 5 T200 5" stroke="#A88A57" strokeWidth="2" fill="none" />
                </svg>
              </span>
              , disputes and regulatory complexity.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 text-base md:text-lg lg:text-xl text-stone leading-relaxed max-w-2xl text-pretty"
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
              className="mt-10 flex items-center gap-2 text-sm text-stone"
            >
              <MapPin className="h-4 w-4 text-brass" />
              <span>Menlyn Maine, Pretoria · South Africa</span>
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
              {/* Spotlight backdrop */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-brass/10 to-transparent blur-2xl" />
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

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 1.2, duration: reduce ? 0 : 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-luxury text-stone/50">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-brass/60 to-transparent" />
      </motion.div>
    </section>
  );
}
