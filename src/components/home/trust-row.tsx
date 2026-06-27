"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  MapPin,
  Layers,
  Scale,
  ShieldCheck,
  Landmark,
  FileCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* TrustRow — cinematic dual-row marquee                               */
/* ------------------------------------------------------------------ */
/* Replaces the static 4-column trust strip with a continuous          */
/* dual-direction marquee: top row scrolls left, bottom row scrolls    */
/* right. Hover-pauses the whole strip. 3D perspective tilt + brass    */
/* connector geometry for editorial film-credit feel. Matches the      */
/* cinematic hero's mono-label aesthetic.                              */
/* ------------------------------------------------------------------ */

interface TrustItem {
  icon: LucideIcon;
  label: string;
  meta: string;
  accent: "teal" | "brass" | "copper";
}

const TOP_ROW: TrustItem[] = [
  { icon: MapPin, label: "Menlyn Maine", meta: "Pretoria · GP", accent: "teal" },
  { icon: Layers, label: "Multidisciplinary Practice", meta: "Legal + Financial", accent: "brass" },
  { icon: Scale, label: "Integrated Perspective", meta: "Law × Accounting", accent: "copper" },
  { icon: ShieldCheck, label: "Confidential Support", meta: "Discreet · Privileged", accent: "teal" },
  { icon: Landmark, label: "Majority Black-Owned", meta: "B-BBEE Aligned", accent: "brass" },
  { icon: FileCheck, label: "POPIA Compliant", meta: "PAIA Accessible", accent: "copper" },
];

const BOTTOM_ROW: TrustItem[] = [
  { icon: Scale, label: "Employment Law", meta: "CCMA · Labour Court", accent: "brass" },
  { icon: Landmark, label: "Competition Law", meta: "Merge Notifications", accent: "copper" },
  { icon: ShieldCheck, label: "Civil Litigation", meta: "High Court · ADR", accent: "teal" },
  { icon: Layers, label: "Public Law", meta: "Administrative · Constitutional", accent: "brass" },
  { icon: FileCheck, label: "Forensic Investigations", meta: "Internal · Regulatory", accent: "copper" },
  { icon: MapPin, label: "Pretoria · South Africa", meta: "25°46′S · 28°16′E", accent: "teal" },
];

export function TrustRow() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Firm credentials and disciplines"
      className="relative border-y border-brass/15 bg-charcoal text-ivory overflow-hidden cine-grain"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top hairline accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent z-10" />
      {/* Bottom hairline accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent z-10" />

      {/* Edge fades — left + right */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-charcoal to-transparent z-[5] pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-charcoal to-transparent z-[5] pointer-events-none" />

      {/* Section eyebrow — vertical, left edge */}
      <div className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-2">
        <span
          className="text-[9px] uppercase tracking-luxury text-brass/60 text-vertical-rl"
          style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        >
          Credentials
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-brass/40 to-transparent" />
      </div>

      <div className="py-5 md:py-6 relative">
        {/* TOP ROW — scrolls left */}
        <MarqueeRow
          items={TOP_ROW}
          direction="left"
          duration={48}
          paused={paused || !!reduce}
        />

        {/* Brass divider with center diamond */}
        <div className="relative my-3 md:my-4 flex items-center">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-brass/30 to-transparent" />
          <motion.div
            aria-hidden
            className="mx-3 h-1.5 w-1.5 rotate-45 bg-brass/70"
            animate={reduce ? {} : { rotate: [45, 405] }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-brass/30 to-transparent" />
        </div>

        {/* BOTTOM ROW — scrolls right */}
        <MarqueeRow
          items={BOTTOM_ROW}
          direction="right"
          duration={56}
          paused={paused || !!reduce}
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee row — duplicated track for seamless loop                    */
/* ------------------------------------------------------------------ */
function MarqueeRow({
  items,
  direction,
  duration,
  paused,
}: {
  items: TrustItem[];
  direction: "left" | "right";
  duration: number;
  paused: boolean;
}) {
  // Duplicate the items so the track can loop seamlessly.
  const track = [...items, ...items, ...items];
  const xOffset = direction === "left" ? ["0%", "-33.333%"] : ["-33.333%", "0%"];

  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex gap-10 md:gap-14 whitespace-nowrap"
        animate={paused ? {} : { x: xOffset }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {track.map((item, i) => (
          <MarqueeItem key={`${item.label}-${i}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

function MarqueeItem({ item }: { item: TrustItem }) {
  // Per-item accent colour mapping for visual variety across the marquee
  const accentMap = {
    teal: {
      ring: "border-teal/30 group-hover:border-teal/60 group-hover:bg-teal/10",
      icon: "text-teal-light group-hover:text-teal",
      connector: "from-transparent via-teal/40 to-transparent",
      glow: "group-hover:shadow-[0_0_18px_-2px_rgba(15,107,102,0.45)]",
    },
    brass: {
      ring: "border-brass/30 group-hover:border-brass/60 group-hover:bg-brass/10",
      icon: "text-brass-light group-hover:text-brass",
      connector: "from-transparent via-brass/40 to-transparent",
      glow: "group-hover:shadow-[0_0_18px_-2px_rgba(168,138,87,0.45)]",
    },
    copper: {
      ring: "border-copper/30 group-hover:border-copper/60 group-hover:bg-copper/10",
      icon: "text-copper-light group-hover:text-copper",
      connector: "from-transparent via-copper/40 to-transparent",
      glow: "group-hover:shadow-[0_0_18px_-2px_rgba(176,117,86,0.45)]",
    },
  } as const;
  const a = accentMap[item.accent];

  return (
    <div className="group inline-flex items-center gap-3 md:gap-4 cursor-default">
      {/* Icon — accent-coloured ring */}
      <div
        className={cn(
          "relative flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full border bg-white/[0.04] transition-all duration-500 group-hover:scale-110",
          a.ring,
          a.glow
        )}
      >
        <item.icon className={cn("h-3.5 w-3.5 md:h-4 md:w-4 transition-colors duration-300", a.icon)} strokeWidth={1.5} />
        <span className={cn("absolute inset-0 rounded-full border opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500", a.ring)} />
      </div>
      {/* Label + meta */}
      <div className="flex items-baseline gap-2 md:gap-3">
        <span
          className="text-sm md:text-base font-medium text-ivory/90 transition-colors duration-300 group-hover:text-ivory"
          style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
        >
          {item.label}
        </span>
        <span
          className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-brass/60"
          style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        >
          {item.meta}
        </span>
      </div>
      {/* Accent connector */}
      <span
        aria-hidden
        className={cn("ml-2 md:ml-4 h-3 w-px bg-gradient-to-b", a.connector)}
      />
    </div>
  );
}
