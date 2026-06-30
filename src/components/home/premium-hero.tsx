'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

/* ─── ease curves ─────────────────────────────────────────────────── */
const EASE_EXPO   = [0.16, 1, 0.3, 1]  as const;
const EASE_SNAPPY = [0.22, 1, 0.36, 1] as const;

/* ─── slides ──────────────────────────────────────────────────────── */
const SLIDES = [
  {
    src:     'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Chambers-Revised-1-mJqNMldWOLslb4wdl0JZMUIhOInI2c.jpg',
    alt:     'Manala & Co offices — Park Lane West, Menlyn Maine, Pretoria',
    caption: 'Park Lane West, Menlyn Maine',
    // gradient: dark left → transparent right (exterior — sky is right-heavy)
    overlay: 'from-charcoal/75 via-charcoal/45 to-charcoal/15',
  },
  {
    src:     'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Colab-menlyn-aQEAJMT55orULcMMFNco72HeKN8N2U.jpeg',
    alt:     'Colab Menlyn reception and lounge — modern co-working space in our building',
    caption: 'Ground Floor, Colab Menlyn',
    overlay: 'from-charcoal/70 via-charcoal/50 to-charcoal/20',
  },
  {
    src:     'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/entrawood-installation-menlyn-6-8vJIJiicMS89BsRnWyBl2ogWGs7lyl.jpg',
    alt:     'Multi-storey atrium at Menlyn Maine — open plan with indoor trees and gallery levels',
    caption: 'Central Atrium, Park Lane West',
    overlay: 'from-charcoal/65 via-charcoal/40 to-charcoal/10',
  },
] as const;

const AUTO_PLAY_MS = 6000;

/* ─── text loop content ───────────────────────────────────────────── */
const TEXT_LOOP = [
  'commercial disputes and litigation',
  'employment law and labour matters',
  'regulatory compliance and governance',
  'corporate transactions and M&A',
  'strategic commercial counsel',
  'administrative and constitutional matters',
  'forensic investigations and disputes',
] as const;

