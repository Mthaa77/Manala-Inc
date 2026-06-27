"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  Landmark,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Scale,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { sectors, type SectorIcon } from "@/data/sectors";
import { AnimatedSectionHeading } from "@/components/site/reveal";

/* ------------------------------------------------------------------ */
/*  Premium font constants (Tailwind 4 safe)                          */
/* ------------------------------------------------------------------ */
const FONT_DISPLAY = 'var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = 'var(--font-jakarta), system-ui, -apple-system, sans-serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

const ICON_MAP: Record<SectorIcon, LucideIcon> = {
  Building2,
  Landmark,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Scale,
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */
export function SectorsWeServe() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="sectors-heading"
      className="relative overflow-hidden bg-gradient-ivory band-jewel-top"
    >
      {/* Vibrant jewel-tone mesh overlay — adds multi-color depth */}
      <div
        aria-hidden
        className="absolute inset-0 bg-mesh-jewel-light opacity-40 pointer-events-none"
      />
      {/* Vibrant multi-stop mesh gradient — atmospheric depth */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-mesh-vibrant opacity-90"
      />
      {/* Animated floating orbs — BOLD saturated */}
      {!reduce && (
        <>
          <div
            aria-hidden
            className="absolute top-[10%] left-[8%] w-[420px] h-[420px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(168,138,87,0.30) 0%, rgba(168,138,87,0.10) 45%, transparent 70%)",
              filter: "blur(40px)",
              animation: "orbFloat 24s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden
            className="absolute bottom-[15%] right-[10%] w-[380px] h-[380px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(92,114,100,0.28) 0%, rgba(61,81,66,0.08) 50%, transparent 75%)",
              filter: "blur(42px)",
              animation: "orbFloatSlow 28s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden
            className="absolute top-[50%] left-[40%] w-[300px] h-[300px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(176,117,86,0.24) 0%, transparent 65%)",
              filter: "blur(35px)",
              animation: "orbFloat 32s ease-in-out infinite reverse",
            }}
          />
          <div
            aria-hidden
            className="absolute bottom-[30%] left-[20%] w-[240px] h-[240px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(194,166,121,0.22) 0%, transparent 65%)",
              filter: "blur(30px)",
              animation: "orbFloatSlow 30s ease-in-out infinite",
            }}
          />
        </>
      )}
      {/* Geometric crosshatch pattern — editorial drafting texture */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none pattern-crosshatch opacity-50"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)",
        }}
      />
      {/* Concentric rings pattern — radial focal accent */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none pattern-rings opacity-40"
        style={{
          maskImage:
            "radial-gradient(ellipse 65% 55% at 50% 50%, black 0%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 55% at 50% 50%, black 0%, transparent 80%)",
        }}
      />
      {/* Top brass hairline with shimmer */}
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(168,138,87,0.6), rgba(176,117,86,0.4), rgba(168,138,87,0.6), transparent)",
        }}
      />
      {/* Bottom brass hairline */}
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-1/2"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(168,138,87,0.35), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-20 md:py-28">
        <AnimatedSectionHeading
          id="sectors-heading"
          eyebrow="Industries we serve"
          title="Sector insight across regulated and competitive markets."
          description="Six sectors where our multidisciplinary structure adds value — coordinating legal, governance and investigative work under a single point of contact."
          className="mb-14 md:mb-16"
          gradient
          gradientVariant="aurora"
        />

        {/* Sector cards grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector, i) => {
            const Icon = ICON_MAP[sector.icon] ?? Building2;
            return (
              <motion.div
                key={sector.slug}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: reduce ? 0 : i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SectorCard
                  slug={sector.slug}
                  name={sector.name}
                  tagline={sector.tagline}
                  description={sector.description}
                  icon={Icon}
                  reduce={reduce}
                  accent={(["teal", "amber", "burgundy"] as const)[i % 3]}
                />
              </motion.div>
            );
          })}
        </div>

        {/* CTA row */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.7,
            delay: reduce ? 0 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-12 md:mt-16 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/sectors"
            className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-ivory text-sm font-medium shadow-teal transition-all duration-300 hover:shadow-teal-lg overflow-hidden"
            style={{
              fontFamily: FONT_UI,
              background:
                "linear-gradient(135deg, #1A241D 0%, #2A3A2E 40%, #3D5142 70%, #5C7264 100%)",
            }}
          >
            <span
              aria-hidden
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  "linear-gradient(110deg, transparent 30%, rgba(232,217,184,0.18) 50%, transparent 70%)",
                backgroundSize: "200% 100%",
                animation: reduce ? undefined : "shineSweep 1.6s ease",
              }}
            />
            <span className="relative">Explore all sectors</span>
            <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <span
            className="text-[11px] uppercase tracking-[0.18em] text-stone"
            style={{ fontFamily: FONT_MONO }}
          >
            Or speak to us about your sector →
          </span>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Sector card with cursor spotlight                                  */
