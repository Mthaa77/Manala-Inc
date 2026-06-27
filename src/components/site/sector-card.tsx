"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  Landmark,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Scale,
  Check,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import type { Sector, SectorIcon } from "@/data/sectors";
import { practiceAreas } from "@/data/practiceAreas";

const iconMap: Record<SectorIcon, LucideIcon> = {
  Building2,
  Landmark,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Scale,
};

interface SectorCardProps {
  sector: Sector;
  index?: number;
}

export function SectorCard({ sector, index = 0 }: SectorCardProps) {
  const Icon = iconMap[sector.icon];
  const relevant = sector.relevantPractices
    .map((slug) => practiceAreas.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group h-full"
    >
      <Link
        href={`/sectors/${sector.slug}`}
        className="group/sector relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-8 transition-all duration-500 hover:border-forest/40 hover:shadow-[0_24px_60px_-24px_rgba(42,58,46,0.25)] hover:-translate-y-1 scroll-mt-28"
        aria-label={`View ${sector.name} sector profile`}
      >
        {/* Hover gradient accent */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.04] via-transparent to-brass/[0.03] opacity-0 group-hover/sector:opacity-100 transition-opacity duration-700" />

        {/* Top brass line on hover — slides in from left */}
        <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
          <div className="absolute inset-0 brass-line translate-x-[-100%] group-hover/sector:translate-x-0 transition-transform duration-700 ease-out" />
        </div>

        {/* Animated corner accent — top right triangle */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-12 -right-12 h-24 w-24 rounded-full bg-brass/8 blur-2xl opacity-0 group-hover/sector:opacity-100 transition-opacity duration-700"
        />

        {/* Bottom-right corner brass accent — slides in on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 opacity-0 group-hover/sector:opacity-100 transition-opacity duration-700"
        >
          <div className="flex flex-col items-end gap-1 p-4">
            <div className="w-8 h-px bg-brass/40" />
            <div className="w-4 h-px bg-brass/30" />
            <div className="w-2 h-px bg-brass/20" />
          </div>
        </div>

        <div className="relative flex h-full flex-col">
          <div className="mb-5 flex items-start justify-between">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-forest/8 text-forest transition-all duration-500 group-hover/sector:bg-forest group-hover/sector:text-ivory group-hover/sector:scale-110">
              <Icon className="h-6 w-6" strokeWidth={1.5} />
              {/* Small brass dot — top-right of icon */}
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-brass opacity-0 group-hover/sector:opacity-100 transition-opacity duration-500"
              />
            </div>
            <ArrowUpRight
              className="h-5 w-5 text-stone transition-all duration-500 group-hover/sector:text-brass group-hover/sector:rotate-12 group-hover/sector:scale-110"
              strokeWidth={1.75}
            />
          </div>

          <h3
            id={`sector-${sector.slug}`}
            className="mb-1.5 font-serif text-xl font-semibold leading-tight text-charcoal md:text-2xl transition-colors duration-300 group-hover/sector:text-forest"
          >
            {sector.name}
          </h3>
          <p className="mb-4 text-xs font-medium uppercase tracking-luxury text-brass">
            {sector.tagline}
          </p>

          <p className="mb-6 text-sm leading-relaxed text-stone">
            {sector.description}
          </p>

          {/* Typical challenges */}
          <div className="mb-6">
            <p className="mb-3 text-xs font-medium uppercase tracking-luxury text-stone/70">
              Typical Challenges
            </p>
            <ul className="space-y-2">
              {sector.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-2 text-sm text-charcoal/80"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-forest"
                    strokeWidth={2}
                  />
                  <span className="leading-snug">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Relevant practice area chips */}
          <div className="mt-auto">
            <p className="mb-3 text-xs font-medium uppercase tracking-luxury text-stone/70">
              Relevant Practice Areas
            </p>
            <div className="flex flex-wrap gap-2 mb-5">
              {relevant.map((area) => (
                <span
                  key={area.slug}
                  className="inline-flex items-center rounded-full border border-border bg-ivory/60 px-3 py-1 text-xs font-medium text-forest transition-colors group-hover/sector:border-forest/40"
                  /* Chips are not links here — the whole card is the link.
                     Clicking a chip would navigate to the sector page (which
                     then lists the relevant practice areas with links). */
                >
                  {area.shortTitle}
                </span>
              ))}
            </div>

            {/* "Explore Sector" affordance — brass underline sweep */}
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest group-hover/sector:text-forest-light transition-colors">
              <span className="relative">
                Explore Sector
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-500 group-hover/sector:w-full"
                />
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/sector:translate-x-1 group-hover/sector:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
