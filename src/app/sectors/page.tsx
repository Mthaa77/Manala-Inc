import type { Metadata } from "next";
import { Ear, Network, Layers, Info } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaButton } from "@/components/site/cta-button";
import { CTASection } from "@/components/site/cta-section";
import { SectionDivider } from "@/components/site/section-divider";
import { SectorCard } from "@/components/site/sector-card";
import {
  AnimatedSectionHeading,
  SubtleReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/site/reveal";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { sectors } from "@/data/sectors";

export const metadata: Metadata = {
  title: "Sectors We Serve | Manala & Co Incorporated",
  description:
    "Sector-aware legal counsel for Pretoria clients across corporate, public sector, regulated industries, SMEs, executives and individuals — delivered by one coordinated multidisciplinary team.",
  keywords: [
    "Pretoria law firm sectors",
    "corporate legal counsel Pretoria",
    "public sector legal advisors",
    "regulated industries law firm",
    "SME legal support South Africa",
    "executive employment lawyers",
  ],
  alternates: { canonical: "/sectors" },
  openGraph: {
    title: "Sectors We Serve | Manala & Co Incorporated",
    description:
      "Sector-aware legal counsel for corporate, public sector, regulated industries, SMEs, executives and individuals — delivered by one coordinated multidisciplinary team in Pretoria.",
    url: "/sectors",
    type: "website",
  },
};

const approachSteps = [
  {
    icon: Ear,
    title: "Listen First",
    description:
      "We begin with the commercial reality of the sector you operate in — the regulatory pressure, the stakeholders, the timeline — before proposing any course of action.",
  },
  {
    icon: Network,
    title: "Map to Disciplines",
    description:
      "We map the matter to the disciplines it actually engages: employment, competition, litigation, public law, forensics — or a coordinated combination of these.",
  },
  {
    icon: Layers,
    title: "Coordinate Delivery",
    description:
      "Where a matter spans disciplines, we coordinate delivery across the team so advice is consistent, sequenced and free of the friction of separate advisers.",
  },
];

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Serve"
        title="Sector-aware counsel for clients navigating complexity."
        description="Our multidisciplinary structure maps to the realities of the sectors we serve — bringing legal and financial perspective to the regulatory, commercial and dispute risks clients face across corporate, public, regulated and individual contexts."
        breadcrumbs={[{ label: "Sectors" }]}
        accent="teal"
        decorative="lines"
      >
        <div className="flex flex-col items-start gap-3 pt-2 sm:flex-row sm:items-center">
          <CtaButton href="/contact" variant="primary" size="lg" withArrow>
            Discuss Your Matter
          </CtaButton>
          <CtaButton href="#approach" variant="ghost" size="lg">
            Our Approach
          </CtaButton>
        </div>
      </PageHero>

      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Sectors", href: "/sectors" },
        ]}
      />

      {/* Sectors grid */}
      <section className="bg-ivory-warm/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Industries"
            title="Sectors we serve."
            description="The sectors below reflect the contexts in which our disciplines most regularly combine. Each card sets out the typical challenges clients in that sector bring to us and the practice areas most commonly engaged."
            gradient
            gradientVariant="teal-amber"
            className="mb-14 max-w-3xl"
          />

          <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector, i) => (
              <StaggerItem key={sector.slug} className="h-full">
                <SectorCard sector={sector} index={i} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Approach section */}
      <section id="approach" className="bg-ivory py-20 md:py-28 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Our Approach"
            title="Sector context shapes strategy."
            description="Sector awareness is not a marketing layer — it is the first filter through which we assess any matter. The same legal question can carry very different risk in a regulated industry, a state-owned entity or a founder-stage SME."
            align="center"
            className="mb-14 md:mb-16"
          />

          <StaggerGroup className="grid gap-6 md:grid-cols-3 md:gap-8">
            {approachSteps.map((step) => (
              <StaggerItem key={step.title} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-teal/30 hover:bg-teal/[0.03] hover:shadow-[0_20px_50px_-20px_rgba(15,107,102,0.20)]">
                  {/* Hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  {/* Top brass line */}
                  <div className="absolute left-0 right-0 top-0 h-px brass-line opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-forest/8 text-forest transition-all duration-500 group-hover:scale-105 group-hover:bg-forest group-hover:text-ivory">
                      <step.icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <h3 className="mb-3 font-serif text-xl font-semibold leading-tight text-charcoal md:text-2xl">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-stone md:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <SubtleReveal delay={0.2} className="mt-10">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <CtaButton href="/practice-areas" variant="outline" withArrow>
                Explore Practice Areas
              </CtaButton>
              <CtaButton href="/about" variant="ghost">
                About the Firm
              </CtaButton>
            </div>
          </SubtleReveal>
        </div>
      </section>

      {/* Discreet disclaimer */}
      <section className="bg-ivory-warm/50 pb-4 pt-4">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SubtleReveal>
            <div className="flex items-start gap-3 rounded-xl border border-border bg-ivory/60 px-5 py-4">
              <Info
                className="mt-0.5 h-4 w-4 flex-shrink-0 text-stone"
                strokeWidth={1.5}
              />
              <p className="text-xs leading-relaxed text-stone">
                Sector experience reflects the contexts in which our practice
                areas most regularly combine. It does not constitute a guarantee
                of any particular outcome, nor a representation that the firm
                holds any sector-specific certification or ranking. Each
                engagement is assessed on its own facts, governed by a written
                mandate and subject to conflict clearance.
              </p>
            </div>
          </SubtleReveal>
        </div>
      </section>

      <SectionDivider className="my-4" />

      <CTASection
        heading="Tell us about the sector you operate in."
        description="Matters that span sectors and disciplines are where our multidisciplinary structure adds the most value. Reach out for a confidential conversation and we will direct your enquiry to the right person — or assemble a cross-practice team where that is what is needed."
        variant="dark"
      />
    </>
  );
}
