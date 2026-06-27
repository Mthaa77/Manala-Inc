import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Building2,
  Landmark,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Scale,
  Check,
  ArrowUpRight,
  ArrowRight,
  Scale as ScaleIcon,
  type LucideIcon,
} from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import { CtaButton } from "@/components/site/cta-button";
import { CTASection } from "@/components/site/cta-section";
import { SectionDivider } from "@/components/site/section-divider";
import {
  AnimatedSectionHeading,
  SubtleReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/site/reveal";
import { BreadcrumbJsonLd, SectorServiceJsonLd } from "@/components/site/json-ld";
import { sectors, getSector, type SectorIcon } from "@/data/sectors";
import { practiceAreas } from "@/data/practiceAreas";

const iconMap: Record<SectorIcon, LucideIcon> = {
  Building2,
  Landmark,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Scale,
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);

  if (!sector) {
    return {
      title: "Sector Not Found",
      description: "The requested sector profile could not be found.",
    };
  }

  return {
    title: `${sector.name} | Sector Profile`,
    description: sector.seoDescription,
    alternates: { canonical: `/sectors/${sector.slug}` },
    openGraph: {
      title: `${sector.name} | Manala & Co Incorporated`,
      description: sector.seoDescription,
      url: `/sectors/${sector.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${sector.name} | Manala & Co Incorporated`,
      description: sector.seoDescription,
    },
  };
}

