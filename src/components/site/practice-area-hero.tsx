"use client";

/**
 * PracticeAreaHero
 * -----------------
 * Premium "subtle hero" for practice-area detail pages. Mirrors the design
 * language of the shared PageHero component (at ./page-hero.tsx) — drifting
 * accent orbs, a floating concentric-ring decorative element with scroll
 * parallax, faint architectural line art, Cormorant/Fraunces display
 * typography, IBM Plex Mono breadcrumbs + eyebrow, staggered framer-motion
 * reveal, and a bottom gradient fade + centred accent hairline.
 *
 * Each of the five practice areas gets its own accent colour, derived from
 * the slug via ACCENT_BY_SLUG (no data-file changes required):
 *
 *   employment-law                     → brass
 *   competition-law                    → teal
 *   civil-litigation-adr               → copper
 *   administrative-constitutional-law  → forest
 *   forensic-investigations            → burgundy
 *
 * The pre-existing abstract geometric visual (the monolith / ivory slab /
 * brass ring composition) is preserved and re-tinted with the area's accent
 * so the whole hero feels cohesive.
 *
 * All motion is gated with `useReducedMotion()` — when reduced, the hero
 * renders static (no parallax, no initial offset, no floating ring).
 */

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";
import type { PracticeArea, PracticeAreaSlug } from "@/data/practiceAreas";
import { CtaButton } from "./cta-button";
import { cn } from "@/lib/utils";

/* ---------- Accent tokens ------------------------------------------ */

type Accent = "forest" | "brass" | "teal" | "copper" | "burgundy";

/**
 * Slug → accent mapping. Kept here (not in the data file) so the practice
 * area data structure stays unchanged and the hero is the single source of
 * truth for its own colour identity.
 */
const ACCENT_BY_SLUG: Record<PracticeAreaSlug, Accent> = {
  "employment-law": "brass",
  "competition-law": "teal",
  "civil-litigation-adr": "copper",
  "administrative-constitutional-law": "forest",
  "forensic-investigations": "burgundy",
};

type AccentTokens = {
  /** Primary drifting orb fill (top-right). */
  orbA: string;
  /** Secondary drifting orb fill (bottom-left). */
  orbB: string;
  /** Architectural line-art stroke colour. */
  line: string;
  /** Tailwind gradient classes for the eyebrow accent rule. */
  eyebrowLine: string;
  /** Tailwind gradient classes for the bottom centred hairline. */
  hairline: string;
  /** Floating concentric-ring stroke colour. */
  ring: string;
  /** Soft radial glow behind the floating ring (rgba string). */
  ringGlow: string;
  /** Abstract-visual monolith fill (replaces the old hardcoded forest). */
  visualPrimary: string;
  /** Abstract-visual secondary block fill. */
  visualSecondary: string;
  /** Abstract-visual brass-ish accent strokes (kept brass for cohesion). */
  visualAccent: string;
  /** Tailwind bg-* class for the floating icon badge. */
  badgeBg: string;
};

