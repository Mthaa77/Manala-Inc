import { siteConfig } from "@/data/siteConfig";
import { practiceAreas } from "@/data/practiceAreas";
import { sectors } from "@/data/sectors";

/**
 * LegalService structured data for the firm, mounted on the homepage.
 *
 * The FAQPage schema for the homepage is emitted separately by the
 * `<FAQJsonLd>` component (see `faq-json-ld.tsx`) so that all FAQ
 * structured data — across the homepage, /fees-and-process, and each
 * practice area — flows through a single, consistently-shaped component.
 * This avoids the risk of two competing FAQPage blocks on the same URL.
 */
export function HomeJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": siteConfig.url,
    name: siteConfig.legalName,
    alternateName: "Manala Inc",
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone.primary,
    email: siteConfig.email.general,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: siteConfig.address.line2,
      addressRegion: siteConfig.address.province,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "ZA",
    },
    areaServed: {
      "@type": "City",
      name: "Pretoria",
    },
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    makesOffer: practiceAreas.map((area) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: area.title,
        description: area.summary,
      },
    })),
    sameAs: Object.values(siteConfig.social).filter((s) => s !== "#"),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function PracticeAreaJsonLd({ slug }: { slug: string }) {
  const area = practiceAreas.find((p) => p.slug === slug);
  if (!area) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.title,
    description: area.summary,
    provider: {
      "@type": "LegalService",
      name: siteConfig.legalName,
      url: siteConfig.url,
    },
    areaServed: { "@type": "City", name: "Pretoria" },
    mainEntityOfPage: `${siteConfig.url}/practice-areas/${area.slug}`,
  };

  // NOTE: The FAQPage schema for each practice area is emitted separately
  // by the `<FAQJsonLd>` component (see `faq-json-ld.tsx`), mounted inside
  // `practice-area-template.tsx`. Emitting it here as well would create two
  // competing FAQPage blocks on the same URL.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${siteConfig.url}${item.href}` } : {}),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/**
 * ProfessionalService structured data for a sector detail page.
 *
 * Each sector represents a distinct client segment the firm serves.
 * Emitting a `ProfessionalService` schema per sector improves SEO for
 * sector-specific queries (e.g. "lawyer for SOEs Pretoria") and gives
 * search engines a machine-readable description of the service offering,
 * the provider, and the regulatory framework that applies.
 *
 * The schema references the firm as the `provider` (a LegalService),
 * lists the relevant practice areas as `hasOfferCatalog` entries, and
 * includes the public-source regulatory framework as `knowsAbout` so
 * search engines can associate the sector page with the statutes and
 * regulators that govern it.
 */
export function SectorServiceJsonLd({ slug }: { slug: string }) {
  const sector = sectors.find((s) => s.slug === slug);
  if (!sector) return null;

  const relevant = sector.relevantPractices
    .map((s) => practiceAreas.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${sector.name} — Legal Services`,
    description: sector.seoDescription,
    url: `${siteConfig.url}/sectors/${sector.slug}`,
    provider: {
      "@type": "LegalService",
      name: siteConfig.legalName,
      url: siteConfig.url,
      telephone: siteConfig.phone.primary,
      email: siteConfig.email.general,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.line1,
        addressLocality: siteConfig.address.line2,
        addressRegion: siteConfig.address.province,
        postalCode: siteConfig.address.postalCode,
        addressCountry: "ZA",
      },
    },
    areaServed: [
      { "@type": "City", name: "Pretoria" },
      { "@type": "Country", name: "South Africa" },
    ],
    serviceType: sector.name,
    category: "Legal Services",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Practice areas relevant to this sector",
      itemListElement: relevant.map((area) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: area.title,
          description: area.summary,
          url: `${siteConfig.url}/practice-areas/${area.slug}`,
        },
      })),
    },
    knowsAbout: sector.regulatoryFramework?.map((ref) => ref.statute) ?? [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