export default async function SectorDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const sector = getSector(slug);

  if (!sector) {
    notFound();
  }

  const Icon = iconMap[sector.icon];
  const relevant = sector.relevantPractices
    .map((s) => practiceAreas.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  // Other sectors (for the "Continue exploring" rail at the bottom).
  const otherSectors = sectors.filter((s) => s.slug !== sector.slug).slice(0, 3);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Sectors", href: "/sectors" },
          { label: sector.name, href: `/sectors/${sector.slug}` },
        ]}
      />
      <SectorServiceJsonLd slug={sector.slug} />

      <PageHero
        eyebrow="Sector Profile"
        title={`${sector.name}.`}
        description={sector.description}
        breadcrumbs={[
          { label: "Sectors", href: "/sectors" },
          { label: sector.name },
        ]}
        accent="teal"
        decorative="lines"
        meta={
          <>
            <span>{sector.name}</span>
            <span className="text-brass/40">/</span>
            <span>{sector.tagline}</span>
          </>
        }
      >
        <div className="flex flex-col items-start gap-3 pt-2 sm:flex-row sm:items-center">
          <CtaButton href="/contact" variant="primary" size="lg" withArrow>
            Discuss Your Matter
          </CtaButton>
          <CtaButton href="#how-we-help" variant="ghost" size="lg">
            How We Help
          </CtaButton>
        </div>
      </PageHero>

      {/* Long description + sector facts panel */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            {/* Narrative column */}
            <div className="lg:col-span-7 article-body">
              <SubtleReveal>
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-luxury text-brass mb-6">
                  <span
                    aria-hidden="true"
                    className="inline-block w-8 h-px bg-brass/60"
                  />
                  The Context
                </span>
              </SubtleReveal>

              {sector.longDescription?.split("\n\n").map((para, i) => (
                <SubtleReveal key={i} delay={i * 0.06}>
                  <p
                    className={
                      i === 0
                        ? "article-lead text-lg md:text-xl text-charcoal leading-relaxed font-medium text-pretty mb-6"
                        : "text-base md:text-lg text-stone leading-relaxed text-pretty mb-6"
                    }
                  >
                    {para}
                  </p>
                </SubtleReveal>
              )) ?? (
                <SubtleReveal>
                  <p className="text-base md:text-lg text-stone leading-relaxed text-pretty">
                    {sector.description}
                  </p>
                </SubtleReveal>
              )}
            </div>

            {/* Sector facts panel */}
            <aside className="lg:col-span-5 mt-12 lg:mt-0">
              <SubtleReveal delay={0.16}>
                <div className="glass-panel rounded-2xl p-6 md:p-8 forest-glow sticky top-24">
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border/60">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-forest/8 text-forest">
                      <Icon className="h-7 w-7" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-luxury text-stone mb-1">
                        Sector
                      </p>
                      <h2 className="font-serif text-xl font-semibold text-charcoal leading-tight">
                        {sector.name}
                      </h2>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="text-sm text-brass font-medium uppercase tracking-luxury mb-6">
                    {sector.tagline}
                  </p>

                  {/* Quick facts */}
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-luxury text-stone/70 mb-2">
                        Typical Challenges
                      </p>
                      <ul className="space-y-1.5">
                        {sector.challenges.map((c) => (
                          <li
                            key={c}
                            className="flex items-start gap-2 text-sm text-charcoal/80"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-forest"
                              strokeWidth={2}
                            />
                            <span className="leading-snug">{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-border/60">
                      <p className="text-xs font-medium uppercase tracking-luxury text-stone/70 mb-2">
                        Relevant Practice Areas
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {relevant.map((area) => (
                          <Link
                            key={area.slug}
                            href={`/practice-areas/${area.slug}`}
                            className="inline-flex items-center rounded-full border border-border bg-ivory/60 px-3 py-1 text-xs font-medium text-forest transition-colors hover:border-forest/40 hover:bg-forest hover:text-ivory"
                          >
                            {area.shortTitle}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SubtleReveal>
            </aside>
          </div>
        </div>
      </section>

      <SectionDivider className="py-2" />

      {/* How we help */}
      {sector.howWeHelp && sector.howWeHelp.length > 0 && (
        <section
          id="how-we-help"
          className="bg-ivory-warm/50 py-20 md:py-28 scroll-mt-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <AnimatedSectionHeading
              eyebrow="Our Approach"
              title="How we help."
              description="Our multidisciplinary structure maps to the realities of this sector — bringing legal and financial perspective to the regulatory, commercial and dispute risks clients face."
              align="center"
              className="mb-14 md:mb-16"
            />

            <StaggerGroup className="grid gap-6 md:grid-cols-3 md:gap-8">
              {sector.howWeHelp.map((point, i) => (
                <StaggerItem key={i} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-forest/30 hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.2)]">
                    <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute left-0 right-0 top-0 h-px brass-line opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative">
                      <div className="mb-5 flex items-baseline gap-3">
                        <span className="font-serif text-3xl font-semibold text-brass/60 tabular-nums">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-brass/20"
                        />
                      </div>
                      <p className="text-sm leading-relaxed text-charcoal/85 md:text-base">
                        {point}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      {/* Regulatory framework */}
      {sector.regulatoryFramework && sector.regulatoryFramework.length > 0 && (
        <section className="bg-ivory py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4 mb-10 lg:mb-0">
                <AnimatedSectionHeading
                  eyebrow="Public Framework"
                  title="Regulatory framework."
                  description="The statutes and regulators that shape this sector. Public-source references — no proprietary methodology."
                  className="lg:sticky lg:top-24"
                />
              </div>
              <div className="lg:col-span-8">
                <StaggerGroup className="space-y-4">
                  {sector.regulatoryFramework.map((ref, i) => (
                    <StaggerItem key={i}>
                      <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 md:p-7 transition-all duration-500 hover:border-forest/30 hover:shadow-[0_12px_32px_-16px_rgba(42,58,46,0.18)]">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brass/40 via-brass/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-6">
                          <div className="flex-1">
                            <div className="flex items-baseline gap-2 mb-1">
                              <ScaleIcon
                                className="h-3.5 w-3.5 text-brass flex-shrink-0"
                                strokeWidth={1.5}
                              />
                              <h3 className="font-serif text-base md:text-lg font-semibold text-charcoal">
                                {ref.statute}
                              </h3>
                            </div>
                            <p className="text-sm text-stone leading-relaxed">
                              {ref.note}
                            </p>
                          </div>
                          {ref.regulator && (
                            <div className="md:text-right flex-shrink-0">
                              <p className="text-[10px] uppercase tracking-luxury text-stone/60 mb-0.5">
                                Regulator
                              </p>
                              <p className="text-sm font-medium text-forest">
                                {ref.regulator}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Typical matters + key considerations — two-column */}
      {(sector.typicalMatters?.length ?? 0) > 0 ||
      (sector.keyConsiderations?.length ?? 0) > 0 ? (
        <section className="bg-ivory-warm/50 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-12 md:gap-16 lg:grid-cols-2">
              {/* Typical matters */}
              {sector.typicalMatters && sector.typicalMatters.length > 0 && (
                <div>
                  <SubtleReveal>
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-luxury text-brass mb-4">
                      <span
                        aria-hidden="true"
                        className="inline-block w-8 h-px bg-brass/60"
                      />
                      Matter Archetypes
                    </span>
                  </SubtleReveal>
                  <SubtleReveal delay={0.06}>
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal mb-6 leading-tight">
                      Typical matters.
                    </h2>
                  </SubtleReveal>
                  <SubtleReveal delay={0.1}>
                    <p className="text-sm text-stone mb-8 leading-relaxed">
                      Anonymised matter archetypes — not case results. Each
                      engagement is assessed on its own facts, governed by a
                      written mandate and subject to conflict clearance.
                    </p>
                  </SubtleReveal>
                  <StaggerGroup className="space-y-3">
                    {sector.typicalMatters.map((matter, i) => (
                      <StaggerItem key={i}>
                        <div className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-forest/25 hover:translate-x-1">
                          <span className="font-serif text-lg font-semibold text-brass/50 tabular-nums flex-shrink-0 mt-0.5">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <p className="text-sm text-charcoal/85 leading-relaxed">
                            {matter}
                          </p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
              )}

              {/* Key considerations */}
              {sector.keyConsiderations && sector.keyConsiderations.length > 0 && (
                <div>
                  <SubtleReveal>
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-luxury text-brass mb-4">
                      <span
                        aria-hidden="true"
                        className="inline-block w-8 h-px bg-brass/60"
                      />
                      What We Weigh
                    </span>
                  </SubtleReveal>
                  <SubtleReveal delay={0.06}>
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal mb-6 leading-tight">
                      Key considerations.
                    </h2>
                  </SubtleReveal>
                  <SubtleReveal delay={0.1}>
                    <p className="text-sm text-stone mb-8 leading-relaxed">
                      The questions we work through when scoping a mandate in
                      this sector — shared so clients can see how we approach
                      the work, not as a substitute for case-specific advice.
                    </p>
                  </SubtleReveal>
                  <StaggerGroup className="space-y-3">
                    {sector.keyConsiderations.map((consideration, i) => (
                      <StaggerItem key={i}>
                        <div className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-brass/30 hover:translate-x-1">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-forest/8 text-forest flex-shrink-0 mt-0.5 transition-colors group-hover:bg-forest group-hover:text-ivory">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </div>
                          <p className="text-sm text-charcoal/85 leading-relaxed">
                            {consideration}
                          </p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : null}

      {/* Relevant practice areas deep dive */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Coordinated Disciplines"
            title="Practice areas we bring to this sector."
            description="The disciplines most commonly engaged for this sector. Each can be instructed independently or coordinated under a single mandate."
            align="center"
            className="mb-14 md:mb-16"
          />

          <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relevant.map((area, i) => (
              <StaggerItem key={area.slug} className="h-full">
                <Link
                  href={`/practice-areas/${area.slug}`}
                  className="group relative block h-full overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-500 hover:border-forest/40 hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.2)] hover:-translate-y-1"
                >
                  <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
                    <div className="absolute inset-0 brass-line translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
                  </div>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="font-serif text-xs font-medium tabular-nums text-brass/70 block mb-3"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-2 leading-tight transition-colors duration-300 group-hover:text-forest">
                      {area.title}
                    </h3>
                    <p className="text-sm text-stone leading-relaxed mb-5">
                      {area.tagline}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest group-hover:text-forest-light transition-colors">
                      <span className="relative">
                        Explore Practice Area
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-500 group-hover:w-full"
                        />
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Continue exploring other sectors */}
      <section className="bg-ivory-warm/50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <SubtleReveal>
                <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-3 block">
                  Continue Exploring
                </span>
              </SubtleReveal>
              <SubtleReveal delay={0.06}>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-charcoal text-balance">
                  Other sectors we serve.
                </h2>
              </SubtleReveal>
            </div>
            <SubtleReveal delay={0.12}>
              <Link
                href="/sectors"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-light transition-colors"
              >
                View All Sectors
                <ArrowRight className="h-4 w-4" />
              </Link>
            </SubtleReveal>
          </div>

          <StaggerGroup className="grid gap-4 md:grid-cols-3">
            {otherSectors.map((other) => {
              const OtherIcon = iconMap[other.icon];
              return (
                <StaggerItem key={other.slug} className="h-full">
                  <Link
                    href={`/sectors/${other.slug}`}
                    className="group flex h-full items-start gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-forest/30 hover:shadow-[0_12px_32px_-16px_rgba(42,58,46,0.18)] hover:-translate-y-0.5"
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-forest/8 text-forest transition-colors group-hover:bg-forest group-hover:text-ivory">
                      <OtherIcon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-base font-semibold text-charcoal mb-1 leading-tight transition-colors group-hover:text-forest">
                        {other.name}
                      </h3>
                      <p className="text-xs text-stone leading-snug line-clamp-2">
                        {other.tagline}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-stone flex-shrink-0 transition-all duration-300 group-hover:text-brass group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <CTASection
        heading={`Tell us about your work in ${sector.name.toLowerCase()}.`}
        description="Matters that span sectors and disciplines are where our multidisciplinary structure adds the most value. Reach out for a confidential conversation and we will direct your enquiry to the right person — or assemble a cross-practice team where that is what is needed."
        variant="dark"
      />
    </>
  );
}
