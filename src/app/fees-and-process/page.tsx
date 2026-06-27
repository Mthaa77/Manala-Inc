import type { Metadata } from "next";
import {
  FileText,
  Tag,
  Clock,
  Receipt,
  AlertTriangle,
  PhoneCall,
  Scale,
  Search,
  Compass,
  MessageSquare,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaButton } from "@/components/site/cta-button";
import { CTASection } from "@/components/site/cta-section";
import {
  AnimatedSectionHeading,
  SubtleReveal,
} from "@/components/site/reveal";
import { FaqSearch } from "@/components/site/faq-search";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { FAQJsonLd } from "@/components/site/faq-json-ld";
import { feesFaqs, generalFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Fees & Process",
  description:
    "Clear fees. Structured process. No surprises. Understand how Manala & Co Incorporated structures fees, what to expect during the consultation process, and how matters are handled from enquiry to delivery.",
  alternates: { canonical: "/fees-and-process" },
  openGraph: {
    title: "Fees & Process | Manala & Co Incorporated",
    description:
      "Clear fees. Structured process. No surprises. Our fee approaches, contingency note, four-step process, and FAQs.",
    url: "/fees-and-process",
  },
};

const feeApproaches = [
  {
    icon: Tag,
    title: "Scope-Based",
    description:
      "The fee is agreed based on a defined scope of work — what the matter requires, and what it does not. Scope-based billing suits matters where the work can be clearly bounded up front, and provides clarity on what is included in the fee.",
  },
  {
    icon: FileText,
    title: "Fixed-Fee",
    description:
      "A single agreed fee for the completion of a defined task or matter. Fixed-fee billing is appropriate where the work is predictable in scope and complexity, and offers clients certainty on cost from the outset.",
  },
  {
    icon: Clock,
    title: "Hourly / Matter-Based",
    description:
      "Fees are calculated on the basis of time spent, recorded against the matter. Hourly billing is generally used for complex or unpredictable matters where scope cannot be defined in advance. Time records are itemised in billing statements.",
  },
  {
    icon: Receipt,
    title: "Disbursements",
    description:
      "Out-of-pocket expenses incurred on your behalf — such as sheriff fees, court filing fees, counsel\u2019s fees, and search fees. Disbursements are billed separately from professional fees and are explained in the written mandate.",
  },
];

const processSteps = [
  {
    step: "01",
    icon: PhoneCall,
    title: "Initial Enquiry",
    description:
      "You submit an enquiry through our contact form or call our office. We acknowledge receipt and begin a preliminary conflict check.",
  },
  {
    step: "02",
    icon: Search,
    title: "Conflict Review",
    description:
      "We complete a conflict check and assess the nature of your matter. If there is no conflict and we can assist, we arrange an initial consultation.",
  },
  {
    step: "03",
    icon: Compass,
    title: "Strategy & Scope",
    description:
      "We discuss your objectives, agree a scope of work, confirm the fee arrangement in writing, and establish a clear communication plan.",
  },
  {
    step: "04",
    icon: MessageSquare,
    title: "Communication & Delivery",
    description:
      "We pursue your matter strategically, communicate progress plainly, and deliver advice and representation aligned to your commercial reality.",
  },
];

