import Link from "next/link";
import { SubtleReveal } from "@/components/site/reveal";
import { PrintButton } from "@/components/site/print-button";
import { cn } from "@/lib/utils";

/**
 * Reusable layout primitives for long-form legal pages (Privacy Notice,
 * PAIA Manual, Terms of Use). Keeps styling consistent across all three.
 */

export interface LegalSectionData {
  id: string;
  number?: string;
  heading: string;
  /** Renderable body content for the section. */
  children: React.ReactNode;
}

export function LegalLayout({
  sections,
  lastUpdated,
  intro,
}: {
  sections: LegalSectionData[];
  lastUpdated: string;
  intro?: React.ReactNode;
}) {
  return (
    <section className="relative bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Sticky TOC */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28">
              <p className="text-xs font-medium uppercase tracking-luxury text-brass mb-4">
                On this page
              </p>
              <nav aria-label="Table of contents">
                <ul className="space-y-2.5 border-l border-border">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={`#${s.id}`}
                        className="block border-l-2 border-transparent -ml-px pl-4 text-sm text-stone hover:text-forest hover:border-forest transition-colors"
                      >
                        {s.number && (
                          <span className="text-brass/70 mr-2 tabular-nums">{s.number}</span>
                        )}
                        {s.heading}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-8 rounded-lg border border-border bg-card p-4">
                <p className="text-xs text-stone/70 leading-relaxed">
                  <span className="block font-medium text-charcoal mb-1">Last updated</span>
                  {lastUpdated}
                </p>
              </div>
              <div className="mt-4" data-print-hidden>
                <PrintButton className="w-full justify-center" />
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-9">
            {intro && (
              <div className="mb-10 rounded-xl border border-brass/20 bg-brass/[0.04] p-5 md:p-6">
                {intro}
              </div>
            )}
            <div className="space-y-12 md:space-y-16">
              {sections.map((section, idx) => (
                <SubtleReveal key={section.id} delay={idx * 0.04}>
                  <LegalSection
                    id={section.id}
                    number={section.number}
                    heading={section.heading}
                  >
                    {section.children}
                  </LegalSection>
                </SubtleReveal>
              ))}
            </div>

            <div className="mt-16 lg:hidden">
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-xs text-stone/70 leading-relaxed">
                  <span className="block font-medium text-charcoal mb-1">Last updated</span>
                  {lastUpdated}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LegalSection({
  id,
  number,
  heading,
  children,
}: {
  id: string;
  number?: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <article id={id} className="scroll-mt-28">
      <header className="mb-4 md:mb-5">
        {number && (
          <span className="text-xs font-medium uppercase tracking-luxury text-brass">
            Section {number}
          </span>
        )}
        <h2 className="font-serif text-2xl md:text-3xl font-semibold leading-[1.15] text-charcoal mt-2 text-balance">
          {heading}
        </h2>
      </header>
      <div className="max-w-3xl text-stone leading-relaxed space-y-4 text-[15px] md:text-base">
        {children}
      </div>
    </article>
  );
}

export function LegalParagraph({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("leading-relaxed", className)}>{children}</p>;
}

export function LegalList({
  items,
  ordered = false,
}: {
  items: React.ReactNode[];
  ordered?: boolean;
}) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={cn(
        "space-y-2.5 pl-5",
        ordered ? "list-decimal" : "list-disc",
        "marker:text-brass/70"
      )}
    >
      {items.map((item, i) => (
        <li key={i} className="leading-relaxed">
          {item}
        </li>
      ))}
    </Tag>
  );
}

export function LegalSubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-serif text-lg md:text-xl font-semibold text-charcoal pt-2">
      {children}
    </h3>
  );
}
