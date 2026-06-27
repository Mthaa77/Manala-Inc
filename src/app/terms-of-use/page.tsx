import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, Scale } from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import {
  LegalLayout,
  LegalParagraph,
  LegalList,
} from "@/components/site/legal-layout";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use for the Manala & Co Incorporated website. Information is general only and does not constitute legal advice; no attorney-client relationship arises from use of this website.",
  alternates: { canonical: "/terms-of-use" },
  openGraph: {
    title: "Terms of Use | Manala & Co Incorporated",
    description:
      "Terms governing use of the Manala & Co Incorporated website, including disclaimers and limitation of liability.",
    url: "/terms-of-use",
  },
};

const LAST_UPDATED = "1 March 2025";

export default function TermsOfUsePage() {
  const sections = [
    {
      id: "general-information",
      number: "1",
      heading: "General Information Only",
      children: (
        <>
          <LegalParagraph>
            The content of this website is provided for general information purposes only. It does
            not constitute legal advice and should not be relied upon as a substitute for
            professional legal advice tailored to your specific circumstances.
          </LegalParagraph>
          <LegalParagraph>
            While Manala &amp; Co Incorporated seeks to keep the information on this website
            accurate and up to date, we make no representations or warranties of any kind, express
            or implied, about the completeness, accuracy, reliability or availability of the
            information, products, services or related graphics contained on the website.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "no-legal-advice",
      number: "2",
      heading: "No Legal Advice",
      children: (
        <>
          <LegalParagraph>
            Nothing contained on this website constitutes legal advice. The practice area
            descriptions, insights and other content are provided for informational purposes only
            and reflect general principles of South African law as understood at the time of
            writing.
          </LegalParagraph>
          <LegalParagraph>
            Legal issues are frequently fact-specific, and the application of legal principles may
            vary significantly depending on the circumstances. You should consult a suitably
            qualified legal practitioner for advice on your particular matter.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "no-attorney-client-relationship",
      number: "3",
      heading: "No Attorney-Client Relationship",
      children: (
        <>
          <LegalParagraph>
            Use of this website, including submission of an enquiry through the contact form, does
            not create an attorney-client relationship between you and Manala &amp; Co Incorporated.
          </LegalParagraph>
          <LegalParagraph>
            An attorney-client relationship is formed only after a formal mandate has been agreed
            in writing and any required conflict of interest check has been completed. Until that
            occurs, any communication you send to the firm through this website may not be treated
            as confidential or privileged, and the firm may represent parties with interests
            adverse to yours.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "no-guarantee-of-outcomes",
      number: "4",
      heading: "No Guarantee of Outcomes",
      children: (
        <>
          <LegalParagraph>
            The outcome of any legal matter depends on numerous factors, many of which are outside
            the control of the firm or any legal practitioner. Manala &amp; Co Incorporated does not
            guarantee any particular outcome in respect of any matter.
          </LegalParagraph>
          <LegalParagraph>
            Past results, settlements or reported matters do not guarantee or predict similar
            outcomes in other cases. Each matter must be assessed on its own facts and merits.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "intellectual-property",
      number: "5",
      heading: "Intellectual Property",
      children: (
        <>
          <LegalParagraph>
            Unless otherwise stated, the content of this website — including text, graphics, logos,
            icons, images, audio and video clips, and software — is owned by or licensed to Manala
            &amp; Co Incorporated and is protected by South African and international intellectual
            property laws.
          </LegalParagraph>
          <LegalParagraph>
            You may view, copy and print portions of this website for your own personal,
            non-commercial use, provided that all copyright and other proprietary notices remain
            intact. Any other use, including reproduction, modification, distribution or
            republication, without the prior written consent of the firm, is strictly prohibited.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "acceptable-use",
      number: "6",
      heading: "Acceptable Use",
      children: (
        <>
          <LegalParagraph>You agree to use this website only for lawful purposes.</LegalParagraph>
          <LegalParagraph>In particular, you agree not to:</LegalParagraph>
          <LegalList
            items={[
              <>Use the website in any way that breaches any applicable local, national or international law or regulation;</>,
              <>Attempt to gain unauthorised access to any part of the website, its systems or networks;</>,
              <>Submit content that is unlawful, defamatory, threatening, harassing or otherwise objectionable;</>,
              <>Introduce viruses, trojans, worms or other malicious code to the website; or</>,
              <>Use the website to send unsolicited communications or for any commercial purpose without our prior written consent.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "limitation-of-liability",
      number: "7",
      heading: "Limitation of Liability",
      children: (
        <>
          <LegalParagraph>
            To the fullest extent permitted by law, Manala &amp; Co Incorporated, its directors,
            employees, agents and affiliates shall not be liable for any direct, indirect,
            incidental, consequential, special or exemplary damages arising out of, or in
            connection with, your use of, or inability to use, this website.
          </LegalParagraph>
          <LegalParagraph>
            This includes, without limitation, damages for loss of profits, goodwill, use, data or
            other intangible losses resulting from the use of, or reliance on, the website or its
            content. Nothing in these Terms of Use excludes or limits liability that cannot be
            excluded or limited under South African law.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "jurisdiction",
      number: "8",
      heading: "Jurisdiction",
      children: (
        <>
          <LegalParagraph>
            These Terms of Use are governed by and construed in accordance with the laws of the
            Republic of South Africa.
          </LegalParagraph>
          <LegalParagraph>
            You submit to the exclusive jurisdiction of the South African courts in respect of any
            dispute arising out of or in connection with these Terms of Use or your use of this
            website, subject to any applicable mandatory consumer protections.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "contact",
      number: "9",
      heading: "Contact",
      children: (
        <>
          <LegalParagraph>
            If you have any questions about these Terms of Use, please contact us:
          </LegalParagraph>
          <div className="not-prose mt-4 rounded-xl border border-border bg-card p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-stone/70 mb-1">Email</p>
                <a
                  href={`mailto:${siteConfig.email.general}`}
                  className="text-forest hover:underline break-all"
                >
                  {siteConfig.email.general}
                </a>
              </div>
              <div>
                <p className="text-xs text-stone/70 mb-1">Phone</p>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="text-forest hover:underline"
                >
                  {siteConfig.phone.primaryDisplay}
                </a>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-stone/70 mb-1">Address</p>
                <p className="text-stone leading-relaxed">
                  {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city},{" "}
                  {siteConfig.address.province}, {siteConfig.address.postalCode}
                </p>
              </div>
            </div>
          </div>
          <LegalParagraph className="mt-4">
            See also our{" "}
            <Link href="/privacy-notice" className="text-forest hover:underline">
              Privacy Notice
            </Link>{" "}
            and{" "}
            <Link href="/paia-manual" className="text-forest hover:underline">
              PAIA Manual
            </Link>
            .
          </LegalParagraph>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        description="The terms that govern use of the Manala & Co Incorporated website. Please read them carefully before using this site."
        breadcrumbs={[{ label: "Terms of Use" }]}
        accent="stone"
        decorative="none"
      />

      <LegalLayout
        sections={sections}
        lastUpdated={LAST_UPDATED}
        intro={
          <div className="flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-brass flex-shrink-0 mt-0.5" />
            <div className="text-sm text-charcoal/80 leading-relaxed">
              <p className="font-medium text-charcoal mb-1">Important disclaimer</p>
              <p>
                This website provides general information only and does not constitute legal advice.
                Use of this website, including submission of an enquiry, does not create an
                attorney-client relationship. Read the full Terms of Use below.
              </p>
            </div>
          </div>
        }
      />

      {/* Footer note */}
      <section className="bg-ivory-warm py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-start gap-3 max-w-3xl">
            <Scale className="h-5 w-5 text-brass flex-shrink-0 mt-0.5" />
            <p className="text-xs text-stone/80 leading-relaxed">
              Manala &amp; Co Incorporated is a law firm operating in South Africa subject to the
              Legal Practice Council. These Terms of Use were last updated on {LAST_UPDATED}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
