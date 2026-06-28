'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

const FONT_DISPLAY = 'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = 'var(--font-jakarta), system-ui, -apple-system, sans-serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

/**
 * Premium Building Hero — full-width building photograph with sophisticated overlay text.
 * Minimal text overlay positioned strategically to complement the architectural image.
 * Includes:
 *  • Full-bleed building image as hero background
 *  • Elegant firm name and tagline with premium typography
 *  • Subtle animated elements and entrance animations
 *  • Scroll-triggered parallax effect for depth
 *  • Sophisticated CTA buttons
 *  • Mobile-optimized responsive layout
 */

export function PremiumHero() {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-charcoal"
      role="region"
      aria-label="Manala & Co premium offices hero section"
    >
      {/* Full-bleed building image background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 1.05 }}
          animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: reduce ? 0 : 1.2, ease: EASE_PREMIUM }}
          className="h-full w-full"
        >
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Chambers-Revised-1-mJqNMldWOLslb4wdl0JZMUIhOInI2c.jpg"
            alt="Manala & Co Incorporated offices — premium modern building architecture at Park Lane West, Johannesburg"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
            quality={95}
          />
        </motion.div>

        {/* Premium dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-charcoal/40 to-charcoal/20" />
        
        {/* Subtle brass accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brass via-brass to-brass/0" />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 h-full flex flex-col justify-between px-6 sm:px-8 md:px-12 py-12 md:py-16">
        {/* Top section — firm name and tagline */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.2, ease: EASE_PREMIUM }}
          className="max-w-2xl"
        >
          <div
            className="text-[clamp(1.2rem,2vw,1.5rem)] font-light tracking-wider text-ivory/80 mb-3"
            style={{ fontFamily: FONT_MONO }}
          >
            EST. 2016
          </div>
          <h1
            className="text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.1] font-light text-ivory mb-4 md:mb-6 text-balance"
            style={{ fontFamily: FONT_DISPLAY }}
          >
            Manala & Co
          </h1>
          <p
            className="text-[clamp(1rem,2vw,1.25rem)] font-light text-ivory/75 max-w-lg leading-relaxed"
            style={{ fontFamily: FONT_UI }}
          >
            Strategic legal counsel for complex commercial, employment, and regulatory matters.
          </p>
        </motion.div>

        {/* Bottom section — CTAs and location */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.4, ease: EASE_PREMIUM }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8"
        >
          {/* Location */}
          <div className="space-y-1">
            <div
              className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-ivory/60 font-semibold"
              style={{ fontFamily: FONT_MONO }}
            >
              Johannesburg
            </div>
            <p
              className="text-sm md:text-base text-ivory/80 leading-relaxed"
              style={{ fontFamily: FONT_UI }}
            >
              Park Lane West<br />
              Century City, Johannesburg
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col xs:flex-row gap-3 xs:gap-4">
            {/* Primary CTA */}
            <motion.a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById('booking');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={reduce ? {} : { x: 4 }}
              className="group inline-flex items-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded-full bg-brass text-charcoal font-semibold transition-all duration-300 hover:shadow-lg hover:bg-brass/90"
              style={{ fontFamily: FONT_UI }}
              aria-label="Book a confidential consultation"
            >
              <span>Book a consultation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            {/* Secondary CTA */}
            <motion.a
              href="/practice-areas"
              whileHover={reduce ? {} : { x: 4 }}
              className="group inline-flex items-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded-full border-2 border-ivory/40 text-ivory font-semibold transition-all duration-300 hover:border-ivory hover:shadow-lg hover:bg-ivory/5"
              style={{ fontFamily: FONT_UI }}
              aria-label="Explore our practice areas"
            >
              <span>Our practice areas</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>
        </motion.div>

        {/* Scroll indicator — subtle */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div
            className="text-[10px] uppercase tracking-[0.15em] text-ivory/50 font-light"
            style={{ fontFamily: FONT_MONO }}
          >
            Scroll
          </div>
          <motion.div
            animate={reduce ? {} : { y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 border border-ivory/40 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-0.5 h-1.5 bg-ivory/50 rounded-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile optimisation — adjust overlay opacity on small screens */}
      <div className="absolute inset-0 md:hidden bg-gradient-to-r from-charcoal/70 via-charcoal/50 to-charcoal/30 pointer-events-none" />
    </section>
  );
}
