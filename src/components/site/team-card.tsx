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
      className="group"
    >
      <Link href={`/team/${member.slug}`} className="block">
        {/* Portrait */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br from-forest/15 via-ivory-warm to-brass/10 mb-5">
          {/* Placeholder portrait — replace with approved photography */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-ivory/60 backdrop-blur-sm border border-border">
              <User className="h-10 w-10 text-stone" strokeWidth={1} />
            </div>
          </div>
          {/* Editorial overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Hover bio reveal */}
          <div className="absolute inset-x-0 bottom-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <p className="text-xs text-ivory/90 leading-relaxed line-clamp-3">
              {member.bio}
            </p>
          </div>

          {/* Brass corner accent */}
          <div className="absolute top-4 right-4 h-1 w-8 brass-line opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Info */}
        <div>
          <h3 className="font-serif text-xl font-semibold text-charcoal mb-1 group-hover:text-forest transition-colors">
            {member.name}
          </h3>
          <p className="text-sm text-brass font-medium mb-3">{member.role}</p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {member.practiceFocus.slice(0, 2).map((focus) => (
              <span
                key={focus}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-ivory-warm text-stone"
              >
                {focus}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest group-hover:text-forest-light transition-colors">
            View Profile
            <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
