"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Data — placeholder endorsements. No named individuals to avoid            */
/*  fabricating testimonials. Generic professional-sounding quotes with        */
/*  role-only attribution.                                                    */
/* -------------------------------------------------------------------------- */

interface Endorsement {
  quote: string;
  attribution: string;
  location: string;
  stars: number;
}

const endorsements: Endorsement[] = [
  {
    quote:
      "Their ability to navigate complex regulatory landscapes while keeping our commercial objectives front of mind sets them apart. The integrated approach means we never have to repeat ourselves across practice areas.",
    attribution: "Corporate Client",
    location: "Pretoria",
    stars: 5,
  },
  {
    quote:
      "In a matter that required coordinated counsel across labour, commercial, and compliance, the team delivered with a clarity and precision that gave our board genuine confidence. We felt like their only client.",
    attribution: "Business Executive",
    location: "Johannesburg",
    stars: 5,
  },
  {
    quote:
      "What impressed us most was the strategic foresight. They anticipated complications before they materialised and prepared accordingly. That kind of proactive counsel is rare and deeply valued.",
    attribution: "Managing Director",
    location: "Sandton",
    stars: 5,
  },
];

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

const AUTOPLAY_INTERVAL = 6000;

export function ClientEndorsements() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const reduce = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const total = endorsements.length;
  const current = endorsements[active];

  /* ---- Auto-play ---- */
  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    if (reduce) return; // no auto-play in reduced motion
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL);
  }, [clearTimer, reduce, total]);

  useEffect(() => {
    if (isPaused || isHovered) {
      clearTimer();
    } else {
      startTimer();
    }
    return clearTimer;
  }, [isPaused, isHovered, clearTimer, startTimer]);

  /* ---- Navigation ---- */
  const goTo = useCallback(
    (index: number) => {
      setActive(((index % total) + total) % total);
      // Reset timer on manual navigation
      if (!isPaused && !isHovered) startTimer();
    },
    [total, isPaused, isHovered, startTimer],
  );

  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);
  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);

  /* ---- Keyboard ---- */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    },
    [goPrev, goNext],
  );

  /* ---- Shared easing ---- */
  const ease = [0.22, 1, 0.36, 1] as const;
  const viewport = { once: true, margin: "-80px" } as const;

  /* ---- Staggered entrance variants ---- */
  const headingVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease },
    },
  };

  const markVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: reduce ? 0 : 0.15, ease },
    },
  };

  const quoteVariants = {
    enter: (direction: number) => ({
      opacity: 0,
      x: reduce ? 0 : direction * 40,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: { duration: reduce ? 0 : 0.6, ease },
    },
    exit: (direction: number) => ({
      opacity: 0,
      x: reduce ? 0 : direction * -40,
      transition: { duration: reduce ? 0 : 0.4, ease },
    }),
  };

  const decorLineVariants = {
    hidden: { opacity: 0, scaleX: 0 },
    visible: {
      opacity: 1,
      scaleX: 1,
      transition: { duration: 0.7, delay: reduce ? 0 : 0.3, ease },
    },
  };

  /* Direction tracking for slide animation */
  const [[, direction], setDirection] = useState([0, 0]);

  const handleGoTo = useCallback(
    (index: number) => {
      const dir = index > active ? 1 : -1;
      setDirection([index, dir]);
      setActive(index);
      if (!isPaused && !isHovered) startTimer();
    },
    [active, isPaused, isHovered, startTimer],
  );

  const handleGoPrev = useCallback(() => {
    setDirection([active - 1, -1]);
    setActive(((active - 1) % total + total) % total);
    if (!isPaused && !isHovered) startTimer();
  }, [active, total, isPaused, isHovered, startTimer]);

  const handleGoNext = useCallback(() => {
    setDirection([active + 1, 1]);
    setActive((active + 1) % total);
    if (!isPaused && !isHovered) startTimer();
  }, [active, total, isPaused, isHovered, startTimer]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative overflow-hidden grain-overlay band-sunset-top",
        "bg-forest py-24 md:py-32",
      )}
      aria-label="Client endorsements"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
    >
      {/* ---- Vibrant jewel mesh overlay for rich colour depth ---- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mesh-jewel opacity-50 pointer-events-none mix-blend-soft-light"
      />
      {/* ---- Ambient gradient orbs ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Top-left brass orb */}
        <div
          className="absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-[0.07]"
          style={{
            background:
              "radial-gradient(circle, rgba(168,138,87,0.6) 0%, transparent 70%)",
          }}
        />
        {/* Bottom-right copper orb */}
        <div
          className="absolute -right-40 -bottom-40 h-[28rem] w-[28rem] rounded-full opacity-[0.06]"
          style={{
            background:
              "radial-gradient(circle, rgba(176,117,86,0.5) 0%, transparent 70%)",
          }}
        />
        {/* Centre-right subtle brass glow */}
        <div
          className="absolute right-1/4 top-1/3 h-64 w-64 rounded-full opacity-[0.04]"
          style={{
            background:
              "radial-gradient(circle, rgba(168,138,87,0.4) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ---- Decorative brass hairlines framing section ---- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-6 hidden lg:block"
      >
        <motion.div
          className="h-full w-px bg-gradient-to-b from-transparent via-brass/25 to-transparent"
          variants={decorLineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ transformOrigin: "top" }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-6 hidden lg:block"
      >
        <motion.div
          className="h-full w-px bg-gradient-to-b from-transparent via-brass/25 to-transparent"
          variants={decorLineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ transformOrigin: "top" }}
        />
      </div>

      {/* ---- Content ---- */}
      <div className="relative mx-auto max-w-5xl px-6 lg:px-12">
        {/* Section heading */}
        <motion.div
          className="mb-12 md:mb-16 text-center"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <span className="text-xs font-medium uppercase tracking-luxury text-brass">
            Client Endorsements
          </span>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-ivory text-balance">
            Trusted by those who expect more.
          </h2>
        </motion.div>

        {/* Upper brass hairline */}
        <motion.div
          aria-hidden="true"
          className="brass-line mx-auto mb-10 h-px w-full max-w-3xl md:mb-14"
          variants={decorLineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ transformOrigin: "center" }}
        />

        {/* Oversized decorative opening quotation mark */}
        <motion.div
          aria-hidden="true"
          className="mb-2 text-center font-serif leading-[0.8] select-none md:mb-3"
          style={{ fontSize: "clamp(5rem, 12vw, 8rem)" }}
          variants={markVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <span className="block text-brass">&ldquo;</span>
        </motion.div>

        {/* ---- Quote carousel ---- */}
        <div
          className="relative min-h-[280px] md:min-h-[240px]"
          aria-live="polite"
          aria-atomic="true"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client endorsement carousel"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              variants={quoteVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col items-center text-center"
            >
              {/* Quote text */}
              <blockquote
                className={cn(
                  "mx-auto max-w-3xl font-serif font-medium leading-relaxed",
                  "text-2xl md:text-3xl lg:text-4xl",
                  "text-ivory tracking-[-0.005em]",
                )}
              >
                {current.quote}
              </blockquote>

              {/* Star rating */}
              <div
                aria-label={`${current.stars} out of 5 stars`}
                className="mt-8 flex items-center gap-1"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < current.stars
                        ? "fill-brass text-brass"
                        : "fill-transparent text-ivory/20",
                    )}
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Attribution */}
              <div className="mt-4 flex flex-col items-center gap-1">
                <span className="text-sm uppercase tracking-luxury text-brass">
                  {current.attribution}
                </span>
                <span className="text-xs uppercase tracking-luxury text-ivory/50">
                  {current.location}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Lower brass hairline */}
        <motion.div
          aria-hidden="true"
          className="brass-line mx-auto mt-10 h-px w-full max-w-3xl md:mt-14"
          variants={decorLineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ transformOrigin: "center" }}
        />

        {/* ---- Navigation controls ---- */}
        <div className="mt-10 flex items-center justify-center gap-6 md:mt-12">
          {/* Prev button */}
          <button
            onClick={handleGoPrev}
            aria-label="Previous endorsement"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full",
              "border border-ivory/20 text-ivory/60",
              "transition-colors duration-200",
              "hover:border-brass hover:text-brass",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-forest",
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Dots */}
          <div
            className="flex items-center gap-3"
            role="tablist"
            aria-label="Endorsement navigation"
          >
            {endorsements.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`Endorsement ${i + 1} of ${total}`}
                onClick={() => handleGoTo(i)}
                className={cn(
                  "h-2 w-2 rounded-full transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-forest",
                  i === active
                    ? "bg-brass scale-125"
                    : "bg-ivory/30 hover:bg-ivory/50",
                )}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={handleGoNext}
            aria-label="Next endorsement"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full",
              "border border-ivory/20 text-ivory/60",
              "transition-colors duration-200",
              "hover:border-brass hover:text-brass",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-forest",
            )}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Pause/Play toggle */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
            className={cn(
              "ml-2 flex h-10 w-10 items-center justify-center rounded-full",
              "border border-ivory/20 text-ivory/60",
              "transition-colors duration-200",
              "hover:border-brass hover:text-brass",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-forest",
            )}
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
