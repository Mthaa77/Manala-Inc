import { PremiumHero } from "@/components/home/premium-hero";
import { TrustRow } from "@/components/home/trust-row";
import { ImpactStatsBanner } from "@/components/home/impact-stats-banner";
import { WelcomeTriage } from "@/components/home/welcome-triage";
import { BookingConsultation } from "@/components/home/booking-consultation";
import { CEOWelcome } from "@/components/home/ceo-welcome";
import { NotableMatterSection } from "@/components/home/notable-matters-section";
import { ValueProposition } from "@/components/home/value-proposition";
import { TrustIndicators } from "@/components/home/trust-indicators";
import { PracticeAreasGrid } from "@/components/home/practice-areas-grid";
import { FirmPositioning } from "@/components/home/firm-positioning";
import { HowWeWork } from "@/components/home/how-we-work";
import { EngagementJourney } from "@/components/home/engagement-journey";
import { TeamPreview } from "@/components/home/team-preview";
import { ClientEndorsements } from "@/components/home/client-endorsements";
import { SectorsWeServe } from "@/components/home/sectors-we-serve";
import { FeeModelsPreview } from "@/components/home/fee-models-preview";
import { OfficePresence } from "@/components/home/office-presence";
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
      <PremiumHero />
      <TrustRow />
      <ImpactStatsBanner />

      {/*
        Onboarding triage — the first interactive piece on the homepage.
        Three questions route a visitor to the right practice team. Designed
        as a low-friction alternative to the full practice-triage-wizard
        (which lives on /practice-areas and is deeper). Situated early so
        visitors self-orient before browsing practice areas.
      */}
      <WelcomeTriage />

      <CEOWelcome />

      <NotableMatterSection />

      <ValueProposition />
      <TrustIndicators />
      <PracticeAreasGrid />

      {/*
        Booking consultation — interactive calendar-based appointment scheduler
        with multi-step form. Allows visitors to select date/time and provide
        contact details for scheduling a confidential consultation directly
        from the homepage, maximizing lead conversion. Positioned after practice
        areas so visitors know the firm's focus before booking.
      */}
      <BookingConsultation />

      <SectionDivider className="py-6 md:py-8" />
      <FirmPositioning />
      <HowWeWork />

      {/*
        Engagement journey — the second onboarding interactive piece. A
        six-step clickable timeline that demystifies how a mandate moves
        from first call to resolution. Sits directly after HowWeWork
        (which describes internal methodology) to extend the narrative
        outward to the client experience.
      */}
      <EngagementJourney />

      {/* Editorial pause between the engagement journey and the people
          ("team preview"). Reinforces the firm-as-one-team positioning
          that precedes the team grid. Voice is structural, not promotional. */}
      <EditorialPullquote
        quote="We work as one coordinated team — not as adjacent practices sharing a letterhead."
        attribution="Manala & Co Incorporated"
        location="Pretoria · South Africa"
        tagline="A multidisciplinary practice."
      />
      <TeamPreview />
      <ClientEndorsements />
      <SectionDivider className="py-6 md:py-8" />

      {/*
        Three new content sections grouped together to form a
        "depth & credibility" band: sectors served (breadth), fee models
        (transparency), and office presence (accessibility). Together they
        answer the three questions a homepage visitor still has at this
        point in the scroll: who do you work for, what does it cost, and
        where are you?
      */}
      <SectorsWeServe />
      <FeeModelsPreview />
      <OfficePresence />

      <InsightsSection />
      <HomeFaq />
      <CTASection />
    </>
  );
}
