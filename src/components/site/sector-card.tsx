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
    <motion.article
      id={`sector-${sector.slug}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative scroll-mt-28 flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-8 transition-all duration-500 hover:border-forest/30 hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.2)]"
    >
      {/* Hover gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {/* Top brass line on hover */}
      <div className="absolute left-0 right-0 top-0 h-px brass-line opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-forest/8 text-forest transition-all duration-500 group-hover:bg-forest group-hover:text-ivory">
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </div>

        <h3 className="mb-1.5 font-serif text-xl font-semibold leading-tight text-charcoal md:text-2xl">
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
          <div className="flex flex-wrap gap-2">
            {relevant.map((area) => (
              <Link
                key={area.slug}
                href={`/practice-areas/${area.slug}`}
                className="inline-flex items-center rounded-full border border-border bg-ivory/60 px-3 py-1 text-xs font-medium text-forest transition-colors hover:border-forest/40 hover:bg-forest hover:text-ivory"
              >
                {area.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
