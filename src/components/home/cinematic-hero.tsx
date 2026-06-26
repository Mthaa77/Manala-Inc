"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, ArrowRight, MapPin, Phone } from "lucide-react";
import { CtaButton } from "@/components/site/cta-button";

/* ------------------------------------------------------------------ */
/* Cinematic Hero — premium editorial film-frame layout                */
/* ------------------------------------------------------------------ */
/* Replaces the previous 3D hero with a fully 2D, scroll-driven         */
/* cinematic composition: layered display typography in Cormorant       */
/* Garamond, animated brass geometry, film-frame side captions,        */
/* Ken-Burns ambient orbs, and shine-sweep CTAs. No WebGL, no canvas — */
/* all CSS / SVG / Framer Motion for instant load + reduced-motion     */
/* safety.                                                             */
/* ------------------------------------------------------------------ */

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

// Font family stacks — referenced inline to guarantee loading regardless
// of Tailwind utility generation quirks. NOTE: do NOT reference var(--font-serif)
// or var(--font-sans) here — @theme inline does not emit them as real CSS
// variables, so they resolve to empty and invalidate the whole declaration.
const FONT_DISPLAY = 'var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = 'var(--font-jakarta), system-ui, -apple-system, sans-serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

const PRACTICE_TICKER = [
  "Employment Law",
  "Competition Law",
  "Civil Litigation & ADR",
  "Public & Administrative Law",
  "Forensic Investigations",
];

