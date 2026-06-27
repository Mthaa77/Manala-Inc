import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { PracticeAreaCard } from "@/components/site/practice-area-card";
import { PracticeAreaComparison } from "@/components/site/practice-area-comparison";
import { PracticeTriageWizard } from "@/components/site/practice-triage-wizard";
import { CTASection } from "@/components/site/cta-section";
import { CtaButton } from "@/components/site/cta-button";
import { SectionDivider } from "@/components/site/section-divider";
import {
  AnimatedSectionHeading,
  SubtleReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/site/reveal";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { practiceAreas } from "@/data/practiceAreas";
import { Layers, Compass, Lock, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Practice Areas | Manala & Co Incorporated",
  description:
    "Five integrated practice areas — employment, competition, civil litigation, public law and forensic investigations — delivered by one coordinated, multidisciplinary team in Pretoria.",
  keywords: [
    "law firm Pretoria",
    "multidisciplinary law firm",
    "employment law",
    "competition law",
    "civil litigation",
    "administrative law",
    "forensic investigations",
  ],
  openGraph: {
    title: "Practice Areas | Manala & Co Incorporated",
    description:
      "Five integrated practice areas delivered by one coordinated, multidisciplinary team in Pretoria.",
    type: "website",
  },
};

const valueProps = [
  {
    icon: Layers,
    title: "Integrated",
    description:
      "Legal and financial perspective in one team — matters that span disciplines are handled without the friction of separate advisers.",
  },
  {
    icon: Compass,
    title: "Strategic",
    description:
      "We assess commercial value and risk early, so effort is focused where it will produce the best outcome — not merely the most activity.",
  },
  {
    icon: Lock,
    title: "Confidential",
    description:
      "Every engagement begins with a conflict check and a clear mandate. Discretion is the baseline, not an option.",
  },
];

export default function PracticeAreasPage() {
  const [featured, ...rest] = practiceAreas;

  return (
    <>
      <PageHero
        eyebrow="Our Expertise"
        title="Five integrated practice areas. One coordinated team."
        description="From workplace disputes and regulatory exposure to commercial litigation and forensic investigations, our practice areas are designed to meet the legal and financial challenges faced by modern organisations — together."
        breadcrumbs={[{ label: "Practice Areas" }]}
        accent="copper"
        decorative="ring"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
          <CtaButton href="/contact" variant="primary" size="lg" withArrow>
            Discuss Your Matter
          </CtaButton>
          <CtaButton href="#triage" variant="ghost" size="lg">
            <Sparkles className="mr-2 h-4 w-4" aria-hidden="true" />
            Not Sure? Try Our Triage Tool
          </CtaButton>
        </div>
      </PageHero>

      {/* Breadcrumb JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Practice Areas", href: "/practice-areas" },
        ]}
      />

      {/* Practice area grid — featured first card spans wider */}
      <section className="bg-ivory-warm/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="The Disciplines"
            title="Explore each practice area."
            description="Each area below is structured around the matters we most commonly handle, the approach we take, and the questions clients ask. Click through for detail."
            gradient
            gradientVariant="sunset"
            className="mb-14 max-w-3xl"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Featured first card — spans 2 columns on large screens */}
            <div className="lg:col-span-2">
              <PracticeAreaCard area={featured} index={0} featured />
            </div>

            {/* Remaining four cards fill the grid */}
            {rest.map((area, i) => (
              <PracticeAreaCard key={area.slug} area={area} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive triage wizard — self-help tool that recommends
          the best-fit practice area based on the user's situation */}
      <PracticeTriageWizard />

      {/* Interactive comparison tool */}
      <PracticeAreaComparison />

      {/* Multidisciplinary approach — value props */}
      <section
        id="multidisciplinary"
        className="bg-ivory py-20 md:py-28 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <AnimatedSectionHeading
                eyebrow="Why Integration Matters"
                title="Legal problems rarely arrive in isolation."
                description="A workplace dispute may carry accounting implications. A procurement challenge may turn on financial thresholds. A forensic investigation may require both legal analysis and structured financial review. Our multidisciplinary structure is built for these realities."
                className="lg:sticky lg:top-32"
              />
            </div>

            <div className="lg:col-span-7">
              <StaggerGroup className="space-y-6">
                {valueProps.map((prop, i) => (
                  <StaggerItem key={prop.title}>
                    <div className="group relative rounded-2xl border border-border bg-card p-8 md:p-10 transition-all duration-500 hover:border-copper/30 hover:bg-copper/[0.03] hover:shadow-[0_20px_50px_-20px_rgba(176,117,86,0.18)]">
                      <div className="absolute top-0 left-0 right-0 h-px brass-line opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="flex items-start gap-6">
                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-forest/8 text-forest transition-all duration-500 group-hover:bg-forest group-hover:text-ivory">
                          <prop.icon className="h-6 w-6" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-baseline gap-3 mb-3">
                            <span className="font-serif text-2xl font-semibold text-forest/15">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal leading-tight">
                              {prop.title}
                            </h3>
                          </div>
                          <p className="text-sm md:text-base text-stone leading-relaxed">
                            {prop.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <SubtleReveal delay={0.2} className="mt-8">
                <div className="flex flex-wrap items-center gap-4">
                  <CtaButton href="/about" variant="outline" withArrow>
                    About the Firm
                  </CtaButton>
                  <CtaButton href="/team" variant="ghost">
                    Meet the Team
                  </CtaButton>
                </div>
              </SubtleReveal>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider className="my-4" />

      <CTASection
        heading="Not sure which practice area your matter falls under?"
        description="Many enquiries touch more than one discipline. Reach out for a confidential conversation and we will direct your matter to the right person — or assemble a cross-practice team where that is what is needed."
        variant="dark"
      />
    </>
  );
}