/* ------------------------------------------------------------------ */
type SectorAccent = 'teal' | 'amber' | 'burgundy';

const SECTOR_ACCENT: Record<SectorAccent, {
  hoverShadow: string;
  hoverBorder: string;
  iconBg: string;
  dotBg: string;
  hairline: string;
  taglineClass: string;
  footerClass: string;
  arrowColor: string;
}> = {
  teal: {
    hoverShadow: 'hover:shadow-teal-lg',
    hoverBorder: 'group-hover:border-teal/40',
    iconBg: 'linear-gradient(135deg, #073D3A 0%, #0F6B66 50%, #2A9D97 100%)',
    dotBg: 'linear-gradient(135deg, #2A9D97, #0F6B66, #073D3A)',
    hairline: 'linear-gradient(to right, rgba(42,157,151,0.6), rgba(15,107,102,0.7), rgba(7,61,58,0.5), rgba(42,157,151,0.6))',
    taglineClass: 'text-gradient-teal-amber',
    footerClass: 'text-gradient-teal-amber',
    arrowColor: '#0F6B66',
  },
  amber: {
    hoverShadow: 'hover:shadow-amber',
    hoverBorder: 'group-hover:border-amber/40',
    iconBg: 'linear-gradient(135deg, #8A553E 0%, #B07556 50%, #D89B3F 100%)',
    dotBg: 'linear-gradient(135deg, #E8D9B8, #D89B3F, #B07556)',
    hairline: 'linear-gradient(to right, rgba(216,155,63,0.6), rgba(176,117,86,0.7), rgba(138,85,62,0.5), rgba(216,155,63,0.6))',
    taglineClass: 'text-gradient-warm-rich',
    footerClass: 'text-gradient-warm-rich',
    arrowColor: '#B07556',
  },
  burgundy: {
    hoverShadow: 'hover:shadow-burgundy',
    hoverBorder: 'group-hover:border-burgundy/40',
    iconBg: 'linear-gradient(135deg, #4F1C1C 0%, #7A2E2E 50%, #B07556 100%)',
    dotBg: 'linear-gradient(135deg, #C98B7A, #7A2E2E, #4F1C1C)',
    hairline: 'linear-gradient(to right, rgba(122,46,46,0.6), rgba(176,117,86,0.7), rgba(79,28,28,0.5), rgba(122,46,46,0.6))',
    taglineClass: 'text-gradient-burgundy-brass',
    footerClass: 'text-gradient-burgundy-brass',
    arrowColor: '#7A2E2E',
  },
};

