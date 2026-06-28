"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { ArrowUpRight, MapPin, Phone, Scale, Pause, Play } from "lucide-react";
import { CtaButton } from "@/components/site/cta-button";
import { TypewriterText } from "@/components/site/typewriter-text";

/* ------------------------------------------------------------------ */
/* Cinematic Hero — attorney portrait carousel + editorial typography  */
/* ------------------------------------------------------------------ */
/* Background image carousel that loops through official company       */
/* portraits with smooth crossfade + slow Ken Burns zoom. All images  */
/* are stacked absolutely + always rendered (decoded once, no flicker) */
/* and toggled via opacity. Includes:                                  */
/*  • 6s per slide, 1.6s crossfade, slow scale 1 → 1.08                */
/*  • Progress bar at the bottom showing time until next slide         */
/*  • Clickable dot indicators (bottom-right)                          */
/*  • Pause / play toggle (bottom-right) + pause on hover/focus        */
/*  • Keyboard ← → navigation when the hero is focused                 */
/*  • Reduced-motion: static first image, no zoom, no auto-advance     */
/*  • First image priority-preloaded for fast LCP                      */
/* ------------------------------------------------------------------ */

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

const FONT_DISPLAY =
  'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = "var(--font-jakarta), system-ui, -apple-system, sans-serif";
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

const DISCIPLINES = [
  "Employment Law",
  "Competition Law",
  "Civil Litigation & ADR",
  "Public & Administrative Law",
  "Forensic Investigations",
];

/* Phrases cycled by the typewriter on headline line 3. The leading "& " is  */
/* static; the typewriter writes out each phrase in turn, showcasing the      */
/* firm's multidisciplinary reach.                                            */
const TYPEWRITER_PHRASES = [
  "regulatory complexity.",
  "workplace disputes.",
  "competition matters.",
  "commercial conflict.",
  "forensic enquiries.",
];

/* ---------- Carousel slides ---------------------------------------- */
type Slide = {
  src: string;
  srcMobile: string;
  alt: string;
  position: string; // object-position for landscape crops
};

const SLIDES: Slide[] = [
  {
    src: "/images/hero-carousel/attorney-1-1600.jpg",
    srcMobile: "/images/hero-carousel/attorney-1-800.jpg",
    alt: "Attorney of Manala & Co Incorporated — professional studio portrait",
    position: "center 35%",
  },
  {
    src: "/images/hero-carousel/attorney-2-1600.jpg",
    srcMobile: "/images/hero-carousel/attorney-2-800.jpg",
    alt: "Attorney of Manala & Co Incorporated — professional studio portrait",
    position: "center 32%",
  },
  {
    src: "/images/hero-carousel/attorney-3-1600.jpg",
    srcMobile: "/images/hero-carousel/attorney-3-800.jpg",
    alt: "Attorney of Manala & Co Incorporated — professional studio portrait",
    position: "center 30%",
  },
  {
    src: "/images/hero-carousel/attorney-4-1600.jpg",
    srcMobile: "/images/hero-carousel/attorney-4-800.jpg",
    alt: "Thato Manala — Kgora Ledwaba Attorney, Manala & Co Incorporated",
    position: "center 32%",
  },
  {
    src: "/images/hero-carousel/building-exterior-1600.jpg",
    srcMobile: "/images/hero-carousel/building-exterior-800.jpg",
    alt: "Manala & Co Incorporated offices — modern professional building at Park Lane West",
    position: "center 45%",
  },
  {
    src: "/images/hero-carousel/building-atrium-1600.jpg",
    srcMobile: "/images/hero-carousel/building-atrium-800.jpg",
    alt: "Manala & Co Incorporated — modern collaborative office atrium with contemporary spaces",
    position: "center 50%",
  },
  {
    src: "/images/hero-carousel/building-office-1600.jpg",
    srcMobile: "/images/hero-carousel/building-office-800.jpg",
    alt: "Manala & Co Incorporated — open-plan office workspace with professional setup",
    position: "center 40%",
  },
];

const SLIDE_DURATION = 6000; // ms each slide is visible
const FADE_DURATION = 1600; // ms crossfade