export default function FeesAndProcessPage() {
  // All FAQs surfaced on this page — combining general practice FAQs with
  // the fees-specific set so the topic filter (engagement, confidentiality,
  // fees, etc.) is meaningful. The FAQJsonLd schema below mirrors this
  // same combined list so structured data and visible content stay in sync.
  const allFaqs = [...generalFaqs, ...feesFaqs];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Fees & Process", href: "/fees-and-process" },
        ]}
      />
      <FAQJsonLd faqs={allFaqs} />

      <PageHero
        eyebrow="Transparency"
        title="Clear fees. Structured process. No surprises."
        description="We believe clients should understand how their matter will be billed and how it will be handled from the outset. This page sets out our consultation process, fee approaches, contingency policy, and what to expect when you engage us."
        breadcrumbs={[{ label: "Fees & Process", href: "/fees-and-process" }]}
        accent="forest"
        decorative="lines"
      />

      {/* Initial Consultation */}
      <section className="py-20 md:py-28 bg-gradient-ivory">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SubtleReveal>
                <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-5 block">
                  Initial Consultation
                </span>
              </SubtleReveal>
              <SubtleReveal delay={0.08}>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-charcoal text-balance">
                  The first conversation, structured.
                </h2>
              </SubtleReveal>
              <SubtleReveal delay={0.16}>
                <p className="mt-6 text-base md:text-lg text-stone leading-relaxed text-pretty">
                  The consultation is where we assess whether we can assist,
                  identify the nature of your matter, and discuss how it would
                  be handled. It is also where fee arrangements are first
                  discussed.
                </p>
              </SubtleReveal>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {[
                {
                  title: "Enquiry & conflict check first",
                  body: "Every engagement begins with an enquiry and a conflict check. No substantive legal advice is provided until the conflict check is complete and there is no bar to acting. This protects both you and the firm.",
                },
                {
                  title: "Consultation fee is disclosed up front",
                  body: "Our initial consultation process and any associated fees depend on the nature and complexity of the matter. We are transparent about fee arrangements from the outset and will confirm any consultation fee before the meeting is arranged.",
                },
                {
                  title: "No confidential information until a mandate is in place",
                  body: "Until a conflict check and formal mandate are completed, information you submit is not treated as privileged. We will arrange a secure channel for sensitive information once a mandate is confirmed.",
                },
                {
                  title: "Outcome of the consultation",
                  body: "If the matter is appropriate and we can assist, we propose a scope of work and a fee arrangement, confirmed in a written mandate. If we cannot assist, we will say so plainly and, where possible, suggest a more appropriate route.",
                },
              ].map((item, i) => (
                <SubtleReveal key={item.title} delay={0.14 + i * 0.08}>
                  <div className="flex gap-5 p-6 md:p-7 rounded-2xl border border-border bg-card">
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest/8 border border-forest/20">
                        <span className="font-serif text-sm font-semibold text-forest">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif text-lg md:text-xl font-semibold text-charcoal mb-2 leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-stone leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </SubtleReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fee Approaches */}
      <section className="py-20 md:py-28 bg-ivory-warm/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Fee Approaches"
            title="Four ways fees are structured — chosen to fit the matter."
            description="Different matters call for different fee structures. The appropriate approach depends on the scope, complexity, urgency and predictability of the work. All fee arrangements are confirmed in a written mandate."
            align="center"
            className="mb-14 md:mb-16"
          />
          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {feeApproaches.map((approach, i) => (
              <SubtleReveal key={approach.title} delay={i * 0.1}>
                <div className="group h-full p-7 md:p-8 rounded-2xl border border-border bg-card hover:border-forest/40 hover:bg-forest/[0.03] hover:shadow-sm transition-all duration-500">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest/8 border border-forest/15 text-forest group-hover:bg-forest group-hover:text-ivory transition-colors duration-500">
                      <approach.icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <span className="font-serif text-sm font-semibold text-stone/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-3 leading-tight">
                    {approach.title}
                  </h3>
                  <p className="text-sm md:text-base text-stone leading-relaxed">
                    {approach.description}
                  </p>
                </div>
              </SubtleReveal>
            ))}
          </div>

          {/* Contingency Fee Note — prominent styled box */}
          <SubtleReveal delay={0.2} className="mt-10">
            <div className="relative overflow-hidden rounded-2xl border border-brass/40 bg-gradient-to-br from-brass/[0.08] via-brass/[0.04] to-transparent p-7 md:p-10">
              <div className="absolute top-0 right-0 h-1 w-20 brass-line" />
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brass/15 border border-brass/30 text-brass">
                  <Scale className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-luxury text-brass mb-2">
                    Contingency Fee Note
                  </p>
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-3 leading-tight">
                    Contingency arrangements are limited and conditional.
                  </h3>
                  <p className="text-sm md:text-base text-stone leading-relaxed mb-4">
                    Contingency fee arrangements may be available only in
                    matters where permitted by South African law (principally
                    under the Contingency Fees Act 66 of 1997) and are always
                    subject to a written agreement that complies with the
                    statutory requirements.
                  </p>
                  <p className="text-sm md:text-base text-stone leading-relaxed">
                    We do not offer a blanket &ldquo;no win, no fee&rdquo;
                    arrangement across all practice areas, and we do not
                    advertise contingency availability on any specific matter
                    type without first assessing the matter. Where a
                    contingency arrangement is appropriate and lawfully
                    available, it will be documented in the written mandate
                    before work begins.
                  </p>
                </div>
              </div>
            </div>
          </SubtleReveal>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Our Process"
            title="A clear path from enquiry to delivery."
            description="From the moment you contact us to the conclusion of your matter, the process is structured and communicated. Here is what to expect at each step."
            align="center"
            gradient
            gradientVariant="aurora"
            className="mb-14 md:mb-16"
          />

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, i) => (
                <SubtleReveal key={step.step} delay={i * 0.12}>
                  <div className="relative">
                    {/* Step number + icon */}
                    <div className="relative z-10 mb-6 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory font-serif text-lg font-semibold shadow-md">
                        {step.step}
                      </div>
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest/8 border border-forest/15 text-forest">
                        <step.icon className="h-4 w-4" strokeWidth={1.5} />
                      </div>
                    </div>
                    <h3 className="font-serif text-lg md:text-xl font-semibold text-charcoal mb-3 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm md:text-base text-stone leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </SubtleReveal>
              ))}
            </div>
          </div>

          {/* Important note */}
          <SubtleReveal delay={0.2} className="mt-14 max-w-4xl mx-auto">
            <div className="flex items-start gap-4 p-6 md:p-7 rounded-xl border border-brass/30 bg-brass/[0.04]">
              <AlertTriangle className="h-5 w-5 text-brass flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-charcoal mb-2">
                  Fee arrangements depend on the matter.
                </p>
                <p className="text-sm text-stone leading-relaxed">
                  Fee arrangements depend on matter scope, complexity, urgency,
                  and a written mandate. Specific fee quotes are provided only
                  after matter assessment, and are confirmed in writing before
                  work begins. The information on this page is general and does
                  not constitute a fee quote or an offer to act.
                </p>
              </div>
            </div>
          </SubtleReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-ivory-warm/50">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Frequently Asked Questions"
            title="Questions about fees and process."
            description="Direct answers to the most common questions about how we structure fees and handle matters. If your question is not here, please contact us."
            align="center"
            className="mb-12 md:mb-14"
          />

          <SubtleReveal delay={0.1}>
            <FaqSearch faqs={allFaqs} placeholder="Search fees & process questions…" />
          </SubtleReveal>

          <SubtleReveal delay={0.2} className="mt-12 text-center">
            <p className="text-sm text-stone mb-5">
              Still have questions about fees, process, or your specific
              matter?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <CtaButton href="/contact" variant="primary" withArrow>
                Submit an Enquiry
              </CtaButton>
              <CtaButton href="/about" variant="ghost">
                Learn About the Firm
              </CtaButton>
            </div>
          </SubtleReveal>
        </div>
      </section>

      <CTASection
        heading="Ready to start the conversation?"
        description="Submit an enquiry and we will conduct a conflict check, then arrange an initial consultation if we are able to assist. Fee arrangements are confirmed in writing before any work begins."
      />
    </>
  );
}
