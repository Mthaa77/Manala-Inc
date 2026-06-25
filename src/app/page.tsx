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
import { HomeJsonLd } from "@/components/site/json-ld";

export default function HomePage() {
  return (
    <>
      <HomeJsonLd />
      <HeroSection />
      <TrustRow />
      <ValueProposition />
      <PracticeAreasGrid />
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
      <InsightsSection />
      <HomeFaq />
      <CTASection />
    </>
  );
}
