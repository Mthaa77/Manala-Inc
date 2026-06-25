"use client";

import { Fragment, useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { toast } from "sonner";
import {
  Scale,
  Gavel,
  Landmark,
  FileSearch,
  ShieldCheck,
  Building2,
  Layers,
  RotateCcw,
  Check,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  practiceAreas,
  type PracticeArea,
} from "@/data/practiceAreas";
import {
  SubtleReveal,
  AnimatedSectionHeading,
} from "@/components/site/reveal";
import { CtaButton } from "@/components/site/cta-button";

const iconMap = {
  scale: Scale,
  gavel: Gavel,
  landmark: Landmark,
  fileSearch: FileSearch,
  shieldCheck: ShieldCheck,
  building: Building2,
} as const;

const MAX_SELECTIONS = 3;
const TOP_N = 3;

/** Row definitions, in display order. */
const ROWS = [
  "header",
  "summary",
  "whoItsFor",
  "commonMatters",
  "approach",
  "faqs",
  "relatedInsights",
  "footer",
] as const;

type RowKey = (typeof ROWS)[number];

const ROW_LABELS: Record<RowKey, string> = {
  header: "Practice area",
  summary: "Summary",
  whoItsFor: "Who it's for",
  commonMatters: "Common matters",
  approach: "Our approach",
  faqs: "Typical FAQs",
  relatedInsights: "Related insights",
  footer: "",
};

export function PracticeAreaComparison() {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(() =>
    practiceAreas.slice(0, 2).map((p) => p.slug)
  );

  const toggleSlug = useCallback((slug: string) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      if (prev.length >= MAX_SELECTIONS) {
        toast("Compare up to 3 areas at a time", {
          description: "Remove a selected area to add another.",
        });
        return prev;
      }
      return [...prev, slug];
    });
  }, []);

  const reset = useCallback(() => setSelectedSlugs([]), []);

  const selectedAreas: PracticeArea[] = selectedSlugs
    .map((slug) => practiceAreas.find((p) => p.slug === slug))
    .filter((p): p is PracticeArea => Boolean(p));

  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSectionHeading
          eyebrow="Interactive"
          title="Compare Practice Areas"
          description="Select two or three practice areas to see how they differ side by side — who they serve, the matters they cover, and the approach each takes."
          className="mb-10 max-w-3xl"
        />

        {/* Selection chips */}
        <SubtleReveal delay={0.1} className="mb-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div
              role="group"
              aria-label="Practice areas to compare"
              className="flex flex-wrap items-center gap-2.5"
            >
              {practiceAreas.map((area) => {
                const Icon = iconMap[area.icon];
                const isSelected = selectedSlugs.includes(area.slug);
                return (
                  <button
                    key={area.slug}
                    type="button"
                    onClick={() => toggleSlug(area.slug)}
                    aria-pressed={isSelected}
                    aria-label={`${isSelected ? "Remove" : "Add"} ${area.title} ${isSelected ? "from" : "to"} comparison`}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory",
                      isSelected
                        ? "bg-forest text-ivory border-forest shadow-sm"
                        : "bg-card border-border text-charcoal hover:border-forest/40"
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                    {area.shortTitle}
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 opacity-90" strokeWidth={2.5} />
                    )}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={reset}
              disabled={selectedSlugs.length === 0}
              className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-stone hover:text-forest transition-colors disabled:opacity-40 disabled:hover:text-stone"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              Reset
            </button>
          </div>
          <p className="mt-3 text-xs text-stone">
            Compare up to {MAX_SELECTIONS} areas at a time · {selectedAreas.length} selected
          </p>
        </SubtleReveal>

        {selectedAreas.length === 0 ? (
          <EmptyState />
        ) : (
          <ComparisonTable areas={selectedAreas} />
        )}
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <SubtleReveal delay={0.1}>
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-forest/8 text-forest">
          <Layers className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <p className="font-serif text-lg md:text-xl text-charcoal mb-1.5">
          Select two or three practice areas above
        </p>
        <p className="text-sm text-stone max-w-md leading-relaxed">
          Choose areas from the chips above to compare them side by side — who they serve, the matters they cover, and the approach each takes.
        </p>
      </div>
    </SubtleReveal>
  );
}

