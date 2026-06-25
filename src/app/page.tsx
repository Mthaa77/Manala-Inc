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
      <TeamPreview />
      <InsightsSection />
      <HomeFaq />
      <CTASection />
    </>
  );
}
