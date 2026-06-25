import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import { ContactForm } from "@/components/site/contact-form";
import { SubtleReveal, AnimatedSectionHeading } from "@/components/site/reveal";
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
      />

      {/* Contact details + form */}
      <section className="relative bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left: contact details */}
            <div className="lg:col-span-5">
              <SubtleReveal>
                <AnimatedSectionHeading
                  eyebrow="Office Details"
                  title="Where to find us."
                  description="Our offices are located in Menlyn Maine, Pretoria. Visits are by appointment."
                  className="mb-10"
                />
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
                    <div className="space-y-1.5">
                      <a
                        href={`tel:${siteConfig.phone.primary}`}
                        className="block text-sm text-stone hover:text-forest transition-colors"
                      >
                        <span className="text-charcoal/60 text-xs mr-2">Primary</span>
                        {siteConfig.phone.primaryDisplay}
                      </a>
                      <a
                        href={`tel:${siteConfig.phone.secondary}`}
                        className="block text-sm text-stone hover:text-forest transition-colors"
                      >
                        <span className="text-charcoal/60 text-xs mr-2">Secondary</span>
                        {siteConfig.phone.secondaryDisplay}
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
                    <div className="space-y-1.5">
                      <a
                        href={`mailto:${siteConfig.email.general}`}
                        className="block text-sm text-stone hover:text-forest transition-colors break-all"
                      >
                        <span className="text-charcoal/60 text-xs mr-2">General</span>
                        {siteConfig.email.general}
                      </a>
                      <a
                        href={`mailto:${siteConfig.email.ceo}`}
                        className="block text-sm text-stone hover:text-forest transition-colors break-all"
                      >
                        <span className="text-charcoal/60 text-xs mr-2">CEO</span>
                        {siteConfig.email.ceo}
                      </a>
                    </div>
                  </InfoCard>
                </SubtleReveal>

                {/* Office hours */}
                <SubtleReveal delay={0.2}>
                  <InfoCard
                    icon={<Clock className="h-5 w-5 text-brass" />}
                    title="Office Hours"
                  >
                    <table className="w-full text-sm">
                      <tbody>
                        {siteConfig.officeHours.map((row) => (
                          <tr key={row.day} className="border-b last:border-b-0 border-border/60">
                            <td className="py-2 pr-4 text-charcoal/70">{row.day}</td>
                            <td className="py-2 text-stone text-right">{row.hours}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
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
      <section className="relative bg-ivory-warm py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SubtleReveal className="mb-10">
            <AnimatedSectionHeading
              eyebrow="Find Us"
              title="Menlyn Maine, Pretoria."
              description="Our offices are in the Menlyn Maine precinct, with easy access from the N1 and surrounding suburbs."
              className="mb-2"
            />
          </SubtleReveal>

          <SubtleReveal delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-border shadow-sm">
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
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-border bg-card p-5">
              <div>
                <p className="text-sm font-medium text-charcoal">
                  {siteConfig.address.line1}, {siteConfig.address.line2}
                </p>
                <p className="text-sm text-stone">
                  {siteConfig.address.city}, {siteConfig.address.postalCode}
                </p>
              </div>
              <a
                href={mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-forest/30 px-5 py-2.5 text-sm font-medium text-forest hover:bg-forest hover:text-ivory hover:border-forest transition-all"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" />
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
    <div className="rounded-xl border border-border bg-card p-5 md:p-6 transition-all hover:shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ivory-warm">
          {icon}
        </div>
        <h3 className="font-serif text-base font-semibold text-charcoal">{title}</h3>
      </div>
      <div>{children}</div>
    </div>
  );
}
