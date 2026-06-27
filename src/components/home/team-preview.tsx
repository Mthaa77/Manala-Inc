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
    <section className="relative py-16 md:py-24 bg-ivory overflow-hidden band-jewel-top">
      {/* Vibrant jewel mesh overlay — subtle atmospheric depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mesh-jewel-light opacity-40 pointer-events-none"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <AnimatedSectionHeading
            eyebrow="Our Team"
            title="A focused team built for serious matters."
            description="Experienced legal professionals committed to integrated, client-focused counsel."
            gradient
            gradientVariant="teal-amber"
          />
          <SubtleReveal delay={0.2} className="hidden md:block flex-shrink-0">
            <CtaButton
              href="/team"
              variant="outline"
              withArrow
              className="shadow-teal hover:shadow-teal-lg hover:border-teal/40"
            >
              Meet Our Team
            </CtaButton>
          </SubtleReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {preview.map((member, i) => (
            <div
              key={member.slug}
              className="rounded-2xl shadow-teal transition-shadow duration-500 hover:shadow-teal-lg"
            >
              <TeamCard member={member} index={i} />
            </div>
          ))}
        </div>

        <SubtleReveal delay={0.3} className="mt-12 md:hidden">
          <CtaButton
            href="/team"
            variant="outline"
            withArrow
            className="w-full shadow-teal hover:shadow-teal-lg hover:border-teal/40"
          >
            Meet Our Team
          </CtaButton>
        </SubtleReveal>
      </div>
    </section>
  );
}
