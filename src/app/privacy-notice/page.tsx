import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Mail, Phone, ExternalLink } from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import {
  LegalLayout,
  LegalParagraph,
  LegalList,
} from "@/components/site/legal-layout";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Privacy Notice for Manala & Co Incorporated — how we collect, use, store and protect personal information in accordance with the Protection of Personal Information Act (POPIA).",
  alternates: { canonical: "/privacy-notice" },
  openGraph: {
    title: "Privacy Notice | Manala & Co Incorporated",
    description:
      "How Manala & Co Incorporated processes personal information in accordance with POPIA.",
    url: "/privacy-notice",
  },
};

const LAST_UPDATED = "1 March 2025";

export default function PrivacyNoticePage() {
  const sections = [
    {
      id: "responsible-party",
      number: "1",
      heading: "Responsible Party",
      children: (
        <>
          <LegalParagraph>
            The &ldquo;responsible party&rdquo; for purposes of the Protection of Personal
            Information Act 4 of 2013 (<strong>POPIA</strong>) is:
          </LegalParagraph>
          <LegalParagraph>
            <strong>{siteConfig.legalName}</strong>
            <br />
            {siteConfig.address.line1}
            <br />
            {siteConfig.address.line2}
            <br />
            {siteConfig.address.city}, {siteConfig.address.province}
            <br />
            {siteConfig.address.postalCode}, {siteConfig.address.country}
          </LegalParagraph>
          <LegalParagraph>
            Manala &amp; Co Incorporated is a law firm incorporated in South Africa and operating
            subject to the Legal Practice Council. We determine the purpose of and means for
            processing personal information on this website.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "information-officer",
      number: "2",
      heading: "Information Officer",
      children: (
        <>
          <LegalParagraph>
            Our Information Officer is responsible for facilitating requests from data subjects
            and for oversight of our compliance with POPIA.
          </LegalParagraph>
          <LegalList
            items={[
              <><strong>Name:</strong> {siteConfig.informationOfficer.name}</>,
              <><strong>Email:</strong> <a href={`mailto:${siteConfig.informationOfficer.email}`} className="text-forest hover:underline">{siteConfig.informationOfficer.email}</a></>,
              <><strong>Phone:</strong> <a href={`tel:${siteConfig.informationOfficer.phone}`} className="text-forest hover:underline">{siteConfig.informationOfficer.phone}</a></>,
            ]}
          />
          <LegalParagraph>
            Privacy-related requests may be sent to the Information Officer using the details
            above. Please mark correspondence as &ldquo;POPIA Request&rdquo;.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "information-we-collect",
      number: "3",
      heading: "Information We Collect",
      children: (
        <>
          <LegalParagraph>We collect personal information when you:</LegalParagraph>
          <LegalList
            items={[
              <>Submit an enquiry through our contact form (your name, organisation, email, phone number, preferred contact method, and any information you include in the non-confidential summary);</>,
              <>Email or telephone us directly (the content of your communication and any contact details provided);</>,
              <>Browse our website (server logs, IP address, browser type, and similar technical information); and</>,
              <>Interact with cookies and similar technologies on our website.</>,
            ]}
          />
          <LegalParagraph>
            We do <strong>not</strong> knowingly collect special personal information (such as
            information concerning religious or philosophical beliefs, race, gender, pregnancy,
            health or biometric information) through this website, and you should not submit such
            information through the enquiry form.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "purpose-of-processing",
      number: "4",
      heading: "Purpose of Processing",
      children: (
        <>
          <LegalParagraph>
            We process personal information for the following purposes:
          </LegalParagraph>
          <LegalList
            items={[
              <>Responding to your enquiry and arranging a consultation;</>,
              <>Conducting conflict of interest checks before any matter is accepted;</>,
              <>Managing client matters, including where you become a client of the firm;</>,
              <>Complying with our legal, regulatory and professional obligations as attorneys, including under the Legal Practice Act and POPIA;</>,
              <>Maintaining records required by law and by professional rules;</>,
              <>Communicating with you about our services (where you have consented to receive such communications); and</>,
              <>Improving the security, performance and content of this website.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "legal-basis",
      number: "5",
      heading: "Legal Basis for Processing",
      children: (
        <>
          <LegalParagraph>
            We process personal information on the following lawful bases:
          </LegalParagraph>
          <LegalList
            items={[
              <><strong>Consent</strong> — where you submit an enquiry, consent to our processing of your information for the stated purposes;</>,
              <><strong>Legitimate interests</strong> — to respond to communications, maintain security, and operate our practice effectively; and</>,
              <><strong>Legal obligation</strong> — where we are required to retain or disclose information by law, court order, or professional regulation.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "storage-and-security",
      number: "6",
      heading: "How Data Is Stored and Secured",
      children: (
        <>
          <LegalParagraph>
            We take reasonable technical and organisational measures to protect personal
            information against loss, unauthorised access, alteration or disclosure. These include:
          </LegalParagraph>
          <LegalList
            items={[
              <>Access controls limiting personal information to authorised personnel who require it to perform their duties;</>,
              <>Encryption of data in transit between your browser and our servers;</>,
              <>Secure hosting on reputable cloud infrastructure;</>,
              <>Staff training and awareness on confidentiality and POPIA obligations; and</>,
              <>Retention and destruction practices aligned to legal and professional record-keeping requirements.</>,
            ]}
          />
          <LegalParagraph>
            No method of transmission or storage is completely secure. While we strive to protect
            personal information, we cannot guarantee absolute security.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "data-subject-rights",
      number: "7",
      heading: "Data Subject Rights",
      children: (
        <>
          <LegalParagraph>
            Under POPIA, data subjects have the right to:
          </LegalParagraph>
          <LegalList
            items={[
              <>Be notified that personal information is being processed;</>,
              <>Access their personal information held by us;</>,
              <>Request the correction, deletion or destruction of personal information;</>,
              <>Object, on reasonable grounds, to the processing of their personal information; and</>,
              <>Lodge a complaint with the Information Regulator regarding the processing of their personal information.</>,
            ]}
          />
          <LegalParagraph>
            To exercise any of these rights, please contact our Information Officer using the
            details in <Link href="#information-officer" className="text-forest hover:underline">Section 2</Link>.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "popia-complaints",
      number: "8",
      heading: "POPIA Complaints Process",
      children: (
        <>
          <LegalParagraph>
            If you believe that we have processed your personal information in a manner that does
            not comply with POPIA, please first contact our Information Officer so that we may
            investigate and respond.
          </LegalParagraph>
          <LegalParagraph>
            If you remain dissatisfied, you may lodge a complaint with the Information Regulator
            (South Africa):
          </LegalParagraph>
          <LegalList
            items={[
              <><strong>Website:</strong> <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer" className="text-forest hover:underline inline-flex items-center gap-1">https://inforegulator.org.za <ExternalLink className="h-3 w-3" /></a></>,
              <><strong>Email:</strong> complaints@inforegulator.org.za</>,
              <><strong>Address:</strong> JD House, 33 Queen Street, Ground Floor, Hatfield, Pretoria</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "operators",
      number: "9",
      heading: "Operators and Service Providers",
      children: (
        <>
          <LegalParagraph>
            We use third-party service providers (&ldquo;operators&rdquo;) to help us operate this
            website and our practice. These may include:
          </LegalParagraph>
          <LegalList
            items={[
              <>Website hosting providers;</>,
              <>Email delivery and transactional email services (used only when an enquiry is submitted);</>,
              <>Analytics providers (only with your consent under our cookie preferences); and</>,
              <>Professional advisers (such as auditors or IT security consultants) where required.</>,
            ]}
          />
          <LegalParagraph>
            Operators process personal information on our behalf and only in accordance with our
            instructions. We enter into written agreements with operators requiring them to
            safeguard personal information in accordance with POPIA.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "cookies",
      number: "10",
      heading: "Cookie Information",
      children: (
        <>
          <LegalParagraph>
            This website uses cookies and similar technologies. We classify cookies as follows:
          </LegalParagraph>
          <LegalList
            items={[
              <><strong>Necessary cookies</strong> — required for the website to function (for example, remembering your cookie preferences). These are set by default and cannot be disabled.</>,
              <><strong>Analytics cookies</strong> — help us understand how visitors use the website so that we can improve it. These are set only with your consent.</>,
              <><strong>Marketing cookies</strong> — used to deliver relevant content and advertising. These are set only with your consent.</>,
            ]}
          />
          <LegalParagraph>
            You can manage or withdraw your cookie preferences at any time using the cookie
            preference tool available in the website footer or by clearing cookies in your browser.
            Disabling some cookies may affect website functionality.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "privacy-contact",
      number: "11",
      heading: "Contact for Privacy Requests",
      children: (
        <>
          <LegalParagraph>
            For any privacy-related questions or to exercise your data subject rights, please
            contact our Information Officer:
          </LegalParagraph>
          <div className="not-prose mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`mailto:${siteConfig.informationOfficer.email}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 hover:border-forest/40 transition-colors"
            >
              <Mail className="h-5 w-5 text-brass flex-shrink-0" />
              <span className="text-sm">
                <span className="block text-xs text-stone/70">Email</span>
                <span className="text-charcoal font-medium break-all">
                  {siteConfig.informationOfficer.email}
                </span>
              </span>
            </a>
            <a
              href={`tel:${siteConfig.informationOfficer.phone}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 hover:border-forest/40 transition-colors"
            >
              <Phone className="h-5 w-5 text-brass flex-shrink-0" />
              <span className="text-sm">
                <span className="block text-xs text-stone/70">Phone</span>
                <span className="text-charcoal font-medium">
                  {siteConfig.informationOfficer.phone}
                </span>
              </span>
            </a>
          </div>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Notice"
        description="How Manala & Co Incorporated processes personal information in accordance with the Protection of Personal Information Act (POPIA)."
        breadcrumbs={[{ label: "Privacy Notice" }]}
        accent="stone"
        decorative="none"
      />

      <LegalLayout
        sections={sections}
        lastUpdated={LAST_UPDATED}
        intro={
          <div className="flex items-start gap-4">
            <ShieldCheck className="h-6 w-6 text-brass flex-shrink-0 mt-0.5" />
            <div className="text-sm text-charcoal/80 leading-relaxed">
              <p className="font-medium text-charcoal mb-1">Summary</p>
              <p>
                This Privacy Notice describes how Manala &amp; Co Incorporated collects, uses and
                protects personal information you provide through this website. It is issued in
                accordance with POPIA. We review and update this notice periodically.
              </p>
            </div>
          </div>
        }
      />
    </>
  );
}
