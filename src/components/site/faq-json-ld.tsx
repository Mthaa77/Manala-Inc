import { Fragment } from "react";

/**
 * Shape accepted by FAQJsonLd. Intentionally narrower than `FaqItem` (which
 * also carries a `topic` field) so the same component can be reused for
 * practice-area FAQs (`PracticeAreaFaq`) without coupling to a specific
 * data source.
 */
interface FAQJsonLdProps {
  faqs: { question: string; answer: string }[];
}

/**
 * FAQJsonLd
 * ---------
 * Server component that serialises a list of FAQ entries as a
 * schema.org `FAQPage` JSON-LD block. Google Search may surface these as
 * "Rich Results" (expandable FAQ entries directly in search results) when
 * the page exposes valid FAQPage structured data and the visible content
 * matches the schema.
 *
 * Rendering rules:
 * - Renders nothing when `faqs` is empty (avoids emitting an empty
 *   `mainEntity` array, which Google's validator flags as a warning).
 * - Uses a stable React `key` on the `<script>` element so multiple
 *   JSON-LD blocks can coexist as siblings without React 19 key warnings.
 * - Wraps the script in a `<Fragment>` so the component can be dropped
 *   anywhere a ReactNode is expected (page top, section body, etc.).
 *
 * @see https://schema.org/FAQPage
 * @see https://developers.google.com/search/docs/appearance/structured-data/faqpage
 */
export function FAQJsonLd({ faqs }: FAQJsonLdProps) {
  if (!faqs || faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <Fragment>
      <script
        key="faq-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Fragment>
  );
}
