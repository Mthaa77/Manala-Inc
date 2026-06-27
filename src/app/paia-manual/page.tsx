import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Download, Info, ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import { SubtleReveal } from "@/components/site/reveal";
import {
  LegalLayout,
  LegalParagraph,
  LegalList,
} from "@/components/site/legal-layout";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "PAIA Manual",
  description:
    "Promotion of Access to Information Act (PAIA) manual for Manala & Co Incorporated. Information on how to request access to records held by the firm, the Information Officer, and grounds for refusal.",
  alternates: { canonical: "/paia-manual" },
  openGraph: {
    title: "PAIA Manual | Manala & Co Incorporated",
    description:
      "Promotion of Access to Information Act manual and access rights for Manala & Co Incorporated.",
    url: "/paia-manual",
  },
};

const LAST_UPDATED = "1 March 2025";

export default function PaiaManualPage() {
  const sections = [
    {
      id: "purpose",
      number: "1",
      heading: "Purpose of the PAIA Manual",
      children: (
        <>
          <LegalParagraph>
            This manual is published in accordance with section 51 of the Promotion of Access to
            Information Act 2 of 2000 (<strong>PAIA</strong>). Its purpose is to inform you of:
          </LegalParagraph>
          <LegalList
            items={[
              <>The categories and description of records held by Manala &amp; Co Incorporated;</>,
              <>How to request access to those records; and</>,
              <>The grounds on which access may be refused.</>,
            ]}
          />
          <LegalParagraph>
            The manual is intended to facilitate the exercise of the constitutional right of
            access to information held by private bodies, while also recognising the legitimate
            protections that apply to confidential, privileged and personal information.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "access-rights",
      number: "2",
      heading: "Access to Information Rights",
      children: (
        <>
          <LegalParagraph>
            Section 32 of the Constitution of the Republic of South Africa, 1996 guarantees the
            right of access to any information held by the State and to information held by another
            person that is required for the exercise or protection of any rights.
          </LegalParagraph>
          <LegalParagraph>
            PAIA gives effect to this constitutional right by providing a statutory framework for
            requesting access to records held by private bodies, subject to defined grounds for
            refusal. This manual sets out how a request for access to records held by the firm may
            be made.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "how-to-request",
      number: "3",
      heading: "How to Request Access",
      children: (
        <>
          <LegalParagraph>
            A request for access to a record held by Manala &amp; Co Incorporated must be made in
            writing on the prescribed PAIA request form (Form C), which is available from the
            Information Regulator&rsquo;s website at{" "}
            <a
              href="https://inforegulator.org.za"
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest hover:underline inline-flex items-center gap-1"
            >
              inforegulator.org.za
              <ArrowUpRight className="h-3 w-3" />
            </a>.
          </LegalParagraph>
          <LegalParagraph>The completed form must:</LegalParagraph>
          <LegalList
            items={[
              <>Provide sufficient particulars to enable the firm to identify the requester and the record requested;</>,
              <>Indicate the form of access required (inspection, copy, transcript, etc.);</>,
              <>Specify a postal address or fax number in South Africa;</>,
              <>Indicate the right the requester is seeking to exercise or protect; and</>,
              <>Explain why the record is required for the exercise or protection of that right.</>,
            ]}
          />
          <LegalParagraph>
            Requests should be sent to the Information Officer using the contact details in{" "}
            <Link href="#information-officer" className="text-forest hover:underline">
              Section 4
            </Link>
            . The firm will respond to the request within the period prescribed by PAIA.
          </LegalParagraph>
          <LegalParagraph>
            A prescribed request fee and, where applicable, an access fee, may be payable in
            accordance with the PAIA regulations. The Information Officer will advise the requester
            of any fees payable.
          </LegalParagraph>
        </>
      ),
    },
    {
      id: "information-officer",
      number: "4",
      heading: "Information Officer",
      children: (
        <>
          <LegalParagraph>
            Requests for access to records held by the firm should be directed to:
          </LegalParagraph>
          <div className="not-prose mt-4 rounded-xl border border-border bg-card p-5">
            <p className="text-sm font-medium text-charcoal mb-3">
              {siteConfig.informationOfficer.name}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-stone/70 mb-1">Email</p>
                <a
                  href={`mailto:${siteConfig.informationOfficer.email}`}
                  className="text-forest hover:underline break-all"
                >
                  {siteConfig.informationOfficer.email}
                </a>
              </div>
              <div>
                <p className="text-xs text-stone/70 mb-1">Phone</p>
                <a
                  href={`tel:${siteConfig.informationOfficer.phone}`}
                  className="text-forest hover:underline"
                >
                  {siteConfig.informationOfficer.phone}
                </a>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-stone/70 mb-1">Address</p>
                <p className="text-stone leading-relaxed">
                  {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city},{" "}
                  {siteConfig.address.postalCode}
                </p>
              </div>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "records-available",
      number: "5",
      heading: "Records Available",
      children: (
        <>
          <LegalParagraph>
            The firm holds records in the following categories. The fact that a record is listed
            does not mean that access to it will automatically be granted — access remains subject
            to PAIA and the grounds for refusal set out below.
          </LegalParagraph>
          <LegalList
            items={[
              <><strong>Client matter records</strong> — correspondence, pleadings, opinions and other documents created in the course of mandates (subject to legal privilege and confidentiality);</>,
              <><strong>Firm records</strong> — company registration documents, statutory records, internal policies and procedures;</>,
              <><strong>Financial records</strong> — accounting records, invoices and tax-related documentation;</>,
              <><strong>Human resources records</strong> — personnel records of staff (subject to POPIA and applicable labour law);</>,
              <><strong>Operational records</strong> — IT, security and administrative records relating to the running of the practice; and</>,
              <><strong>Other records</strong> — records that may be held from time to time in the ordinary course of business.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "grounds-for-refusal",
      number: "6",
      heading: "Grounds for Refusal",
      children: (
        <>
          <LegalParagraph>
            Access to a record may be refused on mandatory or discretionary grounds set out in
            PAIA. Common grounds include:
          </LegalParagraph>
          <LegalList
            items={[
              <><strong>Legal privilege</strong> — records subject to legal professional privilege;</>,
              <><strong>Privacy</strong> — disclosure would constitute an unreasonable disclosure of personal information about a third party (including a natural person or a juristic person in certain respects);</>,
              <><strong>Commercial information</strong> — trade secrets, financial, commercial, scientific or technical information of a third party that would be likely to cause harm if disclosed;</>,
              <><strong>Confidential information</strong> — information supplied in confidence the disclosure of which would put the firm or a third party at a disadvantage;</>,
              <><strong>Safety and security</strong> — disclosure could endanger the safety of individuals or property; and</>,
              <><strong>Legal proceedings</strong> — records prepared for, or in contemplation of, legal proceedings.</>,
            ]}
          />
          <LegalParagraph>
            Where access is refused, the Information Officer will inform the requester of the
            reasons for refusal and of the right to lodge an internal appeal or complaint with the
            Information Regulator.
          </LegalParagraph>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="PAIA Manual"
        description="Promotion of Access to Information Act manual and access rights for Manala & Co Incorporated."
        breadcrumbs={[{ label: "PAIA Manual" }]}
        accent="stone"
        decorative="none"
      />

      {/* Download area */}
      <section className="relative bg-ivory-warm py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SubtleReveal>
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-8">
              <div className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full bg-brass/10 blur-3xl pointer-events-none" />
              <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-2 flex justify-center md:justify-start">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-forest/5 border border-forest/15">
                    <FileText className="h-8 w-8 text-forest" />
                  </div>
                </div>
                <div className="md:col-span-7">
                  <h2 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-2">
                    Download the PAIA Manual
                  </h2>
                  <p className="text-sm md:text-base text-stone leading-relaxed">
                    A complete copy of the firm&rsquo;s PAIA Manual (in PDF format) is available for
                    download below. The manual contains the full statutory information required
                    under section 51 of PAIA.
                  </p>
                  <p className="text-xs text-stone/70 mt-2 flex items-center gap-2">
                    <Info className="h-3.5 w-3.5" />
                    The PAIA Manual PDF will be available for download once finalised.
                  </p>
                </div>
                <div className="md:col-span-3 flex md:justify-end">
                  <a
                    href="/paia-manual.pdf"
                    download
                    aria-disabled="true"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-ivory hover:bg-forest-light transition-all shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          </SubtleReveal>
        </div>
      </section>

      <LegalLayout sections={sections} lastUpdated={LAST_UPDATED} />
    </>
  );
}
