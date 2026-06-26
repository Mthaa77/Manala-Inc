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
}

const TOP_ROW: TrustItem[] = [
  { icon: MapPin, label: "Menlyn Maine", meta: "Pretoria · GP" },
  { icon: Layers, label: "Multidisciplinary Practice", meta: "Legal + Financial" },
  { icon: Scale, label: "Integrated Perspective", meta: "Law × Accounting" },
  { icon: ShieldCheck, label: "Confidential Support", meta: "Discreet · Privileged" },
  { icon: Landmark, label: "Majority Black-Owned", meta: "B-BBEE Aligned" },
  { icon: FileCheck, label: "POPIA Compliant", meta: "PAIA Accessible" },
];

const BOTTOM_ROW: TrustItem[] = [
  { icon: Scale, label: "Employment Law", meta: "CCMA · Labour Court" },
  { icon: Landmark, label: "Competition Law", meta: "Merge Notifications" },
  { icon: ShieldCheck, label: "Civil Litigation", meta: "High Court · ADR" },
  { icon: Layers, label: "Public Law", meta: "Administrative · Constitutional" },
  { icon: FileCheck, label: "Forensic Investigations", meta: "Internal · Regulatory" },
  { icon: MapPin, label: "Pretoria · South Africa", meta: "25°46′S · 28°16′E" },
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
  return (
    <div className="group inline-flex items-center gap-3 md:gap-4 cursor-default">
      {/* Icon — brass ring */}
      <div className="relative flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full border border-brass/30 bg-brass/[0.04] text-brass-light transition-all duration-500 group-hover:border-brass/60 group-hover:bg-brass/10 group-hover:scale-110">
        <item.icon className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} />
        <span className="absolute inset-0 rounded-full border border-brass/20 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500" />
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
      {/* Brass connector */}
      <span
        aria-hidden
        className="ml-2 md:ml-4 h-3 w-px bg-gradient-to-b from-transparent via-brass/40 to-transparent"
      />
    </div>
  );
}
