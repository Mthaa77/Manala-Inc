import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeAreaTemplate } from "@/components/site/practice-area-template";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { getPracticeArea } from "@/data/practiceAreas";

const SLUG = "employment-law" as const;

const area = getPracticeArea(SLUG);

if (!area) {
  // Defensive — data should always resolve at build time for known slugs.
  throw new Error(`Practice area not found: ${SLUG}`);
}

export const metadata: Metadata = {
  title: area.seo.title,
  description: area.seo.description,
  keywords: area.seo.keywords,
  openGraph: {
    title: area.seo.title,
    description: area.seo.description,
    type: "website",
  },
};

export default function EmploymentLawPage() {
  const current = getPracticeArea(SLUG);
  if (!current) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Practice Areas", href: "/practice-areas" },
          { label: current.title, href: `/practice-areas/${current.slug}` },
        ]}
      />
      <PracticeAreaTemplate area={current} />
    </>
  );
}
