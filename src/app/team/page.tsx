import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CTASection } from "@/components/site/cta-section";
import { TeamCard } from "@/components/site/team-card";
import { SubtleReveal } from "@/components/site/reveal";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the legal professionals at Manala & Co Incorporated — a focused team providing integrated legal and financial counsel from Menlyn Maine, Pretoria.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Our Team | Manala & Co Incorporated",
    description:
      "A focused team of legal professionals providing integrated, client-focused counsel.",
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
        title="A focused team for serious matters."
        description="Legal professionals committed to integrated, client-focused counsel. Credentials, admissions and qualifications are being finalised with the firm and will be published here once confirmed."
        breadcrumbs={[{ label: "Team", href: "/team" }]}
      />

      {/* Team grid */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {teamMembers.map((member, i) => (
              <TeamCard key={member.slug} member={member} index={i} />
            ))}
          </div>

          {/* Professional notice */}
          <SubtleReveal delay={0.2} className="mt-16 max-w-4xl mx-auto">
            <div className="flex items-start gap-4 p-6 md:p-7 rounded-xl border border-brass/30 bg-brass/[0.04]">
              <AlertCircle className="h-5 w-5 text-brass flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-charcoal mb-2">
                  Professional notice — credentials pending firm confirmation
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

      <CTASection />
    </>
  );
}