const ACCENTS: Record<Accent, AccentTokens> = {
  forest: {
    orbA: "#2A3A2E",
    orbB: "#3D5142",
    line: "#2A3A2E",
    eyebrowLine: "from-transparent via-teal/40 to-forest/70",
    hairline: "from-transparent via-forest/40 to-transparent",
    ring: "#2A3A2E",
    ringGlow: "rgba(42,58,46,0.12)",
    visualPrimary: "#2A3A2E",
    visualSecondary: "#3D5142",
    visualAccent: "#A88A57",
    badgeBg: "bg-forest",
  },
  brass: {
    orbA: "#A88A57",
    orbB: "#C2A679",
    line: "#A88A57",
    eyebrowLine: "from-transparent via-teal/30 to-brass/80",
    hairline: "from-transparent via-brass/50 to-transparent",
    ring: "#A88A57",
    ringGlow: "rgba(168,138,87,0.16)",
    visualPrimary: "#8A6F45",
    visualSecondary: "#A88A57",
    visualAccent: "#A88A57",
    badgeBg: "bg-brass",
  },
  teal: {
    orbA: "#0F6B66",
    orbB: "#2A9D97",
    line: "#0F6B66",
    eyebrowLine: "from-transparent via-teal/50 to-brass/60",
    hairline: "from-transparent via-teal/45 to-transparent",
    ring: "#0F6B66",
    ringGlow: "rgba(15,107,102,0.14)",
    visualPrimary: "#0F6B66",
    visualSecondary: "#2A9D97",
    visualAccent: "#A88A57",
    badgeBg: "bg-teal",
  },
  copper: {
    orbA: "#B07556",
    orbB: "#C89272",
    line: "#B07556",
    eyebrowLine: "from-transparent via-copper/40 to-brass/70",
    hairline: "from-transparent via-copper/45 to-transparent",
    ring: "#B07556",
    ringGlow: "rgba(176,117,86,0.14)",
    visualPrimary: "#B07556",
    visualSecondary: "#C89272",
    visualAccent: "#A88A57",
    badgeBg: "bg-copper",
  },
  burgundy: {
    orbA: "#7A2E2E",
    orbB: "#9B4444",
    line: "#7A2E2E",
    eyebrowLine: "from-transparent via-burgundy/40 to-brass/70",
    hairline: "from-transparent via-burgundy/40 to-transparent",
    ring: "#7A2E2E",
    ringGlow: "rgba(122,46,46,0.12)",
    visualPrimary: "#7A2E2E",
    visualSecondary: "#9B4444",
    visualAccent: "#A88A57",
    badgeBg: "bg-burgundy",
  },
};

/* ---------- Typography + motion constants (mirror PageHero) -------- */

const FONT_DISPLAY =
  'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';
const FONT_UI = "var(--font-jakarta), system-ui, -apple-system, sans-serif";

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

/* ---------- Hero component ----------------------------------------- */

interface PracticeAreaHeroProps {
  area: PracticeArea;
}

export function PracticeAreaHero({ area }: PracticeAreaHeroProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Subtle scroll parallax — only the floating ring + orbs drift. The title
  // and content stay perfectly still, matching PageHero's behaviour.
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

  const accent = ACCENT_BY_SLUG[area.slug];
  const t = ACCENTS[accent];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-ivory pt-32 pb-20 md:pt-40 md:pb-28 grain-overlay"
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

      {/* ---- Architectural line art (faint perspective grid, accent-tinted) ---- */}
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

      {/* ---- Floating concentric ring (top-right, scroll parallax) ---- */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ y: ringY, rotate: ringRotate }}
          className="absolute top-28 right-6 lg:right-12 pointer-events-none hidden sm:block"
        >
          <svg
            width="180"
            height="180"
            viewBox="0 0 180 180"
            fill="none"
            className="opacity-50"
          >
            <circle cx="90" cy="90" r="80" stroke={t.ring} strokeWidth="0.8" opacity="0.4" />
            <circle cx="90" cy="90" r="62" stroke={t.ring} strokeWidth="0.6" opacity="0.3" />
            <circle cx="90" cy="90" r="44" stroke="#A88A57" strokeWidth="0.5" opacity="0.35" />
            {/* Tiny brass tick marks — compass-rose detail */}
            <line x1="90" y1="6" x2="90" y2="14" stroke="#A88A57" strokeWidth="0.8" />
            <line x1="90" y1="166" x2="90" y2="174" stroke="#A88A57" strokeWidth="0.8" />
            <line x1="6" y1="90" x2="14" y2="90" stroke="#A88A57" strokeWidth="0.8" />
            <line x1="166" y1="90" x2="174" y2="90" stroke="#A88A57" strokeWidth="0.8" />
          </svg>
        </motion.div>
      )}

      {/* Soft glow behind the floating ring */}
      <div
        aria-hidden="true"
        className="absolute top-24 right-0 w-[300px] h-[300px] rounded-full blur-3xl pointer-events-none hidden sm:block"
        style={{ background: t.ringGlow }}
      />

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
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT — Content */}
          <div className="lg:col-span-7">
            {/* Breadcrumbs */}
            <motion.nav
              aria-label="Breadcrumb"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_PREMIUM, delay: 0.05 }}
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
                <li className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3 text-brass/60" />
                  <Link
                    href="/practice-areas"
                    className="hover:text-forest transition-colors"
                  >
                    Practice Areas
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3 text-brass/60" />
                  <span className="text-charcoal/80">{area.title}</span>
                </li>
              </ol>
            </motion.nav>

            <div className="flex flex-col gap-6">
              {/* Eyebrow */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_PREMIUM, delay: 0.12 }}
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
                  Practice Area
                </span>
              </motion.div>

              {/* Title — Cormorant / Fraunces display */}
              <motion.h1
                initial={reduce ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE_PREMIUM, delay: 0.2 }}
                className="font-medium leading-[1.04] text-balance text-charcoal text-4xl md:text-5xl lg:text-[3.75rem] max-w-2xl"
                style={{
                  fontFamily: FONT_DISPLAY,
                  letterSpacing: "-0.028em",
                  fontOpticalSizing: "auto",
                  fontVariationSettings: '"opsz" 60, "SOFT" 0, "WONK" 0',
                  textShadow:
                    "0 2px 4px rgba(28,27,25,0.05), 0 12px 32px -8px rgba(28,27,25,0.10), 0 1px 0 rgba(255,255,255,0.6)",
                }}
              >
                {area.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_PREMIUM, delay: 0.28 }}
                className="text-lg md:text-xl text-stone leading-relaxed text-pretty max-w-2xl"
                style={{ fontFamily: FONT_UI }}
              >
                {area.summary}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_PREMIUM, delay: 0.36 }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2"
              >
                <CtaButton href="/contact" variant="primary" size="lg" withArrow>
                  Discuss This Matter
                </CtaButton>
                <CtaButton href="/practice-areas" variant="ghost" size="lg">
                  Other Practice Areas
                </CtaButton>
              </motion.div>
            </div>
          </div>

          {/* RIGHT — Abstract geometric visual (re-tinted with accent) */}
          <div className="lg:col-span-5 hidden lg:block">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_PREMIUM, delay: 0.32 }}
            >
              <PracticeAreaVisual icon={area.icon} tokens={t} />
            </motion.div>
          </div>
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

