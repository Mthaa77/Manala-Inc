"use client";

import { AnimatedSectionHeading, SubtleReveal } from "@/components/site/reveal";
import { InsightCard } from "@/components/site/insight-card";
import { CtaButton } from "@/components/site/cta-button";
import { getPublishedInsights } from "@/data/insights";

export function InsightsSection() {
  const featured = getPublishedInsights().slice(0, 3);

  return (
    <section className="relative py-16 md:py-24 bg-ivory-warm/50 overflow-hidden band-jewel-top">
      {/* Vibrant jewel mesh overlay — subtle warm atmospheric depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mesh-jewel-light opacity-40 pointer-events-none"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <AnimatedSectionHeading
            eyebrow="Insights"
            title="Practical legal knowledge, clearly explained."
            description="Plain-language perspectives on the legal and regulatory issues affecting South African businesses."
            gradient
            gradientVariant="sunset"
          />
          <SubtleReveal delay={0.2} className="hidden md:block flex-shrink-0">
            <CtaButton
              href="/insights"
              variant="outline"
              withArrow
              className="shadow-amber hover:shadow-teal-lg hover:border-amber/40"
            >
              All Insights
            </CtaButton>
          </SubtleReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {featured.map((insight, i) => (
            <div
              key={insight.slug}
              className="rounded-2xl shadow-amber transition-shadow duration-500 hover:shadow-teal-lg"
            >
              <InsightCard insight={insight} index={i} />
            </div>
          ))}
        </div>

        <SubtleReveal delay={0.3} className="mt-12 md:hidden">
          <CtaButton
            href="/insights"
            variant="outline"
            withArrow
            className="w-full shadow-amber hover:shadow-teal-lg hover:border-amber/40"
          >
            All Insights
          </CtaButton>
        </SubtleReveal>
      </div>
    </section>
  );
}