export function CinematicHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Scroll-driven parallax — content lifts and fades as user scrolls past.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Spring-smoothed scroll for buttery parallax
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const yContent = useTransform(smooth, [0, 1], [0, reduce ? 0 : -120]);
  const opacityContent = useTransform(smooth, [0, 0.7], [1, reduce ? 1 : 0]);
  const yBackdrop = useTransform(smooth, [0, 1], [0, reduce ? 0 : 80]);
  const scaleBackdrop = useTransform(smooth, [0, 1], [1, reduce ? 1 : 1.12]);
  const ySideLabel = useTransform(smooth, [0, 1], [0, reduce ? 0 : -200]);

  // Mouse parallax — subtle, only on fine pointers
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (reduce) return;
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    const handler = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      setMouse({
        x: (e.clientX - cx) / cx,
        y: (e.clientY - cy) / cy,
      });
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, [reduce]);

  const mx = mouse.x * 12; // max 12px shift
  const my = mouse.y * 12;

  return (
    <section
      ref={ref}
      aria-label="Manala & Co Incorporated — strategic legal support"
      className="relative min-h-[100svh] w-full overflow-hidden cine-backdrop cine-grain text-ivory"
    >
      {/* -------- Layered atmospheric backdrop (Ken Burns + parallax) --- */}
      <motion.div
        aria-hidden="true"
        style={{ y: yBackdrop, scale: scaleBackdrop }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Deep forest ambient orb — top-left, slow drift */}
        <motion.div
          className="absolute top-[-15%] left-[-10%] w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] rounded-full opacity-[0.55] cine-blur-soft"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(61, 81, 66, 0.85), transparent 65%)",
          }}
          animate={
            reduce
              ? {}
              : {
                  x: [0, 40, 0],
                  y: [0, 30, 0],
                  scale: [1, 1.08, 1],
                }
          }
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Brass orb — bottom-right, slower drift */}
        <motion.div
          className="absolute bottom-[-20%] right-[-10%] w-[55vw] h-[55vw] max-w-[800px] max-h-[800px] rounded-full opacity-[0.35] cine-blur-medium"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(168, 138, 87, 0.5), transparent 60%)",
          }}
          animate={
            reduce
              ? {}
              : {
                  x: [0, -30, 0],
                  y: [0, -20, 0],
                  scale: [1, 1.1, 1],
                }
          }
          transition={{ duration: 32, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
        {/* Warm copper micro-glow — center, very subtle */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] rounded-full opacity-[0.18] cine-blur-soft"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(176, 117, 86, 0.6), transparent 70%)",
          }}
        />
        {/* Phase 12: Additional deep forest-deep orb for richer depth */}
        <motion.div
          className="absolute top-[20%] right-[15%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full opacity-[0.25] cine-blur-soft"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(26, 36, 29, 0.8), transparent 60%)",
          }}
          animate={
            reduce
              ? {}
              : {
                  x: [0, 20, 0],
                  y: [0, -25, 0],
                  scale: [1, 1.06, 1],
                }
          }
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 6 }}
        />
        {/* Phase 12: Brass-pale highlight orb — top-center, gives "key light" feel */}
        <div
          className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[50vw] h-[25vw] max-w-[700px] max-h-[400px] rounded-full opacity-[0.12] cine-blur-medium"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(232, 217, 184, 0.6), transparent 70%)",
          }}
        />
      </motion.div>

      {/* -------- Phase 12: Premium gradient mesh overlay ----------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-60 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(at 15% 25%, rgba(168, 138, 87, 0.18), transparent 50%), radial-gradient(at 85% 75%, rgba(176, 117, 86, 0.14), transparent 50%), radial-gradient(at 50% 50%, rgba(42, 58, 46, 0.2), transparent 60%)",
        }}
      />

      {/* -------- Phase 12: Cursor-following spotlight (fine pointer) --- */}
      {!reduce && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none hidden md:block"
          style={{
            background: `radial-gradient(circle 500px at ${50 + mx * 2}% ${50 + my * 2}%, rgba(194, 166, 121, 0.08), transparent 50%)`,
            transition: "background 0.4s ease-out",
          }}
        />
      )}

      {/* -------- Phase 12: Cinematic vignette — depth shadow -------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 120% 90% at 50% 50%, transparent 40%, rgba(21, 20, 15, 0.55) 100%)",
        }}
      />

      {/* -------- Architectural film grid (brass hairlines) ------------ */}
      <div
        aria-hidden="true"
        className="absolute inset-0 cine-grid opacity-50 pointer-events-none"
      />

      {/* -------- Cinematic letterbox bars (subtle, top + bottom) ------ */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-10 md:h-14 bg-gradient-to-b from-charcoal/95 via-charcoal/70 to-transparent z-[5] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-16 md:h-24 bg-gradient-to-t from-charcoal/95 via-charcoal/70 to-transparent z-[5] pointer-events-none"
      />

      {/* -------- Animated brass geometry frame ----------------------- */}
      <motion.svg
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(95vw,1100px)] h-[min(85vh,700px)] pointer-events-none opacity-[0.6]"
        viewBox="0 0 1100 700"
        fill="none"
        style={{ x: mx * -0.5, y: my * -0.5 }}
      >
        {/* Outer dashed ring — slow rotation */}
        <motion.ellipse
          cx="550"
          cy="350"
          rx="540"
          ry="340"
          stroke="#A88A57"
          strokeOpacity="0.18"
          strokeWidth="0.6"
          strokeDasharray="2 8"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "550px 350px" }}
        />
        {/* Inner solid hairline ellipse */}
        <ellipse
          cx="550"
          cy="350"
          rx="480"
          ry="280"
          stroke="#A88A57"
          strokeOpacity="0.1"
          strokeWidth="0.5"
        />
        {/* Diagonal brass accent — top-left to bottom-right */}
        <motion.line
          x1="80"
          y1="120"
          x2="1020"
          y2="580"
          stroke="#A88A57"
          strokeOpacity="0.08"
          strokeWidth="0.5"
          strokeDasharray="1 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduce ? 0 : 2.4, ease: EASE_PREMIUM }}
        />
        {/* Architectural cross-hair — vertical center */}
        <line
          x1="550"
          y1="40"
          x2="550"
          y2="660"
          stroke="#C2A679"
          strokeOpacity="0.06"
          strokeWidth="0.4"
        />
      </motion.svg>

      {/* -------- Corner brass brackets — editorial framing ----------- */}
      <Bracket className="top-20 left-5 md:left-8" corner="tl" />
      <Bracket className="top-20 right-5 md:right-8" corner="tr" />
      <Bracket className="bottom-24 left-5 md:left-8" corner="bl" />
      <Bracket className="bottom-24 right-5 md:right-8" corner="br" />

      {/* -------- Film-frame side captions (vertical mono) ------------ */}
      <motion.div
        aria-hidden="true"
        style={{ y: ySideLabel }}
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[10px] uppercase tracking-luxury text-brass/70 font-mono-editorial text-vertical-rl">
          Reel 01 · Pretoria
        </span>
        <span className="h-16 w-px bg-gradient-to-b from-brass/40 to-transparent" />
        <span className="text-[10px] uppercase tracking-luxury text-ivory/40 font-mono-editorial text-vertical-rl">
          Est. 2024
        </span>
      </motion.div>
      <motion.div
        aria-hidden="true"
        style={{ y: ySideLabel }}
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[10px] uppercase tracking-luxury text-ivory/40 font-mono-editorial text-vertical-rl">
          25°46′S · 28°16′E
        </span>
        <span className="h-16 w-px bg-gradient-to-b from-transparent to-brass/40" />
        <span className="text-[10px] uppercase tracking-luxury text-brass/70 font-mono-editorial text-vertical-rl">
          Multidisciplinary Practice
        </span>
      </motion.div>

      {/* -------- Main content (scroll-parallax) --------------------- */}
      <motion.div
        style={{ y: yContent, opacity: opacityContent }}
        className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12 min-h-[100svh] flex flex-col justify-center pt-28 pb-24 md:pt-32 md:pb-28"
      >
        {/* Eyebrow — firm name with live status dot */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.7, ease: EASE_PREMIUM }}
          className="flex items-center gap-4 mb-8 md:mb-10"
        >
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-brass/25 bg-brass/[0.06] backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              {!reduce && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-brass opacity-60 animate-ping" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass" />
            </span>
            <span
              className="text-[11px] font-semibold uppercase tracking-luxury text-brass-light"
              style={{ fontFamily: FONT_UI }}
            >
              Manala & Co Incorporated
            </span>
          </span>
          <span
            className="hidden sm:inline-flex items-center gap-2 text-[11px] uppercase tracking-luxury text-ivory/45"
            style={{ fontFamily: FONT_MONO }}
          >
            <span className="h-px w-8 bg-brass/30" />
            Attorneys · Pretoria
          </span>
        </motion.div>

        {/* Headline — cinematic multi-line display */}
        <h1
          className="font-light text-ivory leading-[0.95] tracking-[-0.02em] text-balance"
          style={{ fontFamily: FONT_DISPLAY, textShadow: "0 2px 4px rgba(21, 20, 15, 0.4), 0 12px 40px rgba(21, 20, 15, 0.3)" }}
        >
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.12, ease: EASE_PREMIUM }}
            className="block text-[clamp(2.6rem,7vw,5.6rem)]"
          >
            Strategic legal counsel
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.22, ease: EASE_PREMIUM }}
            className="block text-[clamp(2.6rem,7vw,5.6rem)]"
          >
            for{" "}
            <span className="relative inline-block">
              <em
                className="not-italic italic font-medium text-gradient-brass"
                style={{ fontFamily: FONT_DISPLAY }}
              >
                business
              </em>
              {/* Animated brass underline */}
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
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
                  stroke="#A88A57"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
            , disputes
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.32, ease: EASE_PREMIUM }}
            className="block text-[clamp(2.6rem,7vw,5.6rem)]"
          >
            <span className="text-ivory/35 italic font-light" style={{ fontFamily: FONT_DISPLAY }}>&amp;</span> regulatory complexity.
          </motion.span>
        </h1>

        {/* Sub-deck — supporting paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.45, ease: EASE_PREMIUM }}
          className="mt-8 md:mt-10 max-w-2xl text-base md:text-lg text-ivory/70 leading-relaxed font-sans text-pretty"
        >
          A majority black-owned multidisciplinary law firm in Menlyn Maine,
          Pretoria — integrating legal and financial support across employment,
          competition, civil litigation, public law and forensic investigations.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.58, ease: EASE_PREMIUM }}
          className="mt-10 md:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <CtaButton
            href="/contact"
            size="lg"
            withArrow
            className="shine-sweep shadow-brass"
          >
            Book a Consultation
          </CtaButton>
          <a
            href="/practice-areas"
            className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-ivory/20 text-ivory/90 hover:border-brass/60 hover:bg-brass/[0.06] hover:shadow-brass transition-all duration-500 text-sm font-medium uppercase tracking-luxury backdrop-blur-sm"
            style={{ fontFamily: FONT_UI }}
          >
            Explore Expertise
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>
        </motion.div>

        {/* Practice-area ticker — film-strip marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.8 }}
          className="mt-14 md:mt-16 relative"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-brass/40" />
            <span className="text-[10px] font-mono-editorial uppercase tracking-luxury text-brass/70">
              Disciplines
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-brass/30 to-transparent" />
          </div>
          <div className="relative overflow-hidden">
            {/* Edge fades */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-charcoal to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-charcoal to-transparent z-10 pointer-events-none" />
            <motion.div
              className="flex gap-8 whitespace-nowrap"
              animate={reduce ? {} : { x: ["0%", "-50%"] }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            >
              {[...PRACTICE_TICKER, ...PRACTICE_TICKER, ...PRACTICE_TICKER, ...PRACTICE_TICKER].map(
                (label, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-3 text-sm font-ui uppercase tracking-[0.18em] text-ivory/55"
                  >
                    <span className="h-1 w-1 rounded-full bg-brass/60" aria-hidden="true" />
                    {label}
                  </span>
                )
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Footer meta strip — location + ownership + phone */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.95 }}
          className="mt-12 md:mt-14 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 text-xs font-ui uppercase tracking-[0.18em] text-ivory/55"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-brass" strokeWidth={1.5} />
            Menlyn Maine · Pretoria · South Africa
          </span>
          <span className="hidden sm:inline-block h-3 w-px bg-ivory/20" aria-hidden="true" />
          <span className="inline-flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-brass-light" aria-hidden="true" />
            Majority black-owned
          </span>
          <span className="hidden sm:inline-block h-3 w-px bg-ivory/20" aria-hidden="true" />
          <a
            href="tel:+27120000000"
            className="inline-flex items-center gap-2 hover:text-brass-light transition-colors duration-300"
          >
            <Phone className="h-3.5 w-3.5 text-brass" strokeWidth={1.5} />
            +27 12 000 0000
          </a>
        </motion.div>
      </motion.div>

      {/* -------- Scroll cue (bottom center) -------------------------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 1.4, duration: reduce ? 0 : 0.9 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-luxury text-ivory/45 font-mono-editorial">
          Scroll to explore
        </span>
        <div className="relative w-px h-12 bg-ivory/15 overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-brass to-transparent"
            animate={reduce ? {} : { y: [-16, 48] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeIn" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Bracket — corner brass framing element                              */
/* ------------------------------------------------------------------ */
function Bracket({
  className = "",
  corner,
}: {
  className?: string;
  corner: "tl" | "tr" | "bl" | "br";
}) {
  const paths: Record<typeof corner, string> = {
    tl: "M2 32 L2 2 L32 2",
    tr: "M2 2 L32 2 L32 32",
    bl: "M2 2 L2 32 L32 32",
    br: "M2 32 L32 32 L32 2",
  };
  return (
    <motion.svg
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.4, ease: EASE_PREMIUM }}
      className={`absolute w-8 h-8 md:w-10 md:h-10 text-brass/60 pointer-events-none z-10 ${className}`}
      viewBox="0 0 34 34"
      fill="none"
    >
      <path
        d={paths[corner]}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}
