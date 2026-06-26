import { HeroSection } from "@/components/home/hero-section";
import { TrustRow } from "@/components/home/trust-row";
import { ValueProposition } from "@/components/home/value-proposition";
import { PracticeAreasGrid } from "@/components/home/practice-areas-grid";
import { FirmPositioning } from "@/components/home/firm-positioning";
import { HowWeWork } from "@/components/home/how-we-work";
import { TeamPreview } from "@/components/home/team-preview";
import { InsightsSection } from "@/components/home/insights-section";
import { HomeFaq } from "@/components/home/home-faq";
import { CTASection } from "@/components/site/cta-section";
import { EditorialPullquote } from "@/components/site/editorial-pullquote";
import { SectionDivider } from "@/components/site/section-divider";
import { HomeJsonLd } from "@/components/site/json-ld";
import { FAQJsonLd } from "@/components/site/faq-json-ld";
import { generalFaqs } from "@/data/faqs";

export default function HomePage() {
  return (
    <>
      <HomeJsonLd />
      {/*
        FAQ structured data — emits an FAQPage JSON-LD block covering the
        general FAQs surfaced on the homepage. The HomeFaq component
        visually renders the first five entries of `generalFaqs`, so the
        schema is aligned to that same slice to keep visible content and
        structured data in lockstep (Google's FAQ rich-result guidelines
        require that every Question in the schema be visible on the page).
      */}
      <FAQJsonLd faqs={generalFaqs.slice(0, 5)} />
      <HeroSection />
      <TrustRow />
      <SectionDivider className="py-10 md:py-14" />
      <ValueProposition />
      <PracticeAreasGrid />
      <SectionDivider className="py-10 md:py-14" />
      <FirmPositioning />
      <HowWeWork />
      {/* Editorial pause between the process ("how we work") and the people
          ("team preview"). Reinforces the firm-as-one-team positioning that
          precedes the team grid. Voice is structural, not promotional. */}
      <EditorialPullquote
        quote="We work as one coordinated team — not as adjacent practices sharing a letterhead."
        attribution="Manala & Co Incorporated"
        location="Pretoria · South Africa"
        tagline="A multidisciplinary practice."
      />
      <TeamPreview />
      <SectionDivider className="py-10 md:py-14" />
      <InsightsSection />
      <HomeFaq />
      <CTASection />
    </>
  );
}
