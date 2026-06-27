import { Check, ArrowRight } from "lucide-react";
import type { PracticeArea } from "@/data/practiceAreas";
import { getRelatedInsights } from "@/data/insights";
import { CtaButton } from "./cta-button";
import { LegalNoticeBlock } from "./legal-notice-block";
import { InsightCard } from "./insight-card";
import { CTASection } from "./cta-section";
import { FAQAccordion } from "./faq-accordion";
import { PracticeAreaJsonLd } from "./json-ld";
import { FAQJsonLd } from "./faq-json-ld";
import {
  SubtleReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedSectionHeading,
} from "./reveal";
import { PracticeAreaSubNav } from "./practice-area-sub-nav";
import { PracticeAreaHero } from "./practice-area-hero";

/**
 * The in-page sections surfaced in the sticky sub-nav. Each entry's `id`
 * must match a `<section id={...}>` rendered below; the `label` is shown
 * verbatim in the sub-nav (kept short so the bar fits comfortably).
 */
const SUBNAV_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "common-matters", label: "Common Matters" },
  { id: "our-approach", label: "Our Approach" },
  { id: "faqs", label: "FAQs" },
  { id: "related-insights", label: "Related Insights" },
] as const;

/**
 * PracticeAreaTemplate
 * --------------------
 * A reusable server-component template that renders a full practice-area page.
 * Composed from the established Manala & Co design system (PageHero pattern,
 * AnimatedSectionHeading, SubtleReveal, FAQAccordion, CTASection, InsightCard,
 * LegalNoticeBlock) plus an abstract geometric visual in the hero.
 */

interface PracticeAreaTemplateProps {
  area: PracticeArea;
}

