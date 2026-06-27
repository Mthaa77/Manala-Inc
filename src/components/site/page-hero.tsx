"use client";

import { type ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Premium Page Hero — subtle, atmospheric, per-page accent             */
/* ------------------------------------------------------------------ */
/* A refined hero that sits at the top of every interior page.          */
/*                                                                      */
/* Design language (matches the home cinematic hero):                   */
/*  • Cormorant Garamond / Fraunces display title with soft shadow      */
/*  • IBM Plex Mono eyebrow + breadcrumbs (editorial, architectural)    */
/*  • Two drifting accent orbs (very faint, blurred) — atmospheric mesh */
/*  • Faint architectural line art (perspective grid) in accent colour  */
/*  • A floating brass ring (top-right) with subtle scroll parallax     */
/*  • Per-page accent variant: forest | brass | teal | copper |         */
/*    burgundy | stone — tints orbs, lines, eyebrow, bottom hairline    */
/*  • Staggered reveal with premium easing                              */
/*  • Optional meta row (reading time, date, category) for articles     */
/*  • Bottom gradient fade + centred accent hairline                    */
/*  • Full reduced-motion support (static, no parallax)                 */
/* ------------------------------------------------------------------ */

export type PageHeroAccent =
  | "forest"
  | "brass"
  | "teal"
  | "copper"
  | "burgundy"
  | "stone";

export type PageHeroDecorative = "ring" | "lines" | "monogram" | "none";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  align?: "left" | "center";
  /** Per-page accent colour theme. Defaults to "forest". */
  accent?: PageHeroAccent;
  /** Floating decorative element top-right. Defaults to "ring". */
  decorative?: PageHeroDecorative;
  /** Optional meta row rendered below the description (mono, divided). */
  meta?: ReactNode;
  /** Tone of the hero surface. "light" = ivory (default), "rich" = deeper ivory with more warmth. */
  tone?: "light" | "rich";
}

/* ---------- Accent token map --------------------------------------- */
type AccentTokens = {
  orbA: string; // primary orb fill
  orbB: string; // secondary orb fill
  line: string; // architectural line stroke
  eyebrowLine: string; // eyebrow accent line gradient
  hairline: string; // bottom hairline gradient stops
  ring: string; // floating ring stroke
  ringGlow: string; // floating ring soft glow
};

const ACCENTS: Record<PageHeroAccent, AccentTokens> = {
  forest: {
    orbA: "#2A3A2E",
    orbB: "#3D5142",
    line: "#2A3A2E",
    eyebrowLine: "from-transparent via-teal/40 to-forest/70",
    hairline: "from-transparent via-forest/40 to-transparent",
    ring: "#2A3A2E",
    ringGlow: "rgba(42,58,46,0.12)",
  },
  brass: {
    orbA: "#A88A57",
    orbB: "#C2A679",
    line: "#A88A57",
    eyebrowLine: "from-transparent via-teal/30 to-brass/80",
    hairline: "from-transparent via-brass/50 to-transparent",
    ring: "#A88A57",
    ringGlow: "rgba(168,138,87,0.16)",
  },
  teal: {
    orbA: "#0F6B66",
    orbB: "#2A9D97",
    line: "#0F6B66",
    eyebrowLine: "from-transparent via-teal/50 to-brass/60",
    hairline: "from-transparent via-teal/45 to-transparent",
    ring: "#0F6B66",
    ringGlow: "rgba(15,107,102,0.14)",
  },
  copper: {
    orbA: "#B07556",
    orbB: "#C89272",
    line: "#B07556",
    eyebrowLine: "from-transparent via-copper/40 to-brass/70",
    hairline: "from-transparent via-copper/45 to-transparent",
    ring: "#B07556",
    ringGlow: "rgba(176,117,86,0.14)",
  },
  burgundy: {
    orbA: "#7A2E2E",
    orbB: "#9B4444",
    line: "#7A2E2E",
    eyebrowLine: "from-transparent via-burgundy/40 to-brass/70",
    hairline: "from-transparent via-burgundy/40 to-transparent",
    ring: "#7A2E2E",
    ringGlow: "rgba(122,46,46,0.12)",
  },
  stone: {
    orbA: "#8C8579",
    orbB: "#A8A092",
    line: "#8C8579",
    eyebrowLine: "from-transparent via-stone/40 to-brass/60",
    hairline: "from-transparent via-stone/40 to-transparent",
    ring: "#8C8579",
    ringGlow: "rgba(140,133,121,0.10)",
  },
};

const FONT_DISPLAY =
  'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';
