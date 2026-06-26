"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Scale, Gavel, Landmark, FileSearch, ShieldCheck, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PracticeArea } from "@/data/practiceAreas";

const iconMap = {
  scale: Scale,
  gavel: Gavel,
  landmark: Landmark,
  fileSearch: FileSearch,
  shieldCheck: ShieldCheck,
  building: Building2,
};

interface PracticeAreaCardProps {
  area: PracticeArea;
  index?: number;
  featured?: boolean;
}

export function PracticeAreaCard({ area, index = 0, featured = false }: PracticeAreaCardProps) {
  const Icon = iconMap[area.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group/card h-full"
    >
      <Link
        href={`/practice-areas/${area.slug}`}
        className={cn(
          "group relative block h-full overflow-hidden rounded-2xl border border-border bg-card/80 glass-panel transition-all duration-500 hover:border-forest/40 hover:shadow-[0_24px_60px_-24px_rgba(42,58,46,0.28)] hover:-translate-y-1",
          featured ? "p-8 md:p-10" : "p-6 md:p-7"
        )}
      >
        {/* Hover gradient accent */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.04] via-transparent to-brass/[0.03] opacity-0 group-hover/card:opacity-100 transition-opacity duration-700" />

        {/* Top brass line on hover — slides in from left */}
        <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
          <div className="absolute inset-0 brass-line translate-x-[-100%] group-hover/card:translate-x-0 transition-transform duration-700 ease-out" />
        </div>

        {/* Animated corner accent — top right triangle */}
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

        <div className="relative flex h-full flex-col">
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

          <div className="flex items-baseline gap-3 mb-3">
            <span
              aria-hidden="true"
              className="font-serif text-xs font-medium tabular-nums text-brass/70"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3
              className={cn(
                "font-serif font-semibold text-charcoal leading-tight transition-colors duration-300 group-hover/card:text-forest",
                featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
              )}
            >
              {area.title}
            </h3>
          </div>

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
              <span className="tabular-nums">{area.commonMatters.length} common matters</span>
              <span aria-hidden="true" className="text-stone/30">·</span>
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
