"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  Scale,
  Gavel,
  Landmark,
  FileSearch,
  ShieldCheck,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PracticeArea, PracticeAreaTheme } from "@/data/practiceAreas";

/* ------------------------------------------------------------------ */
/* PracticeAreaCard — vibrant jewel-tone interactive card                */
/* ------------------------------------------------------------------ */
/* Each practice area has a signature colour theme (teal, amber,        */
/* burgundy, forest, copper) that drives:                              */
/*  • Icon container background + glow                                  */
/*  • Animated conic gradient border (rotates on hover)                 */
/*  • Accent hairlines, number badge, matter pills                      */
/*  • Hover spotlight tint                                             */
/*  • Title gradient fill on hover                                      */
/*                                                                     */
/* Interactions:                                                       */
/*  • 3D perspective tilt (±3deg) following cursor                      */
/*  • Radial spotlight reveal tracking the cursor (theme-tinted)        */
/*  • Conic gradient border ring (rotates 360° on hover, 8s)            */
/*  • Reveal-on-hover "common matters" pills (staggered)               */
/*  • Approach step indicators (4 dots, theme-coloured, fill on hover)  */
/*  • Layered premium shadows → theme shadow on hover                  */
/*  • Staggered entrance (0.1s per card)                                */
/*  • useReducedMotion fully respected                                  */
/* ------------------------------------------------------------------ */

const iconMap = {
  scale: Scale,
  gavel: Gavel,
  landmark: Landmark,
  fileSearch: FileSearch,
  shieldCheck: ShieldCheck,
  building: Building2,
};

const EASE = [0.22, 1, 0.36, 1] as const;

/* Per-theme colour tokens. Each theme provides:
 *  • Tailwind utility classes for static styling (accent text, pill borders,
 *    step fills, title gradient, hover shadow, glow orb).
 *  • Inline-style values for dynamic hover states (icon idle/solid bg,
 *    glow rgb for box-shadow, accent rgb for border-color) — these can't be
 *    done with cn() because group-hover/card: variants can't be concatenated
 *    at runtime.
 */
type ThemeTokens = {
  /** Spotlight reveal tint (rgba). */
  spotlight: string;
  /** Conic gradient border stops. */
  conicStops: string;
  /** Accent text colour (Tailwind class). */
  accent: string;
  /** Hover glow orb bg (Tailwind class). */
  glow: string;
  /** Matter pill border + text colour (Tailwind classes). */
  pillAccent: string;
  /** Title hover gradient class. */
  titleGradient: string;
  /** Shadow on hover (Tailwind class). */
  hoverShadow: string;
  /** Step indicator active fill (Tailwind class). */
  stepFill: string;
  /** Icon idle background (inline style — subtle tint). */
  iconIdleBg: string;
  /** Icon hover background (inline style — solid theme colour). */
  iconSolidBg: string;
  /** Glow rgb for box-shadow (e.g. "rgba(15,107,102,0.4)"). */
  glowRgb: string;
  /** Accent rgb for border-color (e.g. "rgba(15,107,102,0.3)"). */
  accentRgb: string;
};

