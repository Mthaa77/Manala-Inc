"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();
  const Icon = iconMap[area.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/practice-areas/${area.slug}`}
        className={cn(
          "group relative block overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:border-forest/30 hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.2)]",
          featured ? "p-8 md:p-10" : "p-6 md:p-7"
        )}
      >
        {/* Hover gradient accent */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {/* Top brass line on hover */}
        <div className="absolute top-0 left-0 right-0 h-px brass-line opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative">
          <div className="flex items-start justify-between mb-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-forest/8 text-forest transition-all duration-500 group-hover:bg-forest group-hover:text-ivory">
              <Icon className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <ArrowUpRight className="h-5 w-5 text-stone group-hover:text-brass group-hover:rotate-12 transition-all duration-500" />
          </div>

          <h3 className={cn(
            "font-serif font-semibold text-charcoal mb-3 leading-tight",
            featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
          )}>
            {area.title}
          </h3>

          <p className={cn(
            "text-stone leading-relaxed mb-6",
            featured ? "text-base" : "text-sm"
          )}>
            {area.tagline}
          </p>

          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest group-hover:text-forest-light transition-colors">
            Explore Practice Area
            <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
