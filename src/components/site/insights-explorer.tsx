"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X, SearchX } from "lucide-react";
import { InsightCard } from "@/components/site/insight-card";
import { CtaButton } from "@/components/site/cta-button";
import type { Insight } from "@/data/insights";
import { practiceAreas } from "@/data/practiceAreas";
import { cn } from "@/lib/utils";

interface InsightsExplorerProps {
  insights: Insight[];
  /**
   * Optional hint rendered above the search/filter UI. Useful for surfacing
   * search affordance to first-time visitors.
   */
  hint?: string;
}

const ALL_CATEGORY = "All";
const ALL_PRACTICE_AREA = "all";

export function InsightsExplorer({ insights, hint }: InsightsExplorerProps) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(ALL_CATEGORY);
  const [practiceArea, setPracticeArea] = useState<string>(ALL_PRACTICE_AREA);

  // Derive unique categories preserving first-seen order from the data.
  const categories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const insight of insights) {
      if (!seen.has(insight.category)) {
        seen.add(insight.category);
        list.push(insight.category);
      }
    }
    return list;
  }, [insights]);

  // Derive practice areas that actually have at least one linked insight,
  // preserving the canonical order defined in practiceAreas.ts.
  const availablePracticeAreas = useMemo(() => {
    const usedSlugs = new Set<string>();
    for (const insight of insights) {
      if (insight.practiceArea) {
        usedSlugs.add(insight.practiceArea);
      }
    }
    return practiceAreas.filter((p) => usedSlugs.has(p.slug));
  }, [insights]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return insights.filter((insight) => {
      if (category !== ALL_CATEGORY && insight.category !== category) {
        return false;
      }
      if (
        practiceArea !== ALL_PRACTICE_AREA &&
        insight.practiceArea !== practiceArea
      ) {
        return false;
      }
      if (!q) return true;
      // Search across title, excerpt, category, author, and full content.
      const haystack = [
        insight.title,
        insight.excerpt,
        insight.category,
        insight.author,
        ...(insight.content ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [insights, query, category, practiceArea]);

  const hasQuery = query.trim().length > 0;
  const hasActiveFilter =
    hasQuery ||
    category !== ALL_CATEGORY ||
    practiceArea !== ALL_PRACTICE_AREA;

  const handleClear = () => {
    setQuery("");
    setCategory(ALL_CATEGORY);
    setPracticeArea(ALL_PRACTICE_AREA);
  };

  return (
    <div>
      {/* Hint text */}
      {hint && (
        <p className="mb-6 text-sm md:text-base text-stone leading-relaxed text-pretty max-w-2xl">
          {hint}
        </p>
      )}

      {/* Search input */}
      <div className="relative mb-6 max-w-2xl">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-stone"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by keyword, topic, or author…"
          aria-label="Search insights"
          className={cn(
            "h-12 w-full rounded-full border border-border bg-card pl-12 pr-12 text-base text-charcoal",
            "placeholder:text-stone/70 outline-none transition-colors",
            "focus:border-forest focus:ring-2 focus:ring-brass/30",
            "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-cancel-button]:hidden"
          )}
        />
        {hasQuery && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full text-stone hover:bg-ivory-warm hover:text-charcoal transition-colors"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <motion.button
          type="button"
          layout={reduce ? false : true}
          onClick={() => setCategory(ALL_CATEGORY)}
          aria-pressed={category === ALL_CATEGORY}
          className={cn(
            "inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300",
            category === ALL_CATEGORY
              ? "bg-forest text-ivory border-forest"
              : "bg-card border-border text-charcoal hover:border-forest/40"
          )}
        >
          {ALL_CATEGORY}
        </motion.button>
        {categories.map((cat) => {
          const selected = category === cat;
          return (
            <motion.button
              key={cat}
              type="button"
              layout={reduce ? false : true}
              onClick={() => setCategory(cat)}
              aria-pressed={selected}
              className={cn(
                "inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300",
                selected
                  ? "bg-forest text-ivory border-forest"
                  : "bg-card border-border text-charcoal hover:border-forest/40"
              )}
            >
              {cat}
            </motion.button>
          );
        })}
      </div>

      {/* Practice area chips — only rendered when at least one insight
          is linked to a practice area. */}
      {availablePracticeAreas.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs uppercase tracking-[0.16em] text-stone/80 font-medium mr-1">
            Practice area
          </span>
          <motion.button
            type="button"
            layout={reduce ? false : true}
            onClick={() => setPracticeArea(ALL_PRACTICE_AREA)}
            aria-pressed={practiceArea === ALL_PRACTICE_AREA}
            className={cn(
              "inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300",
              practiceArea === ALL_PRACTICE_AREA
                ? "bg-forest text-ivory border-forest"
                : "bg-card border-border text-charcoal hover:border-forest/40"
            )}
          >
            All practice areas
          </motion.button>
          {availablePracticeAreas.map((area) => {
            const selected = practiceArea === area.slug;
            return (
              <motion.button
                key={area.slug}
                type="button"
                layout={reduce ? false : true}
                onClick={() => setPracticeArea(area.slug)}
                aria-pressed={selected}
                className={cn(
                  "inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300",
                  selected
                    ? "bg-forest text-ivory border-forest"
                    : "bg-card border-border text-charcoal hover:border-forest/40"
                )}
              >
                {area.shortTitle}
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Result count */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <p className="text-sm text-stone">
          Showing{" "}
          <span className="font-medium text-charcoal">{filtered.length}</span>{" "}
          of{" "}
          <span className="font-medium text-charcoal">{insights.length}</span>{" "}
          insights
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 text-sm text-stone hover:text-forest transition-colors"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>

      {/* Results grid */}
      {filtered.length > 0 ? (
        <motion.div
          layout={reduce ? false : true}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((insight, i) => (
              <motion.div
                key={insight.slug}
                layout={reduce ? false : true}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <InsightCard insight={insight} index={Math.min(i, 4)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <AnimatePresence>
          <motion.div
            key="empty"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center justify-center text-center py-16 md:py-20 px-6 rounded-2xl border border-dashed border-border bg-ivory-warm/40"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory border border-border text-stone mb-5">
              <SearchX className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-2">
              No insights match your search.
            </h3>
            <p className="text-sm md:text-base text-stone leading-relaxed max-w-md mb-6">
              Try a different keyword or category. If you can&apos;t find what
              you&apos;re looking for, we&apos;re happy to help directly.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 rounded-full bg-forest text-ivory px-5 py-2.5 text-sm font-medium hover:bg-forest-light transition-colors"
              >
                <X className="h-4 w-4" />
                Clear filters
              </button>
              <CtaButton href="/contact" variant="ghost">
                Contact us
              </CtaButton>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
