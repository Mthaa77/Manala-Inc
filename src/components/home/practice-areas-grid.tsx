"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { practiceAreas } from "@/data/practiceAreas";
import { PracticeAreaCard } from "@/components/site/practice-area-card";
import { AnimatedSectionHeading, SubtleReveal } from "@/components/site/reveal";
import { CtaButton } from "@/components/site/cta-button";

export function PracticeAreasGrid() {
  return (
    <section className="py-16 md:py-24 bg-ivory-warm/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <AnimatedSectionHeading
            eyebrow="Practice Areas"
            title="Integrated expertise across five core disciplines."
            description="From workplace disputes to forensic investigations, our practice areas are designed to meet the legal and regulatory challenges faced by modern organisations."
          />
          <SubtleReveal delay={0.2} className="hidden md:block flex-shrink-0">
            <CtaButton href="/practice-areas" variant="outline" withArrow>
              All Practice Areas
            </CtaButton>
          </SubtleReveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area, i) => (
            <PracticeAreaCard
              key={area.slug}
              area={area}
              index={i}
              featured={i === 0}
            />
          ))}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative p-8 md:p-10 rounded-2xl bg-charcoal text-ivory overflow-hidden group"
          >
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-forest/30 blur-3xl group-hover:bg-forest/40 transition-colors duration-700" />
            <div className="relative h-full flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-luxury text-brass font-medium">
                  Multidisciplinary
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-semibold mt-4 mb-4 leading-tight text-ivory">
                  Need guidance across more than one area?
                </h3>
                <p className="text-sm text-ivory/70 leading-relaxed">
                  Our integrated approach means you can address related legal and
                  financial matters with a single coordinated team.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-brass hover:text-brass-light transition-colors"
                >
                  Discuss your matter
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