export function CinematicHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const paused = hoverPaused || manualPaused;
  const [progress, setProgress] = useState(0); // 0..1 within current slide

  // Refs for the interval loop (avoid stale closures + self-referential tick)
  const pausedRef = useRef(false);
  const accumulatedRef = useRef(0); // active (non-paused) ms in current slide
  const lastTickRef = useRef(0);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  /* ---- Scroll parallax (content + image stack) -------------------- */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yContent = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -100]);
  const opacityContent = useTransform(
    scrollYProgress,
    [0, 0.65],
    [1, reduce ? 1 : 0]
  );
  const yImage = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  // Fast fade for fixed-position overlay controls (dots, progress bar, scroll cue)
  // so they vanish before the next section appears and don't clash with BackToTop.
  const opacityControls = useTransform(
    scrollYProgress,
    [0, 0.12],
    [1, reduce ? 1 : 0]
  );

  /* ---- Auto-advance carousel (interval-driven, pause-aware) -------- */
  // Uses refs so the interval never needs to be torn down on pause toggles.
  // Pause simply stops accumulating elapsed time; resume continues smoothly.
  useEffect(() => {
    if (reduce) return; // no auto-advance in reduced-motion
    lastTickRef.current = performance.now();
    const interval = setInterval(() => {
      const now = performance.now();
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;
      if (pausedRef.current) return; // frozen while paused
      accumulatedRef.current += delta;
      const p = Math.min(accumulatedRef.current / SLIDE_DURATION, 1);
      setProgress(p);
      if (p >= 1) {
        setActive((a) => (a + 1) % SLIDES.length);
        accumulatedRef.current = 0;
      }
    }, 50);
    return () => clearInterval(interval);
  }, [reduce]);

  /* ---- Keyboard navigation when hero is focused -------------------- */
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActive((a) => (a + 1) % SLIDES.length);
      accumulatedRef.current = 0;
      lastTickRef.current = performance.now();
      setProgress(0);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActive((a) => (a - 1 + SLIDES.length) % SLIDES.length);
      accumulatedRef.current = 0;
      lastTickRef.current = performance.now();
      setProgress(0);
    } else if (e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      setManualPaused((p) => !p);
    }
  };

  const goTo = (i: number) => {
    setActive(i);
    accumulatedRef.current = 0;
    lastTickRef.current = performance.now();
    setProgress(0);
  };

  return (
    <section
      ref={ref}
      aria-label="Manala & Co Incorporated — strategic legal support"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onFocus={() => setHoverPaused(true)}
      onBlur={() => setHoverPaused(false)}
      className="group relative min-h-[100svh] w-full overflow-hidden bg-charcoal text-ivory outline-none"
    >
      {/* -------- Carousel: stacked image layers (crossfade + Ken Burns) -- */}
      <motion.div
        aria-hidden="true"
        style={{ y: yImage }}
        className="absolute inset-0 pointer-events-none"
      >
        {SLIDES.map((slide, i) => {
          const isActive = i === active;
          return (
            <div
              key={slide.src}
              className="absolute inset-0"
              style={{
                opacity: isActive ? 1 : 0,
                transition: `opacity ${FADE_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                zIndex: isActive ? 2 : 1,
              }}
            >
              {/* Ken Burns zoom layer (only animates when active) */}
              <motion.div
                className="absolute inset-0"
                initial={false}
                animate={
                  isActive && !reduce
                    ? { scale: 1.08, x: "-1.5%" }
                    : { scale: 1, x: "0%" }
                }
                transition={{
                  duration: SLIDE_DURATION / 1000,
                  ease: "easeOut",
                }}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  loading={i === 0 ? "eager" : "lazy"}
                  sizes="100vw"
                  className="object-cover"
                  style={{ objectPosition: slide.position }}
                />
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* -------- Vibrant jewel-tone gradient stack (text legibility) ---- */}
      {/* Deep teal → forest → burgundy overlay for rich colour cohesion. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-85 mix-blend-multiply"
        style={{
          background:
            "linear-gradient(125deg, rgba(7,61,58,0.75) 0%, rgba(26,36,29,0.55) 35%, rgba(79,28,28,0.50) 70%, rgba(160,106,31,0.35) 100%)",
        }}
      />
      {/* Left-to-right darkening for text legibility on the left half. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(95deg, rgba(21,20,15,0.92) 0%, rgba(21,20,15,0.74) 28%, rgba(21,20,15,0.48) 55%, rgba(21,20,15,0.28) 100%)",
        }}
      />
      {/* Jewel mesh — teal + amber + burgundy radials for vibrant depth. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-70 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 18% 30%, rgba(15,107,102,0.55), transparent 55%), radial-gradient(ellipse 45% 50% at 82% 22%, rgba(216,155,63,0.45), transparent 55%), radial-gradient(ellipse 50% 55% at 78% 78%, rgba(122,46,46,0.40), transparent 55%), radial-gradient(ellipse 40% 45% at 25% 75%, rgba(42,157,151,0.30), transparent 55%)",
        }}
      />
      {/* Bottom fade for the meta strip + scroll cue to sit on. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-48 pointer-events-none bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent"
      />
      {/* Top fade so the navbar reads cleanly against the image. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-24 pointer-events-none bg-gradient-to-b from-charcoal/80 to-transparent"
      />
      {/* Cinematic vignette — depth shadow pulling focus to center-left. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 120% 90% at 40% 50%, transparent 35%, rgba(21,20,15,0.55) 100%)",
        }}
      />

      {/* -------- Architectural brass hairline grid (static) ----------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 cine-grid opacity-30 pointer-events-none"
      />

      {/* -------- Film grain (static, GPU-cheap) ----------------------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 cine-grain pointer-events-none opacity-60"
      />

      {/* -------- Main content (scroll-parallax) ----------------------- */}
      <motion.div
        style={{ y: yContent, opacity: opacityContent }}
        className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12 min-h-[100svh] flex flex-col justify-center pt-28 pb-32 md:pt-32 md:pb-36"
      >
        {/* Eyebrow — firm name with live status dot */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.7, ease: EASE_PREMIUM }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8 md:mb-10"
        >
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-teal-light/30 bg-teal/[0.12] backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              {!reduce && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-60 animate-ping" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
            </span>
            <span
              className="text-[11px] font-semibold uppercase tracking-luxury text-teal-light"
              style={{ fontFamily: FONT_UI }}
            >
              Manala & Co Incorporated
            </span>
          </span>
          <span
            className="hidden sm:inline-flex items-center gap-2 text-[11px] uppercase tracking-luxury text-ivory/45"
            style={{ fontFamily: FONT_MONO }}
          >
            <span className="h-px w-8 bg-gradient-to-r from-teal-light/50 to-amber/50" />
            Attorneys · Pretoria
          </span>
        </motion.div>

        {/* Headline — Fraunces display serif, cinematic multi-line */}
        <h1
          className="font-light text-ivory leading-[0.94] tracking-[-0.03em] text-balance"
          style={{
            fontFamily: FONT_DISPLAY,
            fontOpticalSizing: "auto",
            fontVariationSettings: '"opsz" 144, "SOFT" 0, "WONK" 0',
            textShadow:
              "0 2px 8px rgba(21, 20, 15, 0.6), 0 22px 70px rgba(21, 20, 15, 0.5), 0 1px 0 rgba(232, 217, 184, 0.12)",
          }}
        >
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0 : 0.9,
              delay: reduce ? 0 : 0.12,
              ease: EASE_PREMIUM,
            }}
            className="block text-[clamp(2.5rem,7vw,7rem)]"
          >
            Strategic legal counsel
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0 : 0.9,
              delay: reduce ? 0 : 0.22,
              ease: EASE_PREMIUM,
            }}
            className="block text-[clamp(2.5rem,7vw,7rem)]"
          >
            for{" "}
            <span className="relative inline-block">
              <em
                className="not-italic font-medium text-gradient-teal-amber"
                style={{ fontFamily: FONT_DISPLAY }}
              >
                business
              </em>
              {/* Animated gradient underline */}
              <motion.svg
                className="absolute -bottom-1 md:-bottom-2 left-0 w-full"
                height="8"
                viewBox="0 0 320 8"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: reduce ? 0 : 1.4,
                  delay: reduce ? 0 : 0.9,
                  ease: EASE_PREMIUM,
                }}
              >
                <motion.path
                  d="M2 4 Q80 1 160 4 T318 4"
                  stroke="url(#heroUnderline)"
                  strokeWidth="1.8"
                  fill="none"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="heroUnderline" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0F6B66" />
                    <stop offset="0.5" stopColor="#2A9D97" />
                    <stop offset="1" stopColor="#D89B3F" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
            , disputes
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0 : 0.9,
              delay: reduce ? 0 : 0.32,
              ease: EASE_PREMIUM,
            }}
            className="block text-[clamp(2.5rem,7vw,7rem)]"
          >
            <span
              className="text-ivory/35 italic font-light"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              &amp;
            </span>{" "}
            <TypewriterText
              phrases={TYPEWRITER_PHRASES}
              typeSpeed={70}
              deleteSpeed={35}
              holdDuration={1900}
              restartDelay={450}
              className="text-gradient-teal-amber"
              cursorChar="▍"
              cursorBlinkMs={560}
            />
          </motion.span>
        </h1>

        {/* Sub-deck — supporting paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.8,
            delay: reduce ? 0 : 0.45,
            ease: EASE_PREMIUM,
          }}
          className="mt-8 md:mt-10 max-w-2xl text-base md:text-lg text-ivory/75 leading-relaxed text-pretty"
          style={{ fontFamily: FONT_UI }}
        >
          A majority black-owned multidisciplinary law firm in Menlyn Maine,
          Pretoria — integrating legal and financial support across employment,
          competition, civil litigation, public law and forensic investigations.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.8,
            delay: reduce ? 0 : 0.58,
            ease: EASE_PREMIUM,
          }}
          className="mt-8 sm:mt-10 md:mt-12 flex flex-col xs:flex-row items-start xs:items-center gap-3 xs:gap-4"
        >
          <CtaButton
            href="/contact"
            size="lg"
            withArrow
            className="shine-sweep shadow-teal"
          >
            Book a Consultation
          </CtaButton>
          <a
            href="/practice-areas"
            className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-teal-light/25 text-ivory/90 hover:border-amber/60 hover:bg-amber/[0.08] hover:shadow-amber transition-all duration-500 text-sm font-medium uppercase tracking-luxury backdrop-blur-sm"
            style={{ fontFamily: FONT_UI }}
          >
            Explore Expertise
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>
        </motion.div>

        {/* Credibility chips — static discipline pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.8,
            delay: reduce ? 0 : 0.72,
            ease: EASE_PREMIUM,
          }}
          className="mt-12 md:mt-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gradient-to-r from-teal-light/50 to-amber/50" />
            <span
              className="text-[10px] uppercase tracking-luxury text-teal-light/80"
              style={{ fontFamily: FONT_MONO }}
            >
              Disciplines
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-amber/30 to-transparent" />
          </div>
          <div className="flex flex-wrap gap-2.5">
            {DISCIPLINES.map((label, i) => (
              <motion.span
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : 0.8 + i * 0.08,
                  ease: EASE_PREMIUM,
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ivory/12 bg-ivory/[0.04] backdrop-blur-sm text-xs md:text-[13px] text-ivory/70 hover:border-teal-light/40 hover:text-ivory/90 hover:bg-teal/[0.10] transition-colors duration-300"
                style={{ fontFamily: FONT_UI }}
              >
                <span
                  className="h-1 w-1 rounded-full bg-gradient-to-r from-teal-light to-amber"
                  aria-hidden="true"
                />
                {label}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Footer meta strip — location + ownership + phone */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.8,
            delay: reduce ? 0 : 0.95,
          }}
          className="mt-12 md:mt-14 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 text-xs uppercase tracking-[0.18em] text-ivory/55"
          style={{ fontFamily: FONT_UI }}
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-teal-light" strokeWidth={1.5} />
            Menlyn Maine · Pretoria · South Africa
          </span>
          <span
            className="hidden sm:inline-block h-3 w-px bg-ivory/20"
            aria-hidden="true"
          />
          <span className="inline-flex items-center gap-2">
            <Scale className="h-3.5 w-3.5 text-amber" strokeWidth={1.5} />
            Majority black-owned
          </span>
          <span
            className="hidden sm:inline-block h-3 w-px bg-ivory/20"
            aria-hidden="true"
          />
          <a
            href="tel:+27120000000"
            className="inline-flex items-center gap-2 hover:text-amber transition-colors duration-300"
          >
            <Phone className="h-3.5 w-3.5 text-amber" strokeWidth={1.5} />
            +27 12 000 0000
          </a>
        </motion.div>
      </motion.div>

      {/* -------- Carousel controls (fixed bottom-right, scroll-fade) -- */}
      {!reduce && (
        <motion.div
          style={{ opacity: opacityControls }}
          className="fixed bottom-6 right-4 md:right-8 z-30 flex items-center gap-3 pointer-events-auto"
          role="group"
          aria-label="Hero carousel controls"
        >
          {/* Slide dots */}
          <div className="flex items-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-pressed={i === active}
                className="group/dot relative h-2.5 w-2.5 rounded-full transition-all duration-300"
                style={{
                  backgroundColor:
                    i === active ? "rgba(216,155,63,0.95)" : "rgba(246,242,234,0.25)",
                  transform: i === active ? "scale(1.15)" : "scale(1)",
                }}
              >
                <span className="absolute inset-0 rounded-full ring-1 ring-ivory/10 group-hover/dot:ring-amber/40 transition" />
              </button>
            ))}
          </div>

          {/* Divider */}
          <span
            className="h-4 w-px bg-ivory/20"
            aria-hidden="true"
          />

          {/* Pause / play */}
          <button
            type="button"
            onClick={() => setManualPaused((p) => !p)}
            aria-label={manualPaused ? "Play carousel" : "Pause carousel"}
            aria-pressed={manualPaused}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ivory/15 bg-ivory/[0.04] backdrop-blur-md text-ivory/70 hover:text-amber hover:border-amber/50 hover:bg-amber/[0.08] transition-all duration-300"
          >
            <AnimatePresence mode="wait" initial={false}>
              {manualPaused ? (
                <motion.span
                  key="play"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  <Play className="h-3.5 w-3.5" strokeWidth={2} />
                </motion.span>
              ) : (
                <motion.span
                  key="pause"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Slide counter */}
          <span
            className="hidden sm:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-luxury text-ivory/50 tabular-nums"
            style={{ fontFamily: FONT_MONO }}
            aria-hidden="true"
          >
            <span className="text-amber">{String(active + 1).padStart(2, "0")}</span>
            <span className="text-ivory/30">/</span>
            <span>{String(SLIDES.length).padStart(2, "0")}</span>
          </span>
        </motion.div>
      )}

      {/* -------- Progress bar (fixed bottom edge, scroll-fade) --------- */}
      {!reduce && (
        <motion.div
          style={{ opacity: opacityControls }}
          className="fixed bottom-0 left-0 right-0 h-[3px] z-30 bg-ivory/10 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-teal-light via-amber to-brass-light"
            style={{
              width: `${progress * 100}%`,
              transition: paused ? "none" : "width 80ms linear",
            }}
          />
        </motion.div>
      )}

      {/* -------- Scroll cue (fixed bottom center, scroll-fade) ---------- */}
      <motion.div
        style={{ opacity: opacityControls }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 hidden md:flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 1.3, duration: reduce ? 0 : 0.9 }}
          className="flex flex-col items-center gap-2"
        >
        <span
          className="text-[10px] uppercase tracking-luxury text-ivory/45"
          style={{ fontFamily: FONT_MONO }}
        >
          Scroll to explore
        </span>
        <div className="relative w-px h-12 bg-ivory/15 overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-teal-light via-amber to-transparent"
            animate={reduce ? {} : { y: [-16, 48] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeIn" }}
          />
        </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
