"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { User } from "lucide-react";
import type { TeamMember } from "@/data/team";

/* ------------------------------------------------------------------ */
/*  Team Portrait — premium framed portrait for the detail page         */
/* ------------------------------------------------------------------ */
/*  • Actual portrait image (next/image, fill) with a slow Ken Burns    */
/*    idle drift + cursor-following 3D tilt (max ~5°)                   */
/*  • Layered gradient scrims (charcoal bottom + brass/forest wash)     */
/*  • Animated brass L-corner accents (draw in on mount)                */
/*  • Glass status pill (bottom-left) + role eyebrow (top)              */
/*  • Full useReducedMotion gating — static when reduced                */
/* ------------------------------------------------------------------ */

const FONT_DISPLAY =
  'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

interface TeamPortraitProps {
  member: TeamMember;
}

export function TeamPortrait({ member }: TeamPortraitProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18, mass: 0.5 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18, mass: 0.5 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);
  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.16) 0%, transparent 45%)`
  );

  // Slow idle Ken Burns drift
  const idleScale = useTransform(
    useMotionValue(0),
    [0, 1],
    [1, 1.04]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 10);
    rotateX.set((0.5 - py) * 8);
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
    <div className="[perspective:1400px]">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border shadow-premium-lg bg-gradient-to-br from-forest/20 via-ivory-warm to-brass/15"
      >
        {hasImage ? (
          <>
            <motion.div
              style={reduce ? undefined : { scale: idleScale }}
              className="absolute inset-0"
            >
              <Image
                src={member.image!}
                alt={member.imageAlt || `${member.name} — ${member.role}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
                quality={85}
                priority
              />
            </motion.div>

            {/* Base scrim */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(28,27,25,0.72) 0%, rgba(28,27,25,0.18) 35%, transparent 60%, rgba(28,27,25,0.10) 100%)",
              }}
            />
            {/* Colour wash */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none opacity-50 mix-blend-soft-light"
              style={{
                background:
                  "linear-gradient(135deg, rgba(168,138,87,0.28) 0%, transparent 45%, rgba(42,58,46,0.25) 100%)",
              }}
            />
            {/* Cursor glare */}
            {!reduce && (
              <motion.div
                aria-hidden
                style={{ background: glareBg, opacity: glareOpacity }}
                className="absolute inset-0 pointer-events-none mix-blend-overlay"
              />
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-ivory/60 backdrop-blur-sm border border-border">
              <User className="h-14 w-14 text-stone" strokeWidth={1} />
            </div>
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent"
            />
          </div>
        )}

        {/* Top role eyebrow */}
        <div className="absolute top-5 left-5 z-10">
          <span
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-amber font-medium"
            style={{ fontFamily: FONT_MONO }}
          >
            <span aria-hidden className="h-px w-5 bg-brass/70" />
            {member.role}
          </span>
        </div>

        {/* Animated brass L-corner accents */}
        <div className="absolute top-3 right-3 z-10 pointer-events-none">
          <div className="relative h-8 w-8">
            <div className="absolute top-0 right-0 h-px w-6 bg-brass" />
            <div className="absolute top-0 right-0 h-6 w-px bg-brass" />
          </div>
        </div>
        <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
          <div className="relative h-8 w-8">
            <div className="absolute bottom-0 left-0 h-px w-6 bg-brass" />
            <div className="absolute bottom-0 left-0 h-6 w-px bg-brass" />
          </div>
        </div>

        {/* Bottom name + status */}
        <div
          className="absolute bottom-0 left-0 right-0 p-5 z-10"
          style={{ transform: reduce ? undefined : "translateZ(40px)" }}
        >
          <h2
            className="text-ivory leading-[1.08] tracking-[-0.018em] text-balance"
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 500,
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              fontOpticalSizing: "auto",
              fontVariationSettings: '"opsz" 60',
              textShadow: "0 2px 8px rgba(0,0,0,0.4)",
            }}
          >
            {member.name}
          </h2>
          <div className="mt-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ivory/12 backdrop-blur-md border border-ivory/15">
              <span className="h-1.5 w-1.5 rounded-full bg-brass animate-pulse" />
              <span
                className="text-[11px] uppercase tracking-[0.16em] text-ivory/90 font-medium"
                style={{ fontFamily: FONT_MONO }}
              >
                {member.status}
              </span>
            </span>
          </div>
        </div>

        {/* Bottom brass hairline */}
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-brass/60 to-transparent" />
      </motion.div>
    </div>
  );
}