const THEME_TOKENS: Record<PracticeAreaTheme, ThemeTokens> = {
  teal: {
    spotlight: "rgba(15, 107, 102, 0.16)",
    conicStops: "#0F6B66, #2A9D97, #D89B3F, #2A9D97, #0F6B66",
    accent: "text-teal",
    glow: "bg-teal/12",
    pillAccent: "border-teal/30 text-teal",
    titleGradient: "text-gradient-teal-amber",
    hoverShadow: "shadow-[0_24px_60px_-16px_rgba(15,107,102,0.40)]",
    stepFill: "bg-teal",
    iconIdleBg: "rgba(15, 107, 102, 0.08)",
    iconSolidBg: "#0F6B66",
    glowRgb: "rgba(15,107,102,0.40)",
    accentRgb: "rgba(15,107,102,0.30)",
  },
  amber: {
    spotlight: "rgba(216, 155, 63, 0.16)",
    conicStops: "#D89B3F, #C2A679, #0F6B66, #C2A679, #D89B3F",
    accent: "text-amber",
    glow: "bg-amber/12",
    pillAccent: "border-amber/30 text-amber-deep",
    titleGradient: "text-gradient-sunset-bold",
    hoverShadow: "shadow-[0_24px_60px_-16px_rgba(216,155,63,0.42)]",
    stepFill: "bg-amber",
    iconIdleBg: "rgba(216, 155, 63, 0.10)",
    iconSolidBg: "#D89B3F",
    glowRgb: "rgba(216,155,63,0.42)",
    accentRgb: "rgba(216,155,63,0.30)",
  },
  burgundy: {
    spotlight: "rgba(122, 46, 46, 0.16)",
    conicStops: "#7A2E2E, #B07556, #D89B3F, #B07556, #7A2E2E",
    accent: "text-[#7A2E2E]",
    glow: "bg-[#7A2E2E]/12",
    pillAccent: "border-[#7A2E2E]/30 text-[#7A2E2E]",
    titleGradient: "text-gradient-burgundy-brass",
    hoverShadow: "shadow-[0_24px_60px_-16px_rgba(122,46,46,0.40)]",
    stepFill: "bg-[#7A2E2E]",
    iconIdleBg: "rgba(122, 46, 46, 0.08)",
    iconSolidBg: "#7A2E2E",
    glowRgb: "rgba(122,46,46,0.40)",
    accentRgb: "rgba(122,46,46,0.30)",
  },
  forest: {
    spotlight: "rgba(42, 58, 46, 0.16)",
    conicStops: "#2A3A2E, #3D5142, #A88A57, #3D5142, #2A3A2E",
    accent: "text-forest",
    glow: "bg-forest/12",
    pillAccent: "border-forest/30 text-forest",
    titleGradient: "text-gradient-forest",
    hoverShadow: "shadow-forest-lg",
    stepFill: "bg-forest",
    iconIdleBg: "rgba(42, 58, 46, 0.08)",
    iconSolidBg: "#2A3A2E",
    glowRgb: "rgba(42,58,46,0.40)",
    accentRgb: "rgba(42,58,46,0.30)",
  },
  copper: {
    spotlight: "rgba(176, 117, 86, 0.16)",
    conicStops: "#B07556, #C98B7A, #D89B3F, #C98B7A, #B07556",
    accent: "text-copper",
    glow: "bg-copper/12",
    pillAccent: "border-copper/30 text-copper",
    titleGradient: "text-gradient-brass-copper",
    hoverShadow: "shadow-[0_24px_60px_-16px_rgba(176,117,86,0.40)]",
    stepFill: "bg-copper",
    iconIdleBg: "rgba(176, 117, 86, 0.10)",
    iconSolidBg: "#B07556",
    glowRgb: "rgba(176,117,86,0.40)",
    accentRgb: "rgba(176,117,86,0.30)",
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: EASE },
  }),
};

interface PracticeAreaCardProps {
  area: PracticeArea;
  index?: number;
  featured?: boolean;
}