function ComparisonTable({ areas }: { areas: PracticeArea[] }) {
  const reduce = useReducedMotion();
  const gridTemplate = `minmax(11rem, 12rem) repeat(${areas.length}, minmax(17.5rem, 1fr))`;

  return (
    <div className="relative">
      {/* right-edge scroll hint shadow (mobile only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 bottom-0 z-20 w-10 bg-gradient-to-l from-ivory via-ivory/80 to-transparent lg:hidden"
      />

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <div
          className="grid min-w-fit"
          style={{ gridTemplateColumns: gridTemplate }}
        >
          {ROWS.map((rowKey, rowIdx) => {
            const isHeader = rowKey === "header";
            const isFooter = rowKey === "footer";
            const isLastRow = rowIdx === ROWS.length - 1;

            return (
              <Fragment key={rowKey}>
                {/* Label cell (sticky on desktop) */}
                <LabelCell
                  rowKey={rowKey}
                  isHeader={isHeader}
                  isFooter={isFooter}
                  isLastRow={isLastRow}
                />

                {/* Area cells */}
                {areas.map((area, colIdx) => (
                  <AreaCell
                    key={area.slug}
                    area={area}
                    rowKey={rowKey}
                    colIdx={colIdx}
                    isHeader={isHeader}
                    isFooter={isFooter}
                    isLastRow={isLastRow}
                    reduce={reduce}
                  />
                ))}
              </Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function LabelCell({
  rowKey,
  isHeader,
  isFooter,
  isLastRow,
}: {
  rowKey: RowKey;
  isHeader: boolean;
  isFooter: boolean;
  isLastRow: boolean;
}) {
  return (
    <div
      className={cn(
        "lg:sticky lg:left-0 lg:z-10 lg:shadow-[8px_0_12px_-8px_rgba(28,27,25,0.12)]",
        "border-r border-border bg-ivory px-4 py-4",
        !isLastRow && "border-b border-border",
        isHeader && "bg-forest/[0.03]"
      )}
    >
      {isFooter ? (
        <span className="sr-only">Actions</span>
      ) : (
        <span
          className={cn(
            "text-sm font-medium text-charcoal",
            isHeader && "text-xs uppercase tracking-luxury text-brass"
          )}
        >
          {ROW_LABELS[rowKey]}
        </span>
      )}
    </div>
  );
}

function AreaCell({
  area,
  rowKey,
  colIdx,
  isHeader,
  isFooter,
  isLastRow,
  reduce,
}: {
  area: PracticeArea;
  rowKey: RowKey;
  colIdx: number;
  isHeader: boolean;
  isFooter: boolean;
  isLastRow: boolean;
  reduce: boolean | null;
}) {
  const content = renderCellContent(rowKey, area);

  const classes = cn(
    "border-border px-4 py-4",
    colIdx > 0 && "border-l border-border",
    !isLastRow && "border-b border-border",
    isHeader && "bg-ivory-warm/30",
    isFooter && "bg-ivory-warm/20"
  );

  // Stagger entrance by column index so columns fade in left-to-right.
  const delay = colIdx * 0.1 + (isHeader ? 0 : 0.05);

  if (reduce) {
    return <div className={classes}>{content}</div>;
  }

  return (
    <motion.div
      className={classes}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.div>
  );
}

function renderCellContent(rowKey: RowKey, area: PracticeArea) {
  switch (rowKey) {
    case "header":
      return <HeaderCell area={area} />;
    case "summary":
      return <SummaryCell area={area} />;
    case "whoItsFor":
      return <WhoItsForCell area={area} />;
    case "commonMatters":
      return <CommonMattersCell area={area} />;
    case "approach":
      return <ApproachCell area={area} />;
    case "faqs":
      return <FaqsCell area={area} />;
    case "relatedInsights":
      return <RelatedInsightsCell area={area} />;
    case "footer":
      return <FooterCell area={area} />;
    default:
      return null;
  }
}

function HeaderCell({ area }: { area: PracticeArea }) {
  const Icon = iconMap[area.icon];
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-forest/8 text-forest">
        <Icon className="h-5 w-5" strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-lg font-semibold text-charcoal leading-tight">
        {area.title}
      </h3>
      <p className="text-xs text-brass leading-snug">{area.tagline}</p>
    </div>
  );
}

function SummaryCell({ area }: { area: PracticeArea }) {
  return (
    <p className="text-sm text-stone leading-relaxed">{area.summary}</p>
  );
}

function WhoItsForCell({ area }: { area: PracticeArea }) {
  const items = area.whoItsFor.slice(0, TOP_N);
  const more = area.whoItsFor.length - items.length;
  return (
    <ul className="space-y-1.5">
      {items.map((w, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-charcoal">
          <span
            aria-hidden="true"
            className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-forest/50"
          />
          <span className="leading-snug">{w}</span>
        </li>
      ))}
      {more > 0 && (
        <li className="pl-4 text-xs italic text-stone">+{more} more</li>
      )}
    </ul>
  );
}

function CommonMattersCell({ area }: { area: PracticeArea }) {
  const items = area.commonMatters.slice(0, TOP_N);
  const more = area.commonMatters.length - items.length;
  return (
    <ul className="space-y-1.5">
      {items.map((m, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-charcoal">
          <span
            aria-hidden="true"
            className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-brass/70"
          />
          <span className="leading-snug">{m.title}</span>
        </li>
      ))}
      {more > 0 && (
        <li className="pl-4 text-xs italic text-stone">+{more} more</li>
      )}
    </ul>
  );
}

function ApproachCell({ area }: { area: PracticeArea }) {
  return (
    <ol className="space-y-1.5">
      {area.approach.map((step, i) => (
        <li
          key={i}
          className="flex items-start gap-2.5 text-sm text-charcoal"
        >
          <span className="mt-0.5 font-serif text-xs font-semibold tabular-nums text-brass">
            {step.step}
          </span>
          <span className="leading-snug">{step.title}</span>
        </li>
      ))}
    </ol>
  );
}

function FaqsCell({ area }: { area: PracticeArea }) {
  const count = area.faqs.length;
  const first = area.faqs[0];
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium text-charcoal">
        {count} {count === 1 ? "question" : "questions"}
      </p>
      {first && (
        <p className="text-xs italic leading-relaxed text-stone">
          &ldquo;{first.question}&rdquo;
        </p>
      )}
    </div>
  );
}

function RelatedInsightsCell({ area }: { area: PracticeArea }) {
  const count = area.relatedInsights.length;
  if (count === 0) {
    return <p className="text-sm italic text-stone">No insights linked yet</p>;
  }
  const firstSlug = area.relatedInsights[0];
  return (
    <div className="space-y-1.5">
      <p className="text-sm text-charcoal">
        {count} {count === 1 ? "insight" : "insights"}
      </p>
      <Link
        href={`/insights/${firstSlug}`}
        className="inline-flex items-center gap-1 text-xs font-medium text-forest transition-colors hover:text-forest-light"
      >
        View insights
        <ArrowRight className="h-3 w-3" />
      </Link>
    </div>
  );
}

function FooterCell({ area }: { area: PracticeArea }) {
  return (
    <CtaButton
      href={`/practice-areas/${area.slug}`}
      variant="ghost"
      size="sm"
      withArrow
    >
      View full area
    </CtaButton>
  );
}
