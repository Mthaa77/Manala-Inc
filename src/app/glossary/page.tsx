import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { GlossaryExplorer } from "@/components/site/glossary-explorer";
import { SectionDivider } from "@/components/site/section-divider";
import { SubtleReveal } from "@/components/site/reveal";
import { CTASection } from "@/components/site/cta-section";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { GLOSSARY_ENTRIES } from "@/data/glossary";

export const metadata: Metadata = {
  title: "Legal Glossary | South African Legal Acronyms Explained",
  description:
    "A plain-language glossary of South African legal acronyms — CCMA, POPIA, PAIA, LPC, LRA, B-BBEE, NCA, CIPC, SARS, PFMA, MFMA and more. Definitions accurate to the enabling statute for each.",
  keywords: [
    "South African legal glossary",
    "CCMA meaning",
    "POPIA definition",
    "PAIA manual",
    "LPC regulator",
    "LRA Labour Relations Act",
    "B-BBEE definition",
    "NCA National Credit Act",
    "CIPC Companies Commission",
    "SARS tax authority",
    "PFMA public finance",
    "MFMA municipal finance",
    "Pretoria law firm glossary",
  ],
  alternates: { canonical: "/glossary" },
  openGraph: {
    title: "Legal Glossary | Manala & Co Incorporated",
    description:
      "A plain-language glossary of South African legal acronyms — definitions accurate to the enabling statute for each. CCMA, POPIA, PAIA, LPC, LRA, B-BBEE, NCA, CIPC, SARS, PFMA, MFMA.",
    url: "/glossary",
    type: "website",
  },
};

export default function GlossaryPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Legal Glossary", href: "/glossary" },
        ]}
      />

      <PageHero
        eyebrow="Reference"
        title="A plain-language guide to South African legal acronyms."
        description="The statutory and regulatory acronyms that appear across our practice areas and insights — defined accurately to their enabling statute, in plain language. Search by acronym, full form, or definition; filter by category."
        breadcrumbs={[{ label: "Legal Glossary" }]}
        accent="brass"
        decorative="lines"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-stone">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-brass" />
            {GLOSSARY_ENTRIES.length} defined terms
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-1 w-1 rounded-full bg-brass/70"
            />
            6 categories
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-1 w-1 rounded-full bg-brass/70"
            />
            Updated for 2025
          </span>
        </div>
      </PageHero>

      {/* Explorer */}
      <section className="bg-gradient-ivory-radial py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SubtleReveal className="mb-10 md:mb-14">
            <p className="text-sm text-stone leading-relaxed max-w-3xl">
              Acronyms are kept short and uppercase. Each entry references the
              enabling statute or establishing instrument — no fabricated
              credentials, no proprietary methodology. Click any term to see
              the full definition and any alternative spellings.
            </p>
          </SubtleReveal>

          <GlossaryExplorer />
        </div>
      </section>

      <SectionDivider className="py-2" />

      {/* Why a glossary? — short editorial framing */}
      <section className="bg-ivory-warm/50 py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <SubtleReveal>
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-luxury text-brass mb-4">
              <span
                aria-hidden="true"
                className="inline-block w-8 h-px bg-brass/60"
              />
              Why We Published This
              <span
                aria-hidden="true"
                className="inline-block w-8 h-px bg-brass/60"
              />
            </span>
          </SubtleReveal>
          <SubtleReveal delay={0.06}>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal mb-6 leading-tight text-balance">
              Legal acronyms shouldn't be a barrier to understanding your own matter.
            </h2>
          </SubtleReveal>
          <SubtleReveal delay={0.12}>
            <p className="text-base md:text-lg text-stone leading-relaxed text-pretty">
              We use these terms every day. Clients shouldn't need to. This
              glossary is part of how we work — making the legal layer
              legible to the people it actually affects. Wherever an acronym
              appears in our insights and practice-area pages, you'll find it
              defined here.
            </p>
          </SubtleReveal>
        </div>
      </section>

      <CTASection
        heading="Have a question that isn't in the glossary?"
        description="If a term or statute isn't covered here and you'd like it explained in the context of your own matter, reach out. We're happy to clarify — no obligation, no commitment, just a conversation."
        variant="dark"
      />
    </>
  );
}
