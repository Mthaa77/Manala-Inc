import { siteConfig } from "@/data/siteConfig";
import { practiceAreas } from "@/data/practiceAreas";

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
