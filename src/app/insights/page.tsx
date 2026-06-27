import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CTASection } from "@/components/site/cta-section";
import { SectionDivider } from "@/components/site/section-divider";
import { InsightsExplorer } from "@/components/site/insights-explorer";
import { InsightsStats } from "@/components/site/insights-stats";
import { ReadingListPanel } from "@/components/site/reading-list-panel";
import { AnimatedSectionHeading, SubtleReveal } from "@/components/site/reveal";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { getPublishedInsights } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical, plain-language legal perspectives from Manala & Co Incorporated — covering employment law, competition law, civil litigation, public law and forensic investigations in South Africa.",
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Insights | Manala & Co Incorporated",
    description:
      "Practical legal perspectives, clearly explained. Plain-language articles on the legal and regulatory issues affecting South African businesses.",
    url: "/insights",
  },
};

export default function InsightsPage() {
  const published = getPublishedInsights();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
        ]}
      />

      <PageHero
        eyebrow="Knowledge"
        title="Practical legal perspectives, clearly explained."
        description="Plain-language articles on the legal and regulatory issues affecting South African businesses. Written by Manala & Co Incorporated for clients and the wider public."
        breadcrumbs={[{ label: "Insights", href: "/insights" }]}
        accent="teal"
        decorative="monogram"
      />

      <InsightsStats insights={published} />

      <SubtleReveal>
        <ReadingListPanel />
      </SubtleReveal>

      <section className="py-20 md:py-28 bg-gradient-ivory">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="All Insights"
            title="Recent perspectives."
            description="Articles are added across our practice areas. Categories include Employment Law, Competition Law, Civil Litigation & ADR, and firm perspective pieces."
            gradient
            gradientVariant="teal-amber"
            className="mb-10 md:mb-12"
          />

          <InsightsExplorer
            insights={published}
            hint="Search by keyword or filter by category to find what's relevant to you."
          />

          {/* Disclaimer */}
          <SubtleReveal delay={0.2} className="mt-16 max-w-4xl mx-auto">
            <div className="flex items-start gap-4 p-6 md:p-7 rounded-xl border border-border bg-ivory-warm/50">
              <Info className="h-5 w-5 text-brass flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-charcoal mb-2">
                  General information, not legal advice
                </p>
                <p className="text-sm text-stone leading-relaxed">
                  Insights published on this website are intended as general
                  information only and do not constitute legal advice. They do
                  not create an attorney-client relationship, and should not be
                  relied upon as a substitute for professional advice on a
                  specific matter. Specific situations should be discussed with
                  a legal professional following a conflict check and formal
                  mandate.
                </p>
              </div>
            </div>
          </SubtleReveal>
        </div>
      </section>

      <SectionDivider className="my-4" />

      <CTASection />
    </>
  );
}
