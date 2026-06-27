import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  User,
  Mail,
  AlertCircle,
  Languages,
  GraduationCap,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaButton } from "@/components/site/cta-button";
import { CTASection } from "@/components/site/cta-section";
import { SubtleReveal } from "@/components/site/reveal";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { teamMembers, getTeamMember } from "@/data/team";
import { siteConfig } from "@/data/siteConfig";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return teamMembers.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) {
    return {
      title: "Team Member Not Found",
      description: "The requested team member could not be found.",
    };
  }

  const title = `${member.name} — ${member.role}`;
  const description = `${member.bio.slice(0, 155)}`;

  return {
    title,
    description,
    alternates: { canonical: `/team/${member.slug}` },
    openGraph: {
      title: `${member.name} | Manala & Co Incorporated`,
      description,
      url: `/team/${member.slug}`,
      type: "profile",
    },
  };
}

export default async function TeamMemberPage({ params }: PageProps) {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) {
    notFound();
  }

  const hasPendingFields = member.pendingFields.length > 0;
  const contactHref = `/contact?attorney=${member.slug}`;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Team", href: "/team" },
          { label: member.name, href: `/team/${member.slug}` },
        ]}
      />

      <PageHero
        breadcrumbs={[
          { label: "Team", href: "/team" },
          { label: member.name, href: `/team/${member.slug}` },
        ]}
        eyebrow={member.status}
        title={member.name}
        description={member.role}
        accent="brass"
        decorative="ring"
        meta={
          <>
            <span>{member.role}</span>
            <span className="text-brass/40">/</span>
            <span>{member.practiceFocus[0]}</span>
          </>
        }
      />

      <section className="py-20 md:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left: Portrait placeholder */}
            <div className="lg:col-span-5">
              <SubtleReveal>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br from-forest/20 via-ivory-warm to-brass/15 border border-border">
                  {/* Placeholder portrait — replace with approved photography */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full bg-ivory/60 backdrop-blur-sm border border-border">
                      <User className="h-14 w-14 text-stone" strokeWidth={1} />
                    </div>
                  </div>
                  {/* Editorial overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent" />
                  {/* Brass corner accent */}
                  <div className="absolute top-5 right-5 h-1 w-10 brass-line" />
                  {/* Status label */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ivory/85 backdrop-blur-sm border border-border">
                      <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                      <span className="text-xs font-medium text-charcoal">
                        {member.status}
                      </span>
                    </div>
                  </div>
                </div>
              </SubtleReveal>

              {/* Quick contact card */}
              {member.email && (
                <SubtleReveal delay={0.12}>
                  <div className="mt-6 p-6 rounded-2xl border border-border bg-card">
                    <p className="text-xs font-medium uppercase tracking-luxury text-brass mb-3">
                      Direct Contact
                    </p>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-3 text-sm text-charcoal hover:text-forest transition-colors group"
                    >
                      <Mail className="h-4 w-4 text-stone group-hover:text-forest transition-colors" />
                      <span className="break-all">{member.email}</span>
                    </a>
                    <p className="mt-4 text-xs text-stone leading-relaxed">
                      Please do not send confidential information or detailed
                      case facts by email until a conflict check and formal
                      mandate have been confirmed.
                    </p>
                  </div>
                </SubtleReveal>
              )}
            </div>

            {/* Right: Bio & details */}
            <div className="lg:col-span-7">
              <SubtleReveal>
                <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-4 block">
                  Biography
                </span>
              </SubtleReveal>
              <SubtleReveal delay={0.06}>
                <p className="text-base md:text-lg text-stone leading-relaxed text-pretty mb-10">
                  {member.bio}
                </p>
              </SubtleReveal>

              {/* Pending fields notice — displayed honestly where applicable */}
              {hasPendingFields && (
                <SubtleReveal delay={0.12}>
                  <div className="mb-10 flex items-start gap-4 p-5 md:p-6 rounded-xl border border-brass/30 bg-brass/[0.04]">
                    <AlertCircle className="h-5 w-5 text-brass flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-charcoal mb-2">
                        Credentials pending firm confirmation
                      </p>
                      <p className="text-sm text-stone leading-relaxed mb-3">
                        The following details for {member.name} are being
                        finalised with the firm and will be published here once
                        confirmed. No unverified credentials, admissions, or
                        qualifications are displayed on this profile.
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {member.pendingFields.map((field) => (
                          <li
                            key={field}
                            className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-ivory-warm text-stone"
                          >
                            {field}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SubtleReveal>
              )}

              {/* Practice focus */}
              <SubtleReveal delay={0.16}>
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-4">
                    <Briefcase className="h-4 w-4 text-brass" strokeWidth={1.5} />
                    <h2 className="font-serif text-xl font-semibold text-charcoal">
                      Practice Focus
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {member.practiceFocus.map((focus) => (
                      <span
                        key={focus}
                        className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-medium bg-forest/8 text-forest border border-forest/15"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>
              </SubtleReveal>

              {/* Qualifications */}
              <SubtleReveal delay={0.2}>
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="h-4 w-4 text-brass" strokeWidth={1.5} />
                    <h2 className="font-serif text-xl font-semibold text-charcoal">
                      Qualifications
                    </h2>
                  </div>
                  <ul className="space-y-2.5">
                    {member.qualifications.map((qual, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm md:text-base text-stone leading-relaxed"
                      >
                        <span className="mt-2 h-1 w-1 rounded-full bg-brass flex-shrink-0" />
                        <span>
                          {qual}
                          {qual.toLowerCase().includes("pending") && (
                            <span className="ml-2 text-xs text-brass font-medium">
                              · Pending firm confirmation
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SubtleReveal>

              {/* Languages */}
              <SubtleReveal delay={0.24}>
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-4">
                    <Languages className="h-4 w-4 text-brass" strokeWidth={1.5} />
                    <h2 className="font-serif text-xl font-semibold text-charcoal">
                      Languages
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {member.languages.map((lang) => (
                      <span
                        key={lang}
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${
                          lang.toLowerCase().includes("pending")
                            ? "bg-ivory-warm text-stone border-border"
                            : "bg-card text-charcoal border-border"
                        }`}
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </SubtleReveal>

              {/* Contact CTA */}
              <SubtleReveal delay={0.28}>
                <div className="mt-12 p-7 md:p-8 rounded-2xl bg-forest text-ivory">
                  <h3 className="font-serif text-xl md:text-2xl font-semibold mb-3 leading-tight">
                    Engage {member.name.split(" ")[0]} on a matter.
                  </h3>
                  <p className="text-sm md:text-base text-ivory/80 leading-relaxed mb-6">
                    Submit an enquiry through our contact form. We will conduct
                    a conflict check and arrange an initial consultation if the
                    matter is appropriate and there is no conflict.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <CtaButton
                      href={contactHref}
                      variant="brass"
                      size="md"
                      withArrow
                    >
                      Submit an Enquiry
                    </CtaButton>
                    <CtaButton
                      href={`tel:${siteConfig.phone.primary}`}
                      variant="outline"
                      size="md"
                      className="border-ivory/30 text-ivory hover:bg-ivory hover:text-charcoal hover:border-ivory"
                    >
                      Call the Office
                    </CtaButton>
                  </div>
                </div>
              </SubtleReveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
