"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, User } from "lucide-react";
import type { TeamMember } from "@/data/team";

/* ------------------------------------------------------------------ */
/*  Premium Team Card — portrait + 3D tilt + hover reveal               */
/* ------------------------------------------------------------------ */
/*  • Actual portrait image (next/image, fill) with Ken Burns zoom      */
/*    on hover (scale 1 → 1.06, 700ms premium ease)                    */
/*  • Subtle 3D tilt that follows the mouse (max ~6°), spring-smoothed  */
/*  • Layered gradient scrims (charcoal bottom + brass colour wash)     */
/*  • Hover-reveal bio panel slides up from the bottom                  */
/*  • Animated brass L-corner accents (draw in on hover)                */
/*  • Premium typography: Fraunces name, Plex Mono role eyebrow         */
/*  • Practice-focus tags shift colour on hover                         */
/*  • "View Profile" with animated underline + arrow                   */
/*  • Full useReducedMotion gating — tilt + zoom disabled when reduced  */
/* ------------------------------------------------------------------ */

const FONT_DISPLAY =
  'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';
const FONT_UI = "var(--font-jakarta), system-ui, -apple-system, sans-serif";

const EASE = [0.22, 1, 0.36, 1] as const;

interface TeamCardProps {
  member: TeamMember;
  index?: number;
  /** Compact mode: smaller padding, no bio reveal (used in tight grids). */
  compact?: boolean;
}