/* ─── component ───────────────────────────────────────────────────── */
export function PremiumHero() {
  const reduce  = useReducedMotion();
  const [index, setIndex]       = useState(0);
  const [dir,   setDir]         = useState<1 | -1>(1);
  const [ready, setReady]       = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const timerRef                = useRef<ReturnType<typeof setTimeout> | null>(null);
  const textTimerRef            = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* mount fade-in */
  useEffect(() => { setReady(true); }, []);

  /* auto-advance carousel */
  const advance = useCallback((d: 1 | -1) => {
    setDir(d);
    setIndex(i => (i + d + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (reduce) return;
    timerRef.current = setTimeout(() => advance(1), AUTO_PLAY_MS);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [index, advance, reduce]);

  /* text loop animation — cycles through practice areas */
  useEffect(() => {
    if (reduce) return;
    textTimerRef.current = setTimeout(() => {
      setTextIndex(i => (i + 1) % TEXT_LOOP.length);
    }, 3200);
    return () => { if (textTimerRef.current) clearTimeout(textTimerRef.current); };
  }, [textIndex, reduce]);

  const slide = SLIDES[index];

  /* ── slide variants ── */
  const slideVariants = {
    enter: (d: number) => ({
      x:       reduce ? 0 : d > 0 ? '4%' : '-4%',
      opacity: 0,
      scale:   reduce ? 1 : 1.04,
    }),
    center: {
      x: '0%', opacity: 1, scale: 1,
      transition: { duration: reduce ? 0 : 1.15, ease: EASE_EXPO },
    },
    exit: (d: number) => ({
      x:       reduce ? 0 : d > 0 ? '-3%' : '3%',
      opacity: 0,
      scale:   1,
      transition: { duration: reduce ? 0 : 0.65, ease: EASE_SNAPPY },
    }),
  };

  const textVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    show:   {
      opacity: 1, y: 0,
      transition: { duration: reduce ? 0 : 0.75, ease: EASE_SNAPPY },
    },
  };

  return (
    <section
      className="relative w-full h-[100svh] min-h-[600px] overflow-hidden bg-charcoal"
      aria-label="Manala & Co offices carousel"
    >

      {/* ── CAROUSEL IMAGES ───────────────────────────────────────── */}
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          key={index}
          custom={dir}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
            quality={90}
          />

          {/* per-slide gradient */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.overlay}`} />

          {/* universal bottom vignette so text always legible */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* ── BRASS ACCENT LINE ─────────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brass via-brass/80 to-transparent z-20 pointer-events-none" />

      {/* ── MAIN CONTENT ──────────────────────────────────────────── */}
      <div className="relative z-10 h-full flex flex-col justify-between px-4 sm:px-8 md:px-12 lg:px-16 pt-20 md:pt-24 lg:pt-28 pb-8 md:pb-10 lg:pb-12 overflow-y-auto">

        {/* TOP — wordmark + headline */}
        <motion.div
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="max-w-3xl"
        >
          {/* eyebrow */}
          <motion.div variants={textVariants} className="flex items-center gap-3 mb-6">
            <span className="block h-px w-8 bg-brass" aria-hidden />
            <span
              className="text-[11px] uppercase tracking-[0.28em] text-brass font-medium"
              style={{ fontFamily: 'var(--font-plex-mono), monospace' }}
            >
              Est. 2016 · Pretoria, South Africa
            </span>
          </motion.div>

          {/* H1 — Fraunces with optical sizing + subtle shadow effect */}
          <motion.h1
            variants={textVariants}
            className="font-serif font-light leading-[0.95] tracking-tight text-ivory mb-4 md:mb-6"
            style={{
              fontSize: 'clamp(2.8rem, 8vw, 6.5rem)',
              fontVariationSettings: '"opsz" 144, "wght" 300',
              letterSpacing: '-0.02em',
              textShadow: `
                0 0.5px 1px rgba(0,0,0,0.15),
                0 2px 8px rgba(0,0,0,0.25),
                0 8px 32px rgba(0,0,0,0.35),
                inset 0 0.5px 1px rgba(255,255,255,0.05)
              `,
            }}
          >
            Manala<br />
            <motion.span
              className="font-serif italic block"
              style={{
                fontFamily: 'var(--font-cormorant), Georgia, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(2.4rem, 7.5vw, 6rem)',
                color: 'rgba(168,138,87,0.95)',
                textShadow: `
                  0 0.5px 1.5px rgba(0,0,0,0.2),
                  0 2px 12px rgba(168,138,87,0.25),
                  0 12px 48px rgba(0,0,0,0.4)
                `,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              &amp; Co
            </motion.span>
          </motion.h1>

          {/* tagline with animated text loop */}
          <motion.div variants={textVariants} className="flex flex-col gap-2.5 max-w-2xl">
            <p
              className="text-[clamp(0.8rem,1.6vw,1rem)] font-light text-ivory/70 leading-relaxed tracking-wide"
              style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
            >
              Premium multidisciplinary legal services with integrated financial advice. We combine deep sector expertise with strategic commercial insight to deliver outcomes that matter.
            </p>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span
                className="text-[clamp(0.8rem,1.5vw,0.95rem)] font-semibold text-brass tracking-wide whitespace-nowrap"
                style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
              >
                Expertise in:
              </span>
              <div className="relative min-w-[clamp(160px,50vw,420px)] h-[1.3em] overflow-visible">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={textIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="absolute text-[clamp(0.8rem,1.6vw,1.05rem)] font-bold text-brass italic whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                  >
                    {TEXT_LOOP[textIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
            <p
              className="text-[clamp(0.75rem,1.4vw,0.9rem)] font-light text-ivory/60 leading-relaxed tracking-wide"
              style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
            >
              Confidential counsel for complex matters. Attorney-client privilege. No obligation.
            </p>
          </motion.div>
        </motion.div>

        {/* BOTTOM — location + CTAs + slide controls */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.35, ease: EASE_SNAPPY }}
          className="flex flex-col gap-6 sm:gap-0 sm:flex-row sm:items-end sm:justify-between"
        >
          {/* left — location + CTAs */}
          <div className="flex flex-col gap-5">
            {/* location chip */}
            <div
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-ivory/55"
              style={{ fontFamily: 'var(--font-plex-mono), monospace' }}
            >
              <span className="block h-px w-5 bg-ivory/30" aria-hidden />
              <AnimatePresence mode="wait">
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.4 }}
                >
                  {slide.caption}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* CTAs */}
            <div className="flex flex-col xs:flex-row gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-brass text-charcoal text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-brass/90 hover:shadow-[0_8px_30px_rgba(168,138,87,0.45)]"
                style={{ fontFamily: 'var(--font-jakarta), sans-serif' }}
              >
                Book a consultation
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/practice-areas"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-ivory/30 text-ivory text-sm font-medium tracking-wide transition-all duration-300 hover:border-ivory/60 hover:bg-ivory/8"
                style={{ fontFamily: 'var(--font-jakarta), sans-serif' }}
              >
                Our practice areas
                <ArrowUpRight className="w-4 h-4 opacity-60 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* right — slide counter + prev/next */}
          <div className="flex items-center gap-5">
            {/* dot indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Slide indicators">
              {SLIDES.map((s, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1}: ${s.caption}`}
                  onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
                  className="group relative h-[2px] overflow-hidden rounded-full transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
                  style={{ width: i === index ? 32 : 14, background: 'rgba(255,255,255,0.25)' }}
                >
                  {i === index && (
                    <motion.span
                      className="absolute inset-y-0 left-0 bg-brass rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: reduce ? 0 : AUTO_PLAY_MS / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* numeric counter */}
            <span
              className="text-[11px] tabular-nums text-ivory/45 tracking-widest select-none"
              style={{ fontFamily: 'var(--font-plex-mono), monospace' }}
              aria-hidden
            >
              {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>

            {/* prev / next */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => advance(-1)}
                aria-label="Previous slide"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-ivory/20 text-ivory/60 hover:border-ivory/50 hover:text-ivory hover:bg-ivory/8 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => advance(1)}
                aria-label="Next slide"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-ivory/20 text-ivory/60 hover:border-ivory/50 hover:text-ivory hover:bg-ivory/8 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── SCROLL INDICATOR ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden
      >
        <motion.div
          animate={reduce ? {} : { scaleY: [1, 0.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-transparent via-ivory/40 to-transparent"
        />
        <span
          className="text-[9px] uppercase tracking-[0.3em] text-ivory/35"
          style={{ fontFamily: 'var(--font-plex-mono), monospace' }}
        >
          Scroll
        </span>
      </motion.div>

    </section>
  );
}
