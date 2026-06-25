"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "@/data/faqs";
import type { PracticeAreaFaq } from "@/data/practiceAreas";

interface FaqAccordionProps {
  items: (FaqItem | PracticeAreaFaq)[];
}

export function FAQAccordion({ items }: FaqAccordionProps) {
  return (
    <Accordion
      type="single"
      collapsible
      className="space-y-3"
    >
      {items.map((item, i) => (
        <AccordionItem
          key={i}
          value={`item-${i}`}
          className="border border-border rounded-xl bg-card px-5 md:px-6 overflow-hidden data-[state=open]:border-forest/30 data-[state=open]:shadow-sm transition-all"
        >
          <AccordionTrigger className="text-left font-serif text-base md:text-lg font-medium text-charcoal hover:no-underline hover:text-forest transition-colors py-5">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-sm md:text-base text-stone leading-relaxed pb-5">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

// Backwards-compatible alias for any code referencing the prior camelCase name.
export const FaqAccordion = FAQAccordion;