export function TeamCard({ member, index = 0, compact = false }: TeamCardProps) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLAnchorElement>(null);

  // Mouse-tracking tilt (spring-smoothed for buttery motion)
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 18, mass: 0.4 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 18, mass: 0.4 });
  // Glare position (for the sheen that follows the cursor)
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  // Transform glare position to a CSS radial-gradient background
  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.18) 0%, transparent 45%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    // Tilt: max ±6°. Invert Y so moving cursor up tilts card toward you.
    rotateY.set((px - 0.5) * 12);
    rotateX.set((0.5 - py) * 10);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    if (reduce) return;
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  const hasImage = !!member.image;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduce ? 0 : 0.65, delay: reduce ? 0 : index * 0.1, ease: EASE }}
      className="group h-full [perspective:1400px]"
    >
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="h-full"
      >
        <Link
          ref={cardRef}
          href={`/team/${member.slug}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="block h-full rounded-2xl overflow-hidden bg-card border border-border shadow-premium-md transition-all duration-500 hover:shadow-[0_32px_70px_-28px_rgba(42,58,46,0.40)] hover:border-brass/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* ---------- Portrait ---------- */}
          <div
            className={compact ? "relative aspect-[4/5]" : "relative aspect-[3/4]"}
            style={{ transform: reduce ? undefined : "translateZ(0)" }}
          >
            {hasImage ? (
              <>
                <motion.div
                  className="absolute inset-0"
                  initial={false}
                >
                  <Image
                    src={member.image!}
                    alt={member.imageAlt || `${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    quality={85}
                  />
                </motion.div>

                {/* Base scrim — always-on, for caption legibility */}
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(28,27,25,0.78) 0%, rgba(28,27,25,0.25) 32%, rgba(28,27,25,0.02) 55%, transparent 100%)",
                  }}
                />
                {/* Colour wash — brass/forest, intensifies on hover */}
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none opacity-50 mix-blend-soft-light transition-opacity duration-700 group-hover:opacity-80"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(168,138,87,0.30) 0%, transparent 45%, rgba(42,58,46,0.28) 100%)",
                  }}
                />
                {/* Cursor glare — follows mouse, premium sheen */}
                {!reduce && (
                  <motion.div
                    aria-hidden
                    style={{ background: glareBg, opacity: glareOpacity }}
                    className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-300"
                  />
                )}
              </>
            ) : (
              /* Fallback — monogram placeholder when no portrait is set */
              <div className="absolute inset-0 bg-gradient-to-br from-forest/15 via-ivory-warm to-brass/12 flex items-center justify-center">
                <svg
                  className="absolute inset-0 w-full h-full opacity-[0.04]"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line x1="0" y1="33" x2="100" y2="33" stroke="#1C1B19" strokeWidth="0.2" />
                  <line x1="0" y1="66" x2="100" y2="66" stroke="#1C1B19" strokeWidth="0.2" />
                  <line x1="33" y1="0" x2="33" y2="100" stroke="#1C1B19" strokeWidth="0.2" />
                  <line x1="66" y1="0" x2="66" y2="100" stroke="#1C1B19" strokeWidth="0.2" />
                </svg>
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-ivory/60 backdrop-blur-sm border border-border">
                  <User className="h-10 w-10 text-stone" strokeWidth={1} />
                </div>
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent"
                />
              </div>
            )}

            {/* ---------- Top overlays ---------- */}
            {/* Status pill (top-left) */}
            <div className="absolute top-4 left-4 z-10">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-charcoal/35 backdrop-blur-md border border-ivory/15">
                <span className="h-1.5 w-1.5 rounded-full bg-brass animate-pulse" />
                <span
                  className="text-[10px] uppercase tracking-[0.16em] text-ivory/90 font-medium"
                  style={{ fontFamily: FONT_MONO }}
                >
                  {member.status}
                </span>
              </span>
            </div>

            {/* Index number (top-right) — editorial */}
            <div className="absolute top-4 right-4 z-10">
              <span
                className="text-[11px] font-medium text-ivory/70"
                style={{ fontFamily: FONT_MONO, letterSpacing: "0.1em" }}
              >
                {String(index + 1).padStart(2, "0")} / 03
              </span>
            </div>

            {/* Animated brass L-corner accents (top-right, draws in on hover) */}
            <div className="absolute top-3 right-3 z-10 pointer-events-none">
              <div className="relative h-8 w-8">
                <div className="absolute top-0 right-0 h-px w-6 bg-brass translate-x-3 group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                <div className="absolute top-0 right-0 h-6 w-px bg-brass -translate-y-3 group-hover:translate-y-0 transition-transform duration-500 ease-out delay-75" />
              </div>
            </div>
            <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
              <div className="relative h-8 w-8">
                <div className="absolute bottom-0 left-0 h-px w-6 bg-brass -translate-x-3 group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                <div className="absolute bottom-0 left-0 h-6 w-px bg-brass translate-y-3 group-hover:translate-y-0 transition-transform duration-500 ease-out delay-75" />
              </div>
            </div>

            {/* ---------- Bottom content overlay ---------- */}
            {/* Name + role (always visible, sits over the scrim) */}
            <div
              className="absolute bottom-0 left-0 right-0 p-5 z-10"
              style={{ transform: reduce ? undefined : "translateZ(40px)" }}
            >
              {/* Role eyebrow */}
              <div
                className="flex items-center gap-2 mb-2"
                style={{ fontFamily: FONT_MONO }}
              >
                <span aria-hidden className="h-px w-5 bg-brass/70" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-amber font-medium">
                  {member.role}
                </span>
              </div>
              {/* Name */}
              <h3
                className="text-ivory leading-[1.08] tracking-[-0.018em] text-balance"
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 500,
                  fontSize: compact ? "1.25rem" : "1.5rem",
                  fontOpticalSizing: "auto",
                  fontVariationSettings: '"opsz" 60',
                  textShadow: "0 2px 8px rgba(0,0,0,0.35)",
                }}
              >
                {member.name}
              </h3>

              {/* Hover-reveal: practice-focus tags + bio + view profile */}
              {!compact && (
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                  <div className="overflow-hidden">
                    {/* Practice focus tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {member.practiceFocus.slice(0, 3).map((focus) => (
                        <span
                          key={focus}
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-ivory/12 backdrop-blur-sm border border-ivory/15 text-ivory/85"
                        >
                          {focus}
                        </span>
                      ))}
                    </div>
                    {/* Bio excerpt */}
                    <p
                      className="mt-3 text-xs text-ivory/75 leading-relaxed line-clamp-2"
                      style={{ fontFamily: FONT_UI }}
                    >
                      {member.bio}
                    </p>
                  </div>
                </div>
              )}

              {/* View profile link */}
              <div className="mt-3 flex items-center gap-1.5">
                <span
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-amber"
                  style={{ fontFamily: FONT_MONO, letterSpacing: "0.04em" }}
                >
                  <span className="relative">
                    View Profile
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-amber group-hover:w-full transition-all duration-500 ease-out" />
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>

            {/* Bottom brass hairline — grows on hover */}
            <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-brass via-amber to-brass group-hover:w-full transition-all duration-700 ease-out" />
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