/* ------------------------------------------------------------------ */
/* Abstract geometric visual — re-tinted per accent                    */
/* ------------------------------------------------------------------ */
/* The original composition (forest monolith + ivory slab + brass ring  */
/* + stone sphere) is preserved; only the hardcoded fills are replaced  */
/* with the area's accent tokens so the visual feels cohesive with the */
/* new drifting orbs, line art and floating ring.                      */
/* ------------------------------------------------------------------ */

function PracticeAreaVisual({
  icon,
  tokens: t,
}: {
  icon: PracticeArea["icon"];
  tokens: AccentTokens;
}) {
  return (
    <div className="relative aspect-square w-full max-w-md ml-auto">
      {/* Soft backdrop panel */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-ivory-warm to-ivory border border-border overflow-hidden">
        <div className="absolute inset-0 bg-radial-spotlight opacity-60" />
      </div>

      {/* Architectural grid lines — tinted with accent primary at low opacity */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ color: t.visualPrimary, opacity: 0.15 }}
      >
        {/* Vertical grid */}
        <line x1="100" y1="0" x2="100" y2="400" stroke="currentColor" strokeWidth="0.5" />
        <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" strokeWidth="0.5" />
        <line x1="300" y1="0" x2="300" y2="400" stroke="currentColor" strokeWidth="0.5" />
        {/* Horizontal grid */}
        <line x1="0" y1="100" x2="400" y2="100" stroke="currentColor" strokeWidth="0.5" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="0.5" />
        <line x1="0" y1="300" x2="400" y2="300" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      {/* Abstract geometric composition (NOT literal legal objects) */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Accent monolith — the architectural centrepiece */}
        <rect
          x="70"
          y="100"
          width="120"
          height="220"
          rx="6"
          fill={t.visualPrimary}
          opacity="0.92"
        />
        {/* Inner accent line detail */}
        <line
          x1="92"
          y1="140"
          x2="168"
          y2="140"
          stroke={t.visualAccent}
          strokeWidth="1.5"
          opacity="0.85"
        />
        <line
          x1="92"
          y1="160"
          x2="140"
          y2="160"
          stroke={t.visualAccent}
          strokeWidth="1.5"
          opacity="0.55"
        />
        <line
          x1="92"
          y1="180"
          x2="155"
          y2="180"
          stroke={t.visualAccent}
          strokeWidth="1.5"
          opacity="0.4"
        />

        {/* Overlapping ivory slab — offset */}
        <rect
          x="180"
          y="60"
          width="140"
          height="140"
          rx="6"
          fill="#F6F2EA"
          stroke="#DCD4C4"
          strokeWidth="1"
        />
        {/* Inner circle inside the ivory slab — accent-tinted */}
        <circle cx="250" cy="130" r="36" fill="none" stroke={t.visualSecondary} strokeWidth="1.5" />
        <circle cx="250" cy="130" r="14" fill={t.visualSecondary} opacity="0.85" />

        {/* Accent ring — top right */}
        <circle
          cx="312"
          cy="80"
          r="28"
          fill="none"
          stroke={t.visualSecondary}
          strokeWidth="2.5"
        />
        <circle
          cx="312"
          cy="80"
          r="20"
          fill="none"
          stroke={t.visualAccent}
          strokeWidth="1"
          opacity="0.6"
        />

        {/* Stone sphere — bottom right (kept neutral for tonal contrast) */}
        <circle cx="310" cy="310" r="34" fill="#8C8579" opacity="0.85" />
        <circle cx="298" cy="298" r="8" fill="#F6F2EA" opacity="0.4" />

        {/* Connecting diagonal accent line */}
        <line
          x1="160"
          y1="260"
          x2="290"
          y2="280"
          stroke={t.visualAccent}
          strokeWidth="1"
          opacity="0.6"
          strokeDasharray="3 4"
        />

        {/* Thin horizontal ivory rule */}
        <line
          x1="50"
          y1="350"
          x2="120"
          y2="350"
          stroke="#F6F2EA"
          strokeWidth="2"
          opacity="0.7"
        />

        {/* Small accent secondary block */}
        <rect
          x="50"
          y="80"
          width="10"
          height="40"
          rx="2"
          fill={t.visualSecondary}
          opacity="0.7"
        />
      </svg>

      {/* Floating icon badge — accent-tinted background */}
      <div
        className={cn(
          "absolute bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-2xl text-ivory shadow-lg",
          t.badgeBg
        )}
      >
        <PracticeIcon name={icon} />
      </div>

      {/* Caption (hidden by default — preserved for parity) */}
      <div className="absolute -bottom-3 left-6 right-6 hidden">
        <div className="glass-panel rounded-full px-4 py-2 text-center">
          <span className="text-[10px] font-medium uppercase tracking-luxury text-stone">
            {icon === "scale"
              ? "Balance & Counsel"
              : icon === "gavel"
              ? "Advocacy & Resolution"
              : icon === "landmark"
              ? "State & Constitution"
              : icon === "fileSearch"
              ? "Evidence & Independence"
              : "Structure & Compliance"}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Icon helper — abstracted Lucide icon to match the practice area    */
/* ------------------------------------------------------------------ */

function PracticeIcon({ name }: { name: PracticeArea["icon"] }) {
  const common = {
    className: "h-6 w-6",
    strokeWidth: 1.5,
  } as const;

  switch (name) {
    case "scale":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 3v18" />
          <path d="M7 21h10" />
          <path d="M5 7h14" />
          <path d="M5 7 2 14h6L5 7Z" />
          <path d="M19 7l-3 7h6l-3-7Z" />
        </svg>
      );
    case "gavel":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="m14 13-7.5 7.5a2.12 2.12 0 0 1-3-3L11 10" />
          <path d="m16 16 6-6" />
          <path d="m8 8 6-6" />
          <path d="m9 7 8 8" />
          <path d="m21 11-8-8" />
        </svg>
      );
    case "landmark":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="3" x2="21" y1="22" y2="22" />
          <line x1="6" x2="6" y1="18" y2="11" />
          <line x1="10" x2="10" y1="18" y2="11" />
          <line x1="14" x2="14" y1="18" y2="11" />
          <line x1="18" x2="18" y1="18" y2="11" />
          <polygon points="12 2 20 7 4 7" />
        </svg>
      );
    case "fileSearch":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="m12 18-1.5-1.5" />
          <circle cx="11" cy="11" r="3" />
        </svg>
      );
    case "shieldCheck":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "building":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="16" height="20" x="4" y="2" rx="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
        </svg>
      );
  }
}
