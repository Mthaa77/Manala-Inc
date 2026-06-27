import type { Metadata } from "next";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import { ContactForm } from "@/components/site/contact-form";
import { SubtleReveal, AnimatedSectionHeading } from "@/components/site/reveal";
import { OfficeStatus } from "@/components/site/office-status";
import { siteConfig } from "@/data/siteConfig";
import { getTeamMember } from "@/data/team";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Manala & Co Incorporated in Menlyn Maine, Pretoria. Office address, phone, email and a confidential enquiry form for employment, competition, litigation, public law and forensic matters.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Manala & Co Incorporated",
    description:
      "Get in touch with our Pretoria office. Address, phone, email and a confidential enquiry form.",
    url: "/contact",
  },
};

const mapEmbedUrl =
  "https://www.google.com/maps?q=Park+Lane+West+180+Amarand+Avenue+Menlyn+Maine+Pretoria&output=embed";
const mapLinkUrl =
  "https://www.google.com/maps/search/?api=1&query=Park+Lane+West+180+Amarand+Avenue+Menlyn+Maine+Pretoria";

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ attorney?: string }>;
}) {
  // searchParams is async in Next 15+. We use a sync helper to extract the slug.
  return <ContactPageInner searchParams={searchParams} />;
}

async function ContactPageInner({
  searchParams,
}: {
  searchParams: Promise<{ attorney?: string }>;
}) {
  const params = await searchParams;
  const attorneySlug = params.attorney;
  const attorney = attorneySlug ? getTeamMember(attorneySlug) : undefined;
  const attorneyNote = attorney?.name;

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Discuss your matter with clarity and confidence."
        description="Reach our Pretoria office by phone or email, or send a brief, non-confidential enquiry through the form below. We will respond within one business day."
        breadcrumbs={[{ label: "Contact" }]}
        accent="forest"
        decorative="ring"
      />

      {/* Contact details + form */}
      <section className="relative bg-gradient-ivory py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left: contact details */}
            <div className="lg:col-span-5">
              <SubtleReveal>
                <AnimatedSectionHeading
                  eyebrow="Office Details"
                  title="Where to find us."
                  description="Our offices are located in Menlyn Maine, Pretoria. Visits are by appointment."
                  gradient
                  gradientVariant="aurora"
                  className="mb-10"
                />
              </SubtleReveal>

              {/* Live office hours status widget — replaces the static office hours card */}
              <SubtleReveal delay={0.05}>
                <div className="mb-4">
                  <OfficeStatus variant="detailed" />
                </div>
              </SubtleReveal>

              <div className="space-y-4">
                {/* Address */}
                <SubtleReveal delay={0.05}>
                  <InfoCard
                    icon={<MapPin className="h-5 w-5 text-brass" />}
                    title="Address"
                  >
                    <p className="text-sm leading-relaxed text-stone">
                      {siteConfig.address.line1}
                      <br />
                      {siteConfig.address.line2}
                      <br />
                      {siteConfig.address.city}, {siteConfig.address.province}
                      <br />
                      {siteConfig.address.postalCode}, {siteConfig.address.country}
                    </p>
                    <a
                      href={mapLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-forest hover:text-forest-light transition-colors"
                    >
                      View on Google Maps
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </InfoCard>
                </SubtleReveal>

                {/* Phone */}
                <SubtleReveal delay={0.1}>
                  <InfoCard
                    icon={<Phone className="h-5 w-5 text-brass" />}
                    title="Phone"
                  >
                    <div className="space-y-2">
                      <a
                        href={`tel:${siteConfig.phone.primary}`}
                        className="group/item flex items-baseline gap-3 text-sm hover:bg-ivory-warm/40 -mx-2 px-2 py-1 rounded transition-colors"
                      >
                        <span className="text-[10px] uppercase tracking-wider text-stone/70 w-16 flex-shrink-0">Primary</span>
                        <span className="text-charcoal font-medium tabular-nums group-hover/item:text-forest transition-colors">
                          {siteConfig.phone.primaryDisplay}
                        </span>
                      </a>
                      <a
                        href={`tel:${siteConfig.phone.secondary}`}
                        className="group/item flex items-baseline gap-3 text-sm hover:bg-ivory-warm/40 -mx-2 px-2 py-1 rounded transition-colors"
                      >
                        <span className="text-[10px] uppercase tracking-wider text-stone/70 w-16 flex-shrink-0">Secondary</span>
                        <span className="text-charcoal font-medium tabular-nums group-hover/item:text-forest transition-colors">
                          {siteConfig.phone.secondaryDisplay}
                        </span>
                      </a>
                    </div>
                  </InfoCard>
                </SubtleReveal>

                {/* Email */}
                <SubtleReveal delay={0.15}>
                  <InfoCard
                    icon={<Mail className="h-5 w-5 text-brass" />}
                    title="Email"
                  >
                    <div className="space-y-2">
                      <a
                        href={`mailto:${siteConfig.email.general}`}
                        className="group/item flex items-baseline gap-3 text-sm hover:bg-ivory-warm/40 -mx-2 px-2 py-1 rounded transition-colors break-all"
                      >
                        <span className="text-[10px] uppercase tracking-wider text-stone/70 w-16 flex-shrink-0">General</span>
                        <span className="text-charcoal font-medium group-hover/item:text-forest transition-colors">
                          {siteConfig.email.general}
                        </span>
                      </a>
                      <a
                        href={`mailto:${siteConfig.email.ceo}`}
                        className="group/item flex items-baseline gap-3 text-sm hover:bg-ivory-warm/40 -mx-2 px-2 py-1 rounded transition-colors break-all"
                      >
                        <span className="text-[10px] uppercase tracking-wider text-stone/70 w-16 flex-shrink-0">CEO</span>
                        <span className="text-charcoal font-medium group-hover/item:text-forest transition-colors">
                          {siteConfig.email.ceo}
                        </span>
                      </a>
                    </div>
                  </InfoCard>
                </SubtleReveal>
              </div>
            </div>

            {/* Right: contact form */}
            <div className="lg:col-span-7">
              <SubtleReveal delay={0.1}>
                <div className="mb-6">
                  <span className="text-xs font-medium uppercase tracking-luxury text-brass">
                    Enquiry Form
                  </span>
                  <h2 className="font-serif text-3xl md:text-4xl font-semibold leading-[1.1] text-charcoal mt-3 mb-3 text-balance">
                    Send us a brief, non-confidential message.
                  </h2>
                  <p className="text-sm md:text-base text-stone leading-relaxed max-w-xl">
                    Provide a short overview of your enquiry. We will respond to discuss next steps,
                    including any conflict check and mandate required before formal engagement.
                  </p>
                </div>
              </SubtleReveal>

              <SubtleReveal delay={0.18}>
                <ContactForm attorneyNote={attorneyNote} />
              </SubtleReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="relative bg-ivory-warm py-20 md:py-24 overflow-hidden">
        {/* Ambient brass glow */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 -left-32 w-96 h-96 rounded-full bg-brass/[0.04] blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-forest/[0.04] blur-3xl pointer-events-none"
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SubtleReveal className="mb-10">
            <AnimatedSectionHeading
              eyebrow="Find Us"
              title="Menlyn Maine, Pretoria."
              description="Our offices are in the Menlyn Maine precinct, with easy access from the N1 and surrounding suburbs."
              className="mb-2"
            />
          </SubtleReveal>

          <SubtleReveal delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-border shadow-md ring-1 ring-forest/5">
              {/* Brass corner accent — top-left */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 z-10 w-16 h-16 border-t-2 border-l-2 border-brass/40 rounded-tl-2xl pointer-events-none"
              />
              {/* Forest corner accent — bottom-right */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 z-10 w-16 h-16 border-b-2 border-r-2 border-forest/30 rounded-br-2xl pointer-events-none"
              />
              <iframe
                title="Map showing Manala & Co Incorporated office in Menlyn Maine, Pretoria"
                src={mapEmbedUrl}
                className="w-full h-[400px] md:h-[480px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </SubtleReveal>

          <SubtleReveal delay={0.15}>
            <div className="mt-6 group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 md:p-6 transition-all hover:shadow-md hover:border-forest/20">
              <div className="flex items-start gap-4">
                <div className="hidden sm:flex flex-shrink-0 h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-forest/10 to-forest/5 ring-1 ring-forest/10">
                  <MapPin className="h-5 w-5 text-forest" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-stone/70 mb-1">
                    Office address
                  </p>
                  <p className="text-sm font-medium text-charcoal">
                    {siteConfig.address.line1}, {siteConfig.address.line2}
                  </p>
                  <p className="text-sm text-stone">
                    {siteConfig.address.city}, {siteConfig.address.postalCode}
                  </p>
                </div>
              </div>
              <a
                href={mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 rounded-full border border-forest/30 px-5 py-2.5 text-sm font-medium text-forest hover:bg-forest hover:text-ivory hover:border-forest hover:-translate-y-0.5 transition-all shadow-sm hover:shadow-md flex-shrink-0"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </div>
          </SubtleReveal>
        </div>
      </section>
    </>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 md:p-6 transition-all hover:shadow-md hover:-translate-y-0.5 hover:border-forest/30 hover:bg-forest/[0.03]">
      {/* Brass top accent — slides in on hover */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />
      {/* Corner glow — appears on hover */}
      <div
        aria-hidden="true"
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-brass/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      />
      <div className="flex items-center gap-3 mb-3 relative">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-ivory-warm to-ivory-warm/50 ring-1 ring-border/50 transition-all group-hover:from-forest/10 group-hover:to-forest/5 group-hover:ring-forest/15">
          {icon}
        </div>
        <h3 className="font-serif text-base font-semibold text-charcoal">{title}</h3>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
