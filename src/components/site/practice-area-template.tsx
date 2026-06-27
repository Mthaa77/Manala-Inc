import Link from "next/link";
import { Check, ChevronRight, Home, ArrowRight } from "lucide-react";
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
      {/* 1. PRACTICE HERO — 2-column (content left, abstract visual right) */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-ivory pt-32 pb-20 md:pt-40 md:pb-28 grain-overlay">
        {/* Decorative background — mirrors PageHero language */}
        <div className="absolute inset-0 bg-radial-spotlight pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.04] blur-3xl bg-forest pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.05] blur-3xl bg-brass pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* LEFT — Content */}
            <div className="lg:col-span-7">
              {/* Breadcrumbs */}
              <SubtleReveal className="mb-8">
                <nav aria-label="Breadcrumb">
                  <ol className="flex flex-wrap items-center gap-2 text-sm text-stone">
                    <li>
                      <Link
                        href="/"
                        className="hover:text-forest transition-colors inline-flex items-center"
                      >
                        <Home className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-3.5 w-3.5 text-stone/50" />
                      <Link
                        href="/practice-areas"
                        className="hover:text-forest transition-colors"
                      >
                        Practice Areas
                      </Link>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-3.5 w-3.5 text-stone/50" />
                      <span className="text-charcoal/70">{area.title}</span>
                    </li>
                  </ol>
                </nav>
              </SubtleReveal>

              <div className="flex flex-col gap-6">
                <SubtleReveal>
                  <span className="text-xs font-medium uppercase tracking-luxury text-brass">
                    Practice Area
                  </span>
                </SubtleReveal>

                <SubtleReveal delay={0.08}>
                  <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] text-charcoal text-balance">
                    {area.title}
                  </h1>
                </SubtleReveal>

                <SubtleReveal delay={0.16}>
                  <p className="text-lg md:text-xl text-stone leading-relaxed text-pretty max-w-2xl">
                    {area.summary}
                  </p>
                </SubtleReveal>

                <SubtleReveal delay={0.24}>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
                    <CtaButton href="/contact" variant="primary" size="lg" withArrow>
                      Discuss This Matter
                    </CtaButton>
                    <CtaButton href="/practice-areas" variant="ghost" size="lg">
                      Other Practice Areas
                    </CtaButton>
                  </div>
                </SubtleReveal>
              </div>
            </div>

            {/* RIGHT — Abstract geometric visual */}
            <div className="lg:col-span-5 hidden lg:block">
              <SubtleReveal delay={0.2}>
                <PracticeAreaVisual icon={area.icon} />
              </SubtleReveal>
            </div>
          </div>
        </div>
      </section>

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

/* ------------------------------------------------------------------ */
/* Abstract geometric visual for the practice hero                    */
/* ------------------------------------------------------------------ */