export function PracticeAreaCard({
  area,
  index = 0,
  featured = false,
}: PracticeAreaCardProps) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLAnchorElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const Icon = iconMap[area.icon];
  const t = THEME_TOKENS[area.theme];

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    // 3D tilt — max ±3deg, perspective 1000px
    const rotX = ((y - cy) / cy) * -3;
    const rotY = ((x - cx) / cx) * 3;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`;
    // Spotlight reveal — theme-tinted radial gradient tracks cursor
    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(circle 280px at ${x}px ${y}px, ${t.spotlight}, transparent 60%)`;
    }
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    if (spotlightRef.current) {
      spotlightRef.current.style.background = "transparent";
    }
    setIsHovered(false);
  };

  // Show up to 3 common matters as pills on hover.
  const matterPills = area.commonMatters.slice(0, 3);

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="group/card h-full"
    >
      <Link
        ref={cardRef}
        href={`/practice-areas/${area.slug}`}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: "preserve-3d",
          transition:
            "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={cn(
          "group relative block h-full overflow-hidden rounded-2xl border border-border bg-card/90 glass-panel shadow-premium-md hover:border-transparent transition-all duration-500",
          t.hoverShadow,
          featured ? "p-8 md:p-10" : "p-6 md:p-7"
        )}
      >
        {/* -------- Animated conic gradient border (rotates on hover) ---- */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
          style={{
            padding: "1px",
            background: `conic-gradient(from 0deg, ${t.conicStops})`,
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            animation: isHovered && !reduce ? "paCardSpin 8s linear infinite" : "none",
          }}
        />

        {/* -------- Theme-tinted radial mesh pattern (atmospheric) ------ */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: isHovered ? 0.9 : 0.5,
            background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${t.spotlight.replace("0.16", "0.10")}, transparent 60%), radial-gradient(ellipse 60% 50% at 100% 100%, ${t.spotlight.replace("0.16", "0.06")}, transparent 60%)`,
          }}
        />

        {/* -------- Spotlight cursor reveal (theme-tinted) ------------- */}
        <div
          ref={spotlightRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: "transparent" }}
        />

        {/* -------- Hover gradient accent overlay ----------------------- */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.03] via-transparent to-brass/[0.03] opacity-0 group-hover/card:opacity-100 transition-opacity duration-700" />

        {/* -------- Theme glow orb (top-right, appears on hover) -------- */}
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full blur-3xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-700",
            t.glow
          )}
        />

        {/* -------- Bottom-right corner accent lines (slides in) -------- */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-700"
        >
          <div className="flex flex-col items-end gap-1 p-4">
            <div className={cn("w-10 h-px", t.stepFill, "opacity-60")} />
            <div className={cn("w-6 h-px", t.stepFill, "opacity-40")} />
            <div className={cn("w-3 h-px", t.stepFill, "opacity-20")} />
          </div>
        </div>

        {/* -------- Dot grid texture (appears on hover) ----------------- */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/card:opacity-[0.04] transition-opacity duration-700"
          style={{
            backgroundImage:
              "radial-gradient(circle, #1C1B19 0.5px, transparent 0.5px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* -------- Card content (3D-elevated) -------------------------- */}
        <div
          className="relative flex h-full flex-col"
          style={{ transform: reduce ? "none" : "translateZ(40px)" }}
        >
          {/* Header row: icon + arrow */}
          <div className="flex items-start justify-between mb-6">
            <div className="relative">
              {/* Icon container — idle = theme tint, hover = solid theme colour */}
              <div
                className="relative flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-500 group-hover/card:scale-110"
                style={{
                  background: isHovered
                    ? t.iconSolidBg
                    : t.iconIdleBg,
                  boxShadow: isHovered
                    ? `0 8px 22px -6px ${t.glowRgb}`
                    : "none",
                }}
              >
                <Icon
                  className={cn(
                    "relative h-6 w-6 transition-colors duration-500",
                    isHovered ? "text-ivory" : t.accent
                  )}
                  strokeWidth={1.5}
                />
                {/* Expanding ring on hover */}
                <span
                  className="absolute inset-0 rounded-xl border opacity-0 group-hover/card:opacity-100 group-hover/card:scale-125 transition-all duration-500"
                  style={{ borderColor: t.accentRgb }}
                />
                {/* Brass dot — top-right of icon */}
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-brass opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
                />
              </div>
            </div>
            <ArrowUpRight
              className={cn(
                "h-5 w-5 transition-all duration-500 group-hover/card:rotate-12 group-hover/card:scale-110",
                isHovered ? t.accent : "text-stone"
              )}
              strokeWidth={1.75}
            />
          </div>

          {/* Editorial mono label — "01 · Employment" + animated hairline */}
          <div className="mb-3 flex items-center gap-3">
            <span
              className={cn(
                "text-[10px] uppercase tracking-luxury font-medium transition-colors duration-300",
                t.accent
              )}
              style={{
                fontFamily: "var(--font-plex-mono), ui-monospace, monospace",
              }}
            >
              {String(index + 1).padStart(2, "0")} · {area.shortTitle}
            </span>
            <span
              className={cn(
                "h-px w-6 transition-all duration-500",
                t.stepFill,
                "opacity-40 group-hover/card:w-10 group-hover/card:opacity-70"
              )}
            />
          </div>

          {/* Title — Fraunces display serif, gradient fill on hover */}
          <h3
            className={cn(
              "font-semibold leading-tight transition-all duration-500 mb-3",
              featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl",
              isHovered ? t.titleGradient : "text-charcoal"
            )}
            style={{
              fontFamily:
                "var(--font-fraunces), var(--font-cormorant), Georgia, serif",
              fontOpticalSizing: "auto",
              fontVariationSettings: '"opsz" 36',
              letterSpacing: "-0.02em",
              textShadow: isHovered
                ? "0 2px 6px rgba(28,27,25,0.06)"
                : "0 1px 3px rgba(28,27,25,0.04)",
            }}
          >
            {area.title}
          </h3>

          {/* Tagline */}
          <p
            className={cn(
              "text-charcoal-soft leading-relaxed mb-5 flex-1",
              featured ? "text-base" : "text-sm"
            )}
          >
            {area.tagline}
          </p>

          {/* -------- Approach step indicators (4 dots, fill on hover) -- */}
          <div className="mb-5 flex items-center gap-2">
            <span
              className="text-[9px] uppercase tracking-[0.2em] text-stone/50 mr-1"
              style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            >
              Approach
            </span>
            {area.approach.map((step, i) => (
              <div
                key={step.step}
                className="flex items-center gap-1.5"
              >
                <div
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-all duration-500",
                    isHovered
                      ? cn(t.stepFill, "scale-110")
                      : "bg-stone/20"
                  )}
                  style={{
                    transitionDelay: `${i * 80}ms`,
                  }}
                />
                {i < area.approach.length - 1 && (
                  <div
                    className={cn(
                      "h-px w-3 transition-colors duration-500",
                      isHovered ? t.stepFill : "bg-stone/15"
                    )}
                    style={{
                      transitionDelay: `${i * 80 + 40}ms`,
                      opacity: isHovered ? 0.5 : 1,
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* -------- Common matters pills (reveal on hover) ------------ */}
          <div
            className="flex flex-wrap gap-1.5 mb-5 transition-all duration-500"
            style={{
              opacity: isHovered ? 1 : 0.55,
              transform: isHovered ? "translateY(0)" : "translateY(2px)",
            }}
          >
            {matterPills.map((matter, i) => (
              <span
                key={matter.title}
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-medium leading-none transition-all duration-500",
                  t.pillAccent,
                  "bg-card/60"
                )}
                style={{
                  transitionDelay: `${i * 60}ms`,
                }}
              >
                <span
                  className={cn("h-1 w-1 rounded-full", t.stepFill)}
                  aria-hidden="true"
                />
                {matter.title.length > 28
                  ? matter.title.slice(0, 26) + "…"
                  : matter.title}
              </span>
            ))}
          </div>

          {/* -------- Matter count + FAQ count meta -------------------- */}
          <div className="mb-4 flex items-center gap-2 text-xs text-charcoal-soft/70">
            <span
              aria-hidden="true"
              className={cn("inline-block h-1 w-1 rounded-full", t.stepFill, "opacity-60")}
            />
            <span className="tabular-nums">
              {area.commonMatters.length} matters
            </span>
            <span aria-hidden="true" className="text-stone/30">·</span>
            <span className="tabular-nums">{area.faqs.length} FAQs</span>
            <span aria-hidden="true" className="text-stone/30">·</span>
            <span className="tabular-nums">{area.approach.length} steps</span>
          </div>

          {/* -------- CTA link with animated underline ----------------- */}
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-300",
              isHovered ? t.accent : "text-forest group-hover/card:" + t.accent
            )}
          >
            <span className="relative">
              Explore Practice Area
              <span
                className={cn(
                  "absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-500",
                  t.stepFill
                )}
                style={{ width: isHovered ? "100%" : "0%" }}
              />
            </span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/card:translate-x-1 group-hover/card:-translate-y-0.5"
              strokeWidth={2}
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
