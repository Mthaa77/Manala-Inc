"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { teamMembers } from "@/data/team";
import { TeamCard } from "@/components/site/team-card";
import { AnimatedSectionHeading, SubtleReveal } from "@/components/site/reveal";
import { CtaButton } from "@/components/site/cta-button";

export function TeamPreview() {
  const preview = teamMembers.slice(0, 3);

  return (
    <section className="py-20 md:py-28 bg-ivory">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <AnimatedSectionHeading
            eyebrow="Our Team"
            title="A focused team built for serious matters."
            description="Experienced legal professionals committed to integrated, client-focused counsel."
          />
          <SubtleReveal delay={0.2} className="hidden md:block flex-shrink-0">
            <CtaButton href="/team" variant="outline" withArrow>
              Meet Our Team
            </CtaButton>
          </SubtleReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {preview.map((member, i) => (
            <TeamCard key={member.slug} member={member} index={i} />
          ))}
        </div>

        <SubtleReveal delay={0.3} className="mt-12 md:hidden">
          <CtaButton href="/team" variant="outline" withArrow className="w-full">
            Meet Our Team
          </CtaButton>
        </SubtleReveal>
      </div>
    </section>
  );
}