const FONT_UI = "var(--font-jakarta), system-ui, -apple-system, sans-serif";

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  breadcrumbs,
  align = "left",
  accent = "forest",
  decorative = "ring",
  meta,
  tone = "light",
}: PageHeroProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Subtle scroll parallax on the floating decorative element only.
  // The title and content stay perfectly still — only the ring drifts.
  const { scrollYProgress } = useScroll({
    ref,
    offset: ["start start", "end start"],
  });
  const ringY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const ringRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduce ? 0 : 24]
  );
  const orbAY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const orbBY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);

  const t = ACCENTS[accent];

  return (
    <section
      ref={ref}
      className={cn(
        "relative overflow-hidden grain-overlay",
        tone === "rich" ? "bg-ivory-warm" : "bg-ivory"
      )}
      style={{ paddingTop: "9rem", paddingBottom: "5.5rem" }}
    >
      {/* ---- Atmospheric depth stack ---- */}
      <div className="absolute inset-0 bg-radial-spotlight pointer-events-none" />

      {/* Drifting accent orb A (top-right, large, very faint) */}
      <motion.div
        aria-hidden="true"
        style={{
          y: orbAY,
          background: `radial-gradient(circle at center, ${t.orbA} 0%, transparent 70%)`,
        }}
        className="absolute top-[-140px] right-[-120px] w-[640px] h-[640px] rounded-full opacity-[0.07] blur-3xl pointer-events-none"
      />
      {/* Drifting accent orb B (bottom-left, medium, complementary) */}
      <motion.div
        aria-hidden="true"
        style={{
          y: orbBY,
          background: `radial-gradient(circle at center, ${t.orbB} 0%, transparent 70%)`,
        }}
        className="absolute bottom-[-180px] left-[-80px] w-[520px] h-[520px] rounded-full opacity-[0.06] blur-3xl pointer-events-none"
      />

      {/* ---- Architectural line art (faint perspective grid) ---- */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 600"
        fill="none"
      >
        {/* Vertical hairlines — editorial columns */}
        <line x1="180" y1="0" x2="180" y2="600" stroke={t.line} strokeWidth="0.6" />
        <line x1="1020" y1="0" x2="1020" y2="600" stroke={t.line} strokeWidth="0.6" />
        {/* Horizontal brass rules */}
        <line x1="0" y1="110" x2="1200" y2="110" stroke="#A88A57" strokeWidth="0.4" opacity="0.5" />
        <line x1="0" y1="490" x2="1200" y2="490" stroke="#A88A57" strokeWidth="0.4" opacity="0.5" />
        {/* Subtle diagonal accent — adds editorial tension */}
        <line x1="900" y1="0" x2="1200" y2="300" stroke={t.line} strokeWidth="0.3" opacity="0.6" />
      </svg>

      {/* ---- Floating decorative element (top-right, parallax) ---- */}
      {decorative !== "none" && !reduce && (
        <motion.div
          aria-hidden="true"
          style={{ y: ringY, rotate: ringRotate }}
          className="absolute top-28 right-6 lg:right-12 pointer-events-none hidden sm:block"
        >
          {decorative === "ring" && (
            <svg
              width="180"
              height="180"
              viewBox="0 0 180 180"
              fill="none"
              className="opacity-50"
            >
              <circle
                cx="90"
                cy="90"
                r="80"
                stroke={t.ring}
                strokeWidth="0.8"
                opacity="0.4"
              />
              <circle
                cx="90"
                cy="90"
                r="62"
                stroke={t.ring}
                strokeWidth="0.6"
                opacity="0.3"
              />
              <circle
                cx="90"
                cy="90"
                r="44"
                stroke="#A88A57"
                strokeWidth="0.5"
                opacity="0.35"
              />
              {/* Tiny brass tick marks — like a compass rose */}
              <line x1="90" y1="6" x2="90" y2="14" stroke="#A88A57" strokeWidth="0.8" />
              <line x1="90" y1="166" x2="90" y2="174" stroke="#A88A57" strokeWidth="0.8" />
              <line x1="6" y1="90" x2="14" y2="90" stroke="#A88A57" strokeWidth="0.8" />
              <line x1="166" y1="90" x2="174" y2="90" stroke="#A88A57" strokeWidth="0.8" />
            </svg>
          )}
          {decorative === "lines" && (
            <svg
              width="180"
              height="180"
              viewBox="0 0 180 180"
              fill="none"
              className="opacity-50"
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={i}
                  x1={20 + i * 30}
                  y1="20"
                  x2={20 + i * 30}
                  y2="160"
                  stroke={i % 2 === 0 ? t.ring : "#A88A57"}
                  strokeWidth="0.6"
                  opacity={0.25 + i * 0.08}
                />
              ))}
            </svg>
          )}
          {decorative === "monogram" && (
            <svg
              width="160"
              height="160"
              viewBox="0 0 160 160"
              fill="none"
              className="opacity-40"
            >
              <circle
                cx="80"
                cy="80"
                r="76"
                stroke={t.ring}
                strokeWidth="0.8"
                opacity="0.3"
              />
              <text
                x="80"
                y="96"
                textAnchor="middle"
                fontFamily={FONT_DISPLAY}
                fontSize="56"
                fontWeight="500"
                fill={t.ring}
                opacity="0.18"
              >
                M&amp;
              </text>
            </svg>
          )}
        </motion.div>
      )}

      {/* Soft glow behind the floating element */}
      {decorative !== "none" && (
        <div
          aria-hidden="true"
          className="absolute top-24 right-0 w-[300px] h-[300px] rounded-full blur-3xl pointer-events-none hidden sm:block"
          style={{ background: t.ringGlow }}
        />
      )}

      {/* ---- Corner brass accents — editorial framing (desktop) ---- */}
      <div
        aria-hidden="true"
        className="absolute top-24 left-6 lg:left-8 hidden md:block pointer-events-none"
      >
        <div className="flex flex-col gap-1">
          <div className="w-10 h-px bg-brass/40" />
          <div className="w-5 h-px bg-brass/30" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-24 right-6 lg:right-8 hidden md:block pointer-events-none"
      >
        <div className="flex flex-col items-end gap-1">
          <div className="w-5 h-px bg-brass/30" />
          <div className="w-10 h-px bg-brass/40" />
        </div>
      </div>

      {/* ---- Content ---- */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <motion.nav
            aria-label="Breadcrumb"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="mb-7"
          >
            <ol
              className="flex flex-wrap items-center gap-2 text-[12px] text-stone"
              style={{ fontFamily: FONT_MONO, letterSpacing: "0.02em" }}
            >
              <li>
                <Link
                  href="/"
                  className="hover:text-forest transition-colors inline-flex items-center gap-1.5"
                >
                  <Home className="h-3.5 w-3.5" />
                  <span className="sr-only">Home</span>
                </Link>
              </li>
              {breadcrumbs.map((crumb, i) => (
                <li key={i} className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3 text-brass/60" />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-forest transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-charcoal/80">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>
        )}

        <div
          className={cn(
            "flex flex-col gap-5",
            align === "center" && "items-center text-center"
          )}
        >
          {/* Eyebrow */}
          {eyebrow && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_PREMIUM, delay: 0.05 }}
            >
              <span
                className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-luxury text-brass"
                style={{ fontFamily: FONT_MONO, letterSpacing: "0.18em" }}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-block h-px w-10 bg-gradient-to-r",
                    t.eyebrowLine
                  )}
                />
                {eyebrow}
                {align === "center" && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-block h-px w-8 bg-gradient-to-l",
                      t.eyebrowLine
                    )}
                  />
                )}
              </span>
            </motion.div>
          )}

          {/* Title — Cormorant / Fraunces display, matches home hero */}
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_PREMIUM, delay: 0.12 }}
            className={cn(
              "font-medium leading-[1.04] text-balance text-charcoal",
              "text-4xl md:text-5xl lg:text-[3.75rem]",
              align === "center" ? "max-w-4xl" : "max-w-4xl"
            )}
            style={{
              fontFamily: FONT_DISPLAY,
              letterSpacing: "-0.028em",
              fontOpticalSizing: "auto",
              fontVariationSettings: '"opsz" 60, "SOFT" 0, "WONK" 0',
              textShadow:
                "0 2px 4px rgba(28,27,25,0.05), 0 12px 32px -8px rgba(28,27,25,0.10), 0 1px 0 rgba(255,255,255,0.6)",
            }}
          >
            {title}
          </motion.h1>

          {/* Description */}
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_PREMIUM, delay: 0.2 }}
              className={cn(
                "text-base md:text-lg text-stone leading-relaxed text-pretty",
                align === "center" ? "max-w-2xl" : "max-w-2xl"
              )}
              style={{ fontFamily: FONT_UI }}
            >
              {description}
            </motion.p>
          )}

          {/* Optional meta row — reading time, date, category (mono, divided) */}
          {meta && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_PREMIUM, delay: 0.26 }}
              className={cn(
                "flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-stone/90 pt-1",
                align === "center" && "justify-center"
              )}
              style={{ fontFamily: FONT_MONO, letterSpacing: "0.02em" }}
            >
              {meta}
            </motion.div>
          )}

          {/* Children (CTAs etc.) */}
          {children && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_PREMIUM, delay: 0.32 }}
              className="pt-2"
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>

      {/* ---- Bottom transition — gradient fade + centred accent hairline ---- */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-ivory-warm/60 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-px bg-gradient-to-r",
          t.hairline
        )}
      />
    </section>
  );
}
