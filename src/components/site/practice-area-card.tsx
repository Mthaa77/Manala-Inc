"use client";

import { useRef, type MouseEvent } from "react";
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
import type { PracticeArea } from "@/data/practiceAreas";

/* ------------------------------------------------------------------ */
/* PracticeAreaCard — premium editorial card                            */
/* ------------------------------------------------------------------ */
/* • 3D perspective tilt (±3deg) following cursor                       */
/* • Radial spotlight reveal that tracks the cursor                     */
/* • Brass gradient hairline that scales 0→1 across the top on hover    */
/* • Cormorant Garamond display title, IBM Plex Mono editorial label   */
/* • Layered premium shadows (shadow-premium-md → shadow-forest-lg)     */
/* • Subtle radial mesh pattern overlay                                 */
/* • Staggered entrance (0.1s per card)                                 */
/* • useReducedMotion fully respected — all motion disabled when true  */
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
  const Icon = iconMap[area.icon];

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
    // Spotlight reveal — radial gradient tracks cursor
    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(circle 240px at ${x}px ${y}px, rgba(168, 138, 87, 0.14), transparent 60%)`;
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    if (spotlightRef.current) {
      spotlightRef.current.style.background = "transparent";
    }
  };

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
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: "preserve-3d",
          transition:
            "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={cn(
          "group relative block h-full overflow-hidden rounded-2xl border border-border bg-card/85 glass-panel shadow-premium-md hover:shadow-forest-lg hover:border-forest/40",
          featured ? "p-8 md:p-10" : "p-6 md:p-7"
        )}
      >
        {/* Subtle radial mesh pattern overlay — atmospheric base */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(168, 138, 87, 0.06), transparent 60%), radial-gradient(ellipse 60% 50% at 100% 100%, rgba(42, 58, 46, 0.04), transparent 60%)",
          }}
        />

        {/* Spotlight cursor reveal — tracks the mouse */}
        <div
          ref={spotlightRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: "transparent" }}
        />

        {/* Hover gradient accent overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.04] via-transparent to-brass/[0.04] opacity-0 group-hover/card:opacity-100 transition-opacity duration-700" />

        {/* Brass gradient hairline — scales 0 → 1 from left on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 right-0 h-px origin-left scale-x-0 group-hover/card:scale-x-100 transition-transform duration-700 ease-out bg-gradient-brass"
        />

        {/* Animated corner accent — top right glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-12 -right-12 h-24 w-24 rounded-full bg-brass/8 blur-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-700"
        />

        {/* Background pattern — subtle dot grid that appears on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/card:opacity-[0.04] transition-opacity duration-700"
          style={{
            backgroundImage:
              "radial-gradient(circle, #1C1B19 0.5px, transparent 0.5px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* Bottom-right corner brass accent — slides in on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-700"
        >
          <div className="flex flex-col items-end gap-1 p-4">
            <div className="w-8 h-px bg-brass/40" />
            <div className="w-4 h-px bg-brass/30" />
            <div className="w-2 h-px bg-brass/20" />
          </div>
        </div>

        <div
          className="relative flex h-full flex-col"
          style={{ transform: reduce ? "none" : "translateZ(40px)" }}
        >
          <div className="flex items-start justify-between mb-6">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-forest/8 text-forest transition-all duration-500 group-hover/card:bg-forest group-hover/card:text-ivory group-hover/card:scale-110 group-hover/card:shadow-[0_8px_20px_-6px_rgba(42,58,46,0.4)]">
              <Icon className="h-6 w-6" strokeWidth={1.5} />
              {/* Subtle ring on hover */}
              <span className="absolute inset-0 rounded-xl border border-forest/20 opacity-0 group-hover/card:opacity-100 group-hover/card:scale-125 transition-all duration-500" />
              {/* Small brass dot — top-right of icon */}
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-brass opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
              />
            </div>
            <ArrowUpRight
              className="h-5 w-5 text-stone transition-all duration-500 group-hover/card:text-brass group-hover/card:rotate-12 group-hover/card:scale-110"
              strokeWidth={1.75}
            />
          </div>

          {/* Editorial mono label — "01 · Employment" */}
          <div className="mb-3 flex items-center gap-3">
            <span
              className="text-[10px] uppercase tracking-luxury text-brass/70"
              style={{
                fontFamily: "var(--font-plex-mono), ui-monospace, monospace",
              }}
            >
              {String(index + 1).padStart(2, "0")} · {area.shortTitle}
            </span>
            <span className="h-px w-6 bg-brass/30 group-hover/card:w-10 transition-all duration-500" />
          </div>

          <h3
            className={cn(
              "font-semibold text-charcoal leading-tight transition-colors duration-300 group-hover/card:text-forest mb-3",
              featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
            )}
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
            }}
          >
            {area.title}
          </h3>

          <p
            className={cn(
              "text-stone leading-relaxed mb-6 flex-1",
              featured ? "text-base" : "text-sm"
            )}
          >
            {area.tagline}
          </p>

          {/* Matter count indicator — subtle, derived from data */}
          {area.commonMatters.length > 0 && (
            <div className="mb-4 flex items-center gap-2 text-xs text-stone/70">
              <span
                aria-hidden="true"
                className="inline-block h-1 w-1 rounded-full bg-brass/60"
              />
              <span className="tabular-nums">
                {area.commonMatters.length} common matters
              </span>
              <span aria-hidden="true" className="text-stone/30">
                ·
              </span>
              <span className="tabular-nums">{area.faqs.length} FAQs</span>
            </div>
          )}

          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest group-hover/card:text-forest-light transition-colors">
            <span className="relative">
              Explore Practice Area
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-500 group-hover/card:w-full" />
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/card:translate-x-1 group-hover/card:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