function PracticeAreaVisual({
  icon,
}: {
  icon: PracticeArea["icon"];
}) {
  return (
    <div className="relative aspect-square w-full max-w-md ml-auto">
      {/* Soft backdrop panel */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-ivory-warm to-ivory border border-border overflow-hidden">
        <div className="absolute inset-0 bg-radial-spotlight opacity-60" />
      </div>

      {/* Architectural grid lines */}
      <svg
        className="absolute inset-0 h-full w-full text-forest/15"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Vertical grid */}
        <line x1="100" y1="0" x2="100" y2="400" stroke="currentColor" strokeWidth="0.5" />
        <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" strokeWidth="0.5" />
        <line x1="300" y1="0" x2="300" y2="400" stroke="currentColor" strokeWidth="0.5" />
        {/* Horizontal grid */}
        <line x1="0" y1="100" x2="400" y2="100" stroke="currentColor" strokeWidth="0.5" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="0.5" />
        <line x1="0" y1="300" x2="400" y2="300" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      {/* Abstract geometric composition (NOT literal legal objects) */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Large forest rectangle — the monolith */}
        <rect
          x="70"
          y="100"
          width="120"
          height="220"
          rx="6"
          fill="#2A3A2E"
          opacity="0.92"
        />
        {/* Inner brass line detail */}
        <line
          x1="92"
          y1="140"
          x2="168"
          y2="140"
          stroke="#A88A57"
          strokeWidth="1.5"
          opacity="0.85"
        />
        <line
          x1="92"
          y1="160"
          x2="140"
          y2="160"
          stroke="#A88A57"
          strokeWidth="1.5"
          opacity="0.55"
        />
        <line
          x1="92"
          y1="180"
          x2="155"
          y2="180"
          stroke="#A88A57"
          strokeWidth="1.5"
          opacity="0.4"
        />

        {/* Overlapping ivory slab — offset */}
        <rect
          x="180"
          y="60"
          width="140"
          height="140"
          rx="6"
          fill="#F6F2EA"
          stroke="#DCD4C4"
          strokeWidth="1"
        />
        {/* Inner circle inside the ivory slab */}
        <circle cx="250" cy="130" r="36" fill="none" stroke="#A88A57" strokeWidth="1.5" />
        <circle cx="250" cy="130" r="14" fill="#A88A57" opacity="0.85" />

        {/* Brass ring — top right */}
        <circle
          cx="312"
          cy="80"
          r="28"
          fill="none"
          stroke="#A88A57"
          strokeWidth="2.5"
        />
        <circle
          cx="312"
          cy="80"
          r="20"
          fill="none"
          stroke="#C2A679"
          strokeWidth="1"
          opacity="0.6"
        />

        {/* Stone sphere — bottom right */}
        <circle cx="310" cy="310" r="34" fill="#8C8579" opacity="0.85" />
        <circle cx="298" cy="298" r="8" fill="#F6F2EA" opacity="0.4" />

        {/* Connecting diagonal brass line */}
        <line
          x1="160"
          y1="260"
          x2="290"
          y2="280"
          stroke="#A88A57"
          strokeWidth="1"
          opacity="0.6"
          strokeDasharray="3 4"
        />

        {/* Thin horizontal ivory rule */}
        <line
          x1="50"
          y1="350"
          x2="120"
          y2="350"
          stroke="#F6F2EA"
          strokeWidth="2"
          opacity="0.7"
        />

        {/* Small forest accent block */}
        <rect
          x="50"
          y="80"
          width="10"
          height="40"
          rx="2"
          fill="#3D5142"
          opacity="0.7"
        />
      </svg>

      {/* Floating icon badge */}
      <div className="absolute bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-forest text-ivory shadow-lg">
        <PracticeIcon name={icon} />
      </div>

      {/* Caption */}
      <div className="absolute -bottom-3 left-6 right-6 hidden">
        <div className="glass-panel rounded-full px-4 py-2 text-center">
          <span className="text-[10px] font-medium uppercase tracking-luxury text-stone">
            {icon === "scale"
              ? "Balance & Counsel"
              : icon === "gavel"
              ? "Advocacy & Resolution"
              : icon === "landmark"
              ? "State & Constitution"
              : icon === "fileSearch"
              ? "Evidence & Independence"
              : "Structure & Compliance"}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Icon helper — abstracted Lucide icon to match the practice area    */
/* ------------------------------------------------------------------ */

function PracticeIcon({ name }: { name: PracticeArea["icon"] }) {
  // Render a single Lucide icon; sized to fit the floating badge.
  const common = {
    className: "h-6 w-6",
    strokeWidth: 1.5,
  } as const;

  switch (name) {
    case "scale":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 3v18" />
          <path d="M7 21h10" />
          <path d="M5 7h14" />
          <path d="M5 7 2 14h6L5 7Z" />
          <path d="M19 7l-3 7h6l-3-7Z" />
        </svg>
      );
    case "gavel":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="m14 13-7.5 7.5a2.12 2.12 0 0 1-3-3L11 10" />
          <path d="m16 16 6-6" />
          <path d="m8 8 6-6" />
          <path d="m9 7 8 8" />
          <path d="m21 11-8-8" />
        </svg>
      );
    case "landmark":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="3" x2="21" y1="22" y2="22" />
          <line x1="6" x2="6" y1="18" y2="11" />
          <line x1="10" x2="10" y1="18" y2="11" />
          <line x1="14" x2="14" y1="18" y2="11" />
          <line x1="18" x2="18" y1="18" y2="11" />
          <polygon points="12 2 20 7 4 7" />
        </svg>
      );
    case "fileSearch":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="m12 18-1.5-1.5" />
          <circle cx="11" cy="11" r="3" />
        </svg>
      );
    case "shieldCheck":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "building":
      return (
        <svg
          {...common}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="16" height="20" x="4" y="2" rx="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
        </svg>
      );
  }
}
