"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, User } from "lucide-react";
import type { TeamMember } from "@/data/team";

interface TeamCardProps {
  member: TeamMember;
  index?: number;
}

export function TeamCard({ member, index = 0 }: TeamCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <Link href={`/team/${member.slug}`} className="block h-full">
        {/* Portrait */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br from-forest/15 via-ivory-warm to-brass/10 mb-5 transition-all duration-500 group-hover:shadow-[0_24px_60px_-24px_rgba(42,58,46,0.3)] group-hover:-translate-y-1">
          {/* Subtle pattern overlay */}
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.04] transition-opacity duration-700 group-hover:opacity-[0.07]"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="0" y1="33" x2="100" y2="33" stroke="#1C1B19" strokeWidth="0.2" />
            <line x1="0" y1="66" x2="100" y2="66" stroke="#1C1B19" strokeWidth="0.2" />
            <line x1="33" y1="0" x2="33" y2="100" stroke="#1C1B19" strokeWidth="0.2" />
            <line x1="66" y1="0" x2="66" y2="100" stroke="#1C1B19" strokeWidth="0.2" />
          </svg>

          {/* Placeholder portrait — replace with approved photography */}
          <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-ivory/60 backdrop-blur-sm border border-border transition-all duration-500 group-hover:border-brass/40 group-hover:shadow-[0_8px_24px_-8px_rgba(168,138,87,0.3)]">
              <User className="h-10 w-10 text-stone" strokeWidth={1} />
            </div>
          </div>
          {/* Editorial overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Hover bio reveal */}
          <div className="absolute inset-x-0 bottom-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <p className="text-xs text-ivory/90 leading-relaxed line-clamp-3">
              {member.bio}
            </p>
          </div>

          {/* Brass corner accent — animated */}
          <div className="absolute top-4 right-4 h-1 w-8 overflow-hidden">
            <div className="absolute inset-0 brass-line translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
          </div>
          {/* Vertical accent line — animated */}
          <div className="absolute top-4 right-4 h-8 w-px overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-brass to-transparent translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-700 ease-out delay-100" />
          </div>
        </div>

        {/* Info */}
        <div>
          <h3 className="font-serif text-xl font-semibold text-charcoal mb-1 transition-colors duration-300 group-hover:text-forest">
            {member.name}
          </h3>
          <p className="text-sm text-brass font-medium mb-3">{member.role}</p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {member.practiceFocus.slice(0, 2).map((focus) => (
              <span
                key={focus}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-ivory-warm text-stone transition-colors duration-300 group-hover:bg-forest/8 group-hover:text-forest"
              >
                {focus}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest transition-colors group-hover:text-forest-light">
            <span className="relative">
              View Profile
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-500 group-hover:w-full" />
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
