"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Home, Compass } from "lucide-react";
import { CtaButton } from "@/components/site/cta-button";
import { practiceAreas } from "@/data/practiceAreas";

export default function NotFound() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-ivory pt-28 pb-16 grain-overlay">
      {/* Background layers */}
      <div className="absolute inset-0 bg-radial-spotlight pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full opacity-[0.05] blur-3xl bg-forest pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-[0.06] blur-3xl bg-brass pointer-events-none" />

      {/* Architectural lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
        fill="none"
        aria-hidden="true"
      >
        <line x1="300" y1="0" x2="300" y2="800" stroke="#1C1B19" strokeWidth="1" />
        <line x1="600" y1="0" x2="600" y2="800" stroke="#1C1B19" strokeWidth="1" />
        <line x1="900" y1="0" x2="900" y2="800" stroke="#1C1B19" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Large 404 */}
          <div className="relative inline-block mb-8">
            <span className="font-serif text-[8rem] md:text-[12rem] font-bold leading-none text-forest/15">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <Compass className="h-16 w-16 md:h-24 md:w-24 text-brass/40 animate-[spin_8s_linear_infinite]" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-6 block">
            Page Not Found
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold leading-[1.1] text-charcoal mb-6 text-balance">
            The page you are looking for cannot be located.
          </h1>
          <p className="text-base md:text-lg text-stone leading-relaxed max-w-xl mx-auto mb-10 text-pretty">
            The page may have moved, been renamed, or the link you followed may
            be out of date. Let us help you find what you need.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <CtaButton href="/" size="lg" withArrow>
            Return Home
          </CtaButton>
          <CtaButton href="/contact" size="lg" variant="outline">
            Contact Us
          </CtaButton>
        </motion.div>

        {/* Quick links to practice areas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pt-12 border-t border-border"
        >
          <p className="text-xs uppercase tracking-luxury text-stone mb-6">
            Explore Our Practice Areas
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {practiceAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/practice-areas/${area.slug}`}
                className="inline-flex items-center px-4 py-2 rounded-full border border-border bg-card text-sm font-medium text-charcoal hover:border-forest/30 hover:text-forest transition-all duration-300"
              >
                {area.shortTitle}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
