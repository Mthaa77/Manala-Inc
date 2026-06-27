import type { Metadata } from "next";
import { AlertCircle, Sparkles } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CTASection } from "@/components/site/cta-section";
import { SectionDivider } from "@/components/site/section-divider";
import { TeamExplorer } from "@/components/site/team-explorer";
import { SubtleReveal } from "@/components/site/reveal";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team — Legal Professionals | Manala & Co Incorporated",
  description:
    "Meet the dedicated legal professionals at Manala & Co Incorporated. A focused team providing integrated counsel across corporate, commercial, and litigation matters from Menlyn Maine, Pretoria.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Our Team — Legal Professionals | Manala & Co Incorporated",
    description:
      "A focused team of legal professionals providing integrated, client-focused counsel across diverse practice areas.",
    url: "/team",
  },
};

export default function TeamPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Team", href: "/team" },
        ]}
      />

      <PageHero
        eyebrow="Our People"
        title="A focused team dedicated to your success."
        description="Legal professionals committed to integrated, client-focused counsel across corporate, commercial, and litigation matters. Our team combines diverse expertise with a shared commitment to excellence and strategic counsel."
        breadcrumbs={[{ label: "Team", href: "/team" }]}
        accent="brass"
        decorative="ring"
      />

      {/* Team Section — Premium Styling */}
      <section className="py-20 md:py-28 bg-gradient-ivory relative overflow-hidden">
        {/* Atmospheric background accents */}
        <div
          aria-hidden
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-brass/8 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 -right-40 w-80 h-80 rounded-full bg-forest/6 blur-3xl pointer-events-none"
        />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          {/* Team intro — premium typography */}
          <SubtleReveal delay={0} className="mb-16 md:mb-20 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brass/20 bg-brass/5 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-brass" />
              <span
                className="text-xs uppercase tracking-[0.2em] text-brass font-medium"
                style={{ fontFamily: 'var(--font-plex-mono), ui-monospace, monospace' }}
              >
                Professional Roster
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-charcoal mb-4 leading-tight"
              style={{
                fontFamily:
                  'var(--font-fraunces), var(--font-cormorant), Georgia, serif',
              }}
            >
              Meet Our Professionals
            </h2>
            <p className="text-base md:text-lg text-stone leading-relaxed">
              A dedicated team of legal professionals committed to providing
              integrated, client-focused counsel and strategic counsel across
              diverse practice areas.
            </p>
          </SubtleReveal>

          {/* Team grid with enhanced spacing */}
          <SubtleReveal delay={0.1} className="mb-20">
            <TeamExplorer members={teamMembers} />
          </SubtleReveal>

          {/* Professional notice — premium styling */}
          <SubtleReveal delay={0.2} className="max-w-4xl mx-auto">
            <div className="flex items-start gap-4 p-8 md:p-10 rounded-2xl border border-brass/25 bg-gradient-to-br from-brass/8 to-forest/5 shadow-lg backdrop-blur-sm">
              <AlertCircle className="h-5 w-5 text-brass flex-shrink-0 mt-1" />
              <div>
                <p
                  className="text-sm font-semibold text-charcoal mb-3"
                  style={{
                    fontFamily:
                      'var(--font-fraunces), var(--font-cormorant), Georgia, serif',
                  }}
                >
                  Professional Notice
                </p>
                <p className="text-sm text-stone leading-relaxed">
                  Attorney credentials, admissions, qualifications and
                  professional memberships are being finalised and will be
                  published following firm confirmation. No unverified
                  credentials are displayed on this website. Where information
                  has not yet been confirmed, this is stated plainly on the
                  relevant profile. No attorney-client relationship arises from
                  viewing these profiles or submitting an enquiry.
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