function SectorCard({
  slug,
  name,
  tagline,
  description,
  icon: Icon,
  reduce,
  accent = 'teal',
}: {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  reduce: boolean | null;
  accent?: SectorAccent;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const a = SECTOR_ACCENT[accent];

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x}%`);
    el.style.setProperty("--my", `${y}%`);
  }

  return (
    <Link
      href={`/sectors#sector-${slug}`}
      className="group block h-full"
      aria-label={`View ${name} sector detail`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={cn(
          "relative h-full rounded-2xl overflow-hidden border transition-all duration-500",
          "border-ivory-deep/60 p-7",
          a.hoverBorder,
          a.hoverShadow,
          "group-hover:-translate-y-1",
        )}
        style={{
          background:
            "linear-gradient(135deg, rgba(253,251,247,0.95) 0%, rgba(246,242,234,0.85) 50%, rgba(239,233,221,0.75) 100%)",
          transition: reduce
            ? "background-color 0.3s ease, border-color 0.3s ease"
            : undefined,
        }}
      >
        {/* Inner mesh gradient overlay — atmospheric depth */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none bg-mesh-brass-glow opacity-50"
        />
        {/* Cursor spotlight — vibrant */}
        {!reduce && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(circle 260px at var(--mx, 50%) var(--my, 50%), rgba(168,138,87,0.14), rgba(176,117,86,0.06) 40%, transparent 65%)",
            }}
          />
        )}
        {/* Diagonal pattern overlay */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none pattern-diagonal opacity-30"
        />
        {/* Top jewel gradient hairline — accent-colored, draws in on hover */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"
          style={{
            background: a.hairline,
          }}
        />
        {/* Corner accent — brass glow on hover */}
        <span
          aria-hidden
          className="absolute -top-16 -right-16 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(circle, rgba(168,138,87,0.25) 0%, transparent 60%)",
            filter: "blur(20px)",
          }}
        />

        {/* Icon — accent-colored jewel gradient with glow */}
        <div className="relative mb-5">
          <div
            className="inline-flex items-center justify-center h-12 w-12 rounded-xl transition-transform duration-500 group-hover:scale-110"
            style={{
              background: a.iconBg,
              boxShadow:
                accent === 'teal'
                  ? '0 10px 24px -8px rgba(15,107,102,0.50)'
                  : accent === 'amber'
                    ? '0 10px 24px -8px rgba(216,155,63,0.50)'
                    : '0 10px 24px -8px rgba(122,46,46,0.45)',
            }}
          >
            <Icon className="h-5.5 w-5.5 text-ivory" strokeWidth={1.5} />
          </div>
          {/* Accent dot — jewel-toned */}
          <span
            aria-hidden
            className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full"
            style={{
              background: a.dotBg,
              boxShadow:
                accent === 'teal'
                  ? '0 0 10px rgba(15,107,102,0.55)'
                  : accent === 'amber'
                    ? '0 0 10px rgba(216,155,63,0.55)'
                    : '0 0 10px rgba(122,46,46,0.50)',
            }}
          />
        </div>

        {/* Tagline — jewel gradient text */}
        <div
          className={cn(
            "relative text-[10px] uppercase tracking-[0.22em] mb-1.5",
            a.taglineClass,
          )}
          style={{ fontFamily: FONT_MONO }}
        >
          {tagline}
        </div>

        {/* Title — Fraunces editorial typography */}
        <h3
          className="relative text-[1.5rem] leading-tight text-charcoal mb-3"
          style={{
            fontFamily: 'var(--font-fraunces), var(--font-cormorant), Georgia, serif',
            fontWeight: 500,
            fontOpticalSizing: 'auto',
            fontVariationSettings: '"opsz" 36',
          }}
        >
          {name}
        </h3>

        {/* Description */}
        <p
          className="relative text-[13.5px] text-stone leading-relaxed mb-5 line-clamp-3"
          style={{ fontFamily: FONT_UI }}
        >
          {description}
        </p>

        {/* Footer link — jewel gradient text */}
        <div
          className={cn(
            "relative inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors",
            a.footerClass,
          )}
          style={{ fontFamily: FONT_MONO }}
        >
          View sector
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
            style={{ color: a.arrowColor }}
          />
        </div>
      </div>
    </Link>
  );
}
