"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Layers, Scale, Users, type LucideIcon } from "lucide-react";
import { AnimatedSectionHeading } from "@/components/site/reveal";

/* ------------------------------------------------------------------ */
/* ValueProposition — magnetic 3D tilt cards with spotlight cursor     */
/* ------------------------------------------------------------------ */
/* Each card tilts toward the cursor (3D perspective) and reveals a    */
/* radial spotlight that tracks the mouse position. Premium display    */
/* typography on hover. Preserves all existing content.                */
/* ------------------------------------------------------------------ */

interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string;
}

const values: Value[] = [
  {
    icon: Layers,
    title: "Multidisciplinary Expertise",
    description:
      "A single team spanning employment, competition, litigation, public law and forensic investigations — with financial perspective integrated where it matters.",
    tag: "01 · Breadth",
  },
  {
    icon: Scale,
    title: "Integrated Legal & Financial Perspective",
    description:
      "Legal problems rarely arrive in isolation. Our structure combines legal counsel with accounting and financial insight to produce more complete advice.",
    tag: "02 · Depth",
  },
  {
    icon: Users,
    title: "Client-Focused, Strategic Support",
    description:
      "We begin with your commercial reality, agree a clear scope, and pursue matters strategically — communicating plainly throughout.",
    tag: "03 · Alignment",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: EASE },
  }),
};

export function ValueProposition() {
  const reduce = useReducedMotion();

  return (
    <section className="py-16 md:py-24 bg-ivory relative overflow-hidden band-jewel-top">
      {/* Vibrant jewel mesh overlay — subtle, atmospheric */}
      <div aria-hidden="true" className="absolute inset-0 bg-mesh-jewel-light opacity-40 pointer-events-none" />

      {/* Architectural vertical guides */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
        fill="none"
        aria-hidden="true"
      >
        <line x1="400" y1="0" x2="400" y2="800" stroke="#1C1B19" strokeWidth="1" />
        <line x1="800" y1="0" x2="800" y2="800" stroke="#1C1B19" strokeWidth="1" />
        {/* Brass horizontal accents */}
        <line x1="0" y1="120" x2="1200" y2="120" stroke="#A88A57" strokeWidth="0.4" strokeDasharray="2 8" />
        <line x1="0" y1="680" x2="1200" y2="680" stroke="#A88A57" strokeWidth="0.4" strokeDasharray="2 8" />
      </svg>

      {/* Ambient orbs — very subtle */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-3xl bg-forest pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full opacity-[0.05] blur-3xl bg-brass pointer-events-none"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <AnimatedSectionHeading
          eyebrow="Why Manala & Co"
          title="Legal precision. Commercial understanding. Practical strategy."
          description="A multidisciplinary approach built for the complexity faced by modern businesses, executives and regulated organisations."
          align="center"
          className="mb-14 md:mb-16"
          gradient
          gradientVariant="aurora"
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <MagneticCard value={value} index={i} reduce={!!reduce} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MagneticCard — 3D tilt + spotlight cursor tracking                  */
/* ------------------------------------------------------------------ */
function MagneticCard({
  value,
  index,
  reduce,
}: {
  value: Value;
  index: number;
  reduce: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    // Tilt — max ±6deg
    const rotX = ((y - cy) / cy) * -4;
    const rotY = ((x - cx) / cx) * 4;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`;
    // Spotlight position
    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(circle 280px at ${x}px ${y}px, rgba(168, 138, 87, 0.14), transparent 60%)`;
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateZ(0)";
    if (spotlightRef.current) {
      spotlightRef.current.style.background = "transparent";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="group relative p-8 rounded-2xl border border-border bg-card/85 glass-panel overflow-hidden hover:border-teal/40 hover:shadow-teal-lg"
    >
      {/* Spotlight cursor layer */}
      <div
        ref={spotlightRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ background: "transparent" }}
      />

      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.04] via-transparent to-brass/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Top brass line — slides in */}
      <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
        <div className="absolute inset-0 brass-line translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
      </div>

      {/* Corner glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-brass/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-forest/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
      />

      {/* Dot grid on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-[0.04] transition-opacity duration-700"
        style={{
          backgroundImage: "radial-gradient(circle, #1C1B19 0.5px, transparent 0.5px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative" style={{ transform: "translateZ(40px)" }}>
        {/* Tag — mono editorial */}
        <div className="flex items-center justify-between mb-6">
          <span
            className="text-[10px] uppercase tracking-luxury text-brass"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
          >
            {value.tag}
          </span>
          <span className="h-px w-8 bg-gradient-to-r from-teal-light/50 to-amber/70 group-hover:w-12 transition-all duration-500" />
        </div>

        {/* Icon */}
        <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-forest/8 text-forest mb-6 transition-all duration-500 group-hover:bg-forest group-hover:text-ivory group-hover:scale-110 group-hover:shadow-[0_8px_20px_-6px_rgba(42,58,46,0.4)]">
          <value.icon className="h-6 w-6" strokeWidth={1.5} />
          <span className="absolute inset-0 rounded-xl border border-forest/20 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500" />
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-brass opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        </div>

        {/* Title — premium serif */}
        <h3
          className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-3 leading-tight transition-colors duration-300 group-hover:text-forest"
          style={{
            fontFamily: "var(--font-fraunces), var(--font-cormorant), var(--font-playfair), Georgia, serif",
            fontOpticalSizing: "auto",
            fontVariationSettings: '"opsz" 36',
          }}
        >
          {value.title}
        </h3>

        {/* Description */}
        <p className="text-sm md:text-base text-charcoal-soft leading-relaxed">
          {value.description}
        </p>

        {/* Learn more — animated underline */}
        <div className="mt-5 pt-4 border-t border-border/60">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest/70 group-hover:text-forest transition-colors duration-300">
            <span className="relative">
              Learn more
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-teal-light/50 to-amber/70 transition-all duration-500 group-hover:w-full" />
            </span>
            <svg
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </span>
        </div>
      </div>

      {/* Large watermark number */}
      <span
        className="absolute bottom-6 right-6 font-serif text-6xl font-semibold text-forest/[0.05] transition-all duration-500 group-hover:text-forest/15 group-hover:scale-110 origin-bottom-right pointer-events-none select-none"
        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