export function PracticeAreaTemplate({ area }: PracticeAreaTemplateProps) {
  const relatedInsights = getRelatedInsights(area.slug).slice(0, 3);
  const hasRelatedInsights = relatedInsights.length > 0;

  return (
    <>
      {/* ============================================================ */}
      {/* 1. PRACTICE HERO — premium subtle hero with per-area accent,   */}
      {/*    drifting orbs, floating ring, architectural line art and    */}
      {/*    Cormorant/Fraunces display typography. Lives in its own     */}
      {/*    client sub-component so framer-motion scroll parallax can   */}
      {/*    run without making this whole template a client component.  */}
      {/* ============================================================ */}
      <PracticeAreaHero area={area} />

      {/* ============================================================ */}
      {/* SUB-NAV — sticky in-page navigation with scroll spy. Mounts     */}
      {/* below the hero and tracks the major content sections below.     */}
      {/* ============================================================ */}
      <PracticeAreaSubNav sections={SUBNAV_SECTIONS} />

      {/* ============================================================ */}
      {/* 2. OVERVIEW + WHO IT'S FOR */}
      {/* ============================================================ */}
      <section
        id="overview"
        className="bg-ivory py-20 md:py-28 scroll-mt-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <AnimatedSectionHeading
                eyebrow="Overview"
                title="A grounded, commercial approach."
                className="mb-10"
              />

              <div className="space-y-6">
                {area.overview.map((paragraph, i) => (
                  <SubtleReveal key={i} delay={i * 0.08}>
                    <p className="text-base md:text-lg text-stone leading-relaxed text-pretty">
                      {paragraph}
                    </p>
                  </SubtleReveal>
                ))}
              </div>
            </div>

            {/* Who this service is for */}
            <div className="lg:col-span-5">
              <SubtleReveal delay={0.16}>
                <div className="relative rounded-2xl border border-border bg-card p-8 md:p-10">
                  <div className="absolute top-0 left-0 right-0 h-px brass-line opacity-60" />
                  <span className="text-xs font-medium uppercase tracking-luxury text-brass">
                    Who This Service Is For
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal mt-4 mb-6 leading-tight text-balance">
                    Built for the clients we serve best.
                  </h3>
                  <ul className="space-y-4">
                    {area.whoItsFor.map((item, i) => (
                      <StaggerItem key={i}>
                        <li className="flex items-start gap-3">
                          <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass mt-0.5">
                            <Check className="h-3 w-3" strokeWidth={2.5} />
                          </span>
                          <span className="text-sm md:text-base text-charcoal/80 leading-relaxed">
                            {item}
                          </span>
                        </li>
                      </StaggerItem>
                    ))}
                  </ul>
                </div>
              </SubtleReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. COMMON MATTERS */}
      {/* ============================================================ */}
      <section
        id="common-matters"
        className="bg-ivory-warm/50 py-20 md:py-28 scroll-mt-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Scope"
            title="Common matters we assist with."
            description="Representative engagements across this practice area. Each mandate is scoped and priced individually following a conflict check and consultation."
            className="mb-14"
          />

          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {area.commonMatters.map((matter, i) => (
              <StaggerItem key={i}>
                <article className="group relative h-full rounded-2xl border border-border bg-card p-7 md:p-8 transition-all duration-500 hover:border-forest/30 hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.18)] hover:-translate-y-1">
                  <div className="absolute top-0 left-0 right-0 h-px brass-line opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="flex items-start justify-between mb-5">
                    <span className="font-serif text-3xl font-semibold text-forest/20 group-hover:text-forest/40 transition-colors duration-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-brass/40 group-hover:bg-brass transition-colors duration-500" />
                  </div>
                  <h3 className="font-serif text-lg md:text-xl font-semibold text-charcoal mb-3 leading-snug text-balance">
                    {matter.title}
                  </h3>
                  <p className="text-sm text-stone leading-relaxed">
                    {matter.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. OUR APPROACH — vertical timeline */}
      {/* ============================================================ */}
      <section
        id="our-approach"
        className="bg-ivory py-20 md:py-28 scroll-mt-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Method"
            title="Our approach."
            description="A clear, staged process that prioritises early strategy, transparent communication and disciplined execution."
            className="mb-16 max-w-3xl"
          />

          <div className="relative">
            {/* Vertical connecting line */}
            <div
              className="absolute left-[27px] md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-forest/25 to-transparent md:-translate-x-1/2"
              aria-hidden="true"
            />

            <div className="space-y-10 md:space-y-16">
              {area.approach.map((step, i) => {
                const isRight = i % 2 === 1;
                return (
                  <SubtleReveal key={i} delay={i * 0.08}>
                    <div
                      className={`relative flex flex-col md:flex-row md:items-center gap-6 md:gap-10 ${
                        isRight ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      {/* Step circle */}
                      <div className="relative z-10 flex-shrink-0 md:w-1/2 md:flex md:justify-end md:items-center">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-full bg-forest text-ivory font-serif text-lg font-semibold shadow-md ${
                            isRight ? "md:order-2 md:ml-10" : "md:mr-10"
                          }`}
                        >
                          {step.step}
                        </div>
                      </div>

                      {/* Content card */}
                      <div className="md:w-1/2 pl-16 md:pl-0">
                        <div
                          className={`rounded-2xl border border-border bg-card p-7 md:p-8 transition-shadow duration-500 hover:shadow-[0_18px_40px_-18px_rgba(42,58,46,0.15)] ${
                            isRight ? "md:mr-10" : "md:ml-10"
                          }`}
                        >
                          <span className="text-xs font-medium uppercase tracking-luxury text-brass">
                            Step {step.step}
                          </span>
                          <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mt-2 mb-3 leading-snug text-balance">
                            {step.title}
                          </h3>
                          <p className="text-sm md:text-base text-stone leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </SubtleReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. FAQ + JSON-LD */}
      {/* ============================================================ */}
      <section
        id="faqs"
        className="bg-ivory-warm/50 py-20 md:py-28 scroll-mt-32"
      >
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Guidance"
            title="Frequently asked questions."
            description="Common questions about this practice area. These answers are general information and do not constitute legal advice."
            align="center"
            className="mb-14"
          />

          <SubtleReveal delay={0.12}>
            <FAQAccordion items={area.faqs} />
          </SubtleReveal>

          {/* Structured data */}
          <PracticeAreaJsonLd slug={area.slug} />
          <FAQJsonLd faqs={area.faqs} />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. RELATED INSIGHTS */}
      {/* ============================================================ */}
      <section
        id="related-insights"
        className="bg-ivory py-20 md:py-28 scroll-mt-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {hasRelatedInsights ? (
            <>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
                <AnimatedSectionHeading
                  eyebrow="Editorial"
                  title="Related insights."
                  description="Practical reading on issues that arise across this practice area."
                />
                <SubtleReveal delay={0.2} className="hidden md:block flex-shrink-0">
                  <CtaButton href="/insights" variant="outline" withArrow>
                    All Insights
                  </CtaButton>
                </SubtleReveal>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedInsights.map((insight, i) => (
                  <InsightCard key={insight.slug} insight={insight} index={i} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center max-w-2xl mx-auto">
              <AnimatedSectionHeading
                eyebrow="Editorial"
                title="Insights from across the firm."
                description="We publish practical reading on the legal and regulatory issues our clients face. Browse the full library for perspectives relevant to your matter."
                align="center"
                className="mb-10"
              />
              <SubtleReveal delay={0.2}>
                <CtaButton href="/insights" variant="primary" size="lg" withArrow>
                  Browse All Insights
                </CtaButton>
              </SubtleReveal>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. SECURE ENQUIRY CTA */}
      {/* ============================================================ */}
      <section className="bg-charcoal text-ivory py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="flex flex-col items-center text-center gap-6 mb-12">
            <SubtleReveal>
              <span className="text-xs font-medium uppercase tracking-luxury text-brass">
                Confidential Enquiry
              </span>
            </SubtleReveal>
            <SubtleReveal delay={0.08}>
              <h2 className="font-serif text-3xl md:text-5xl font-semibold leading-[1.1] text-ivory text-balance">
                Discuss your {area.shortTitle.toLowerCase()} matter with confidence.
              </h2>
            </SubtleReveal>
            <SubtleReveal delay={0.16}>
              <p className="text-base md:text-lg text-ivory/70 leading-relaxed max-w-2xl">
                The first conversation is the most important. We approach every enquiry
                with discretion, independence and a focus on practical outcomes.
              </p>
            </SubtleReveal>
          </div>

          <SubtleReveal delay={0.2}>
            <div className="mb-10">
              <LegalNoticeBlock />
            </div>
          </SubtleReveal>

          <SubtleReveal delay={0.24}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <CtaButton href="/contact" variant="brass" size="lg" withArrow>
                Book a Consultation
              </CtaButton>
              <CtaButton
                href="/fees-and-process"
                variant="outline"
                size="lg"
                className="border-ivory/30 text-ivory hover:bg-ivory hover:text-charcoal hover:border-ivory"
              >
                Our Fees &amp; Process
              </CtaButton>
            </div>
          </SubtleReveal>

          <SubtleReveal delay={0.32}>
            <div className="mt-12 inline-flex items-center gap-2 text-sm text-ivory/60">
              <span>Prefer to talk?</span>
              <a
                href="/contact"
                className="inline-flex items-center gap-1 text-brass hover:text-brass-light transition-colors font-medium"
              >
                Find the right contact
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SubtleReveal>
        </div>
      </section>

      {/* Standard closing CTA */}
      <CTASection
        heading="Five integrated practice areas. One coordinated team."
        description="If your matter spans more than one discipline — workplace, regulatory, commercial, public law or forensic — our multidisciplinary structure means you can address it with a single, coordinated team."
        variant="dark"
      />
    </>
  );
}

