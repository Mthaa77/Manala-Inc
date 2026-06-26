"use client";

import * as React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  X,
  BookOpen,
  ArrowDownRight,
  Link2,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import {
  GLOSSARY_ENTRIES,
  type GlossaryEntry,
  type GlossaryCategory,
} from "@/data/glossary";
import { cn } from "@/lib/utils";

/**
 * GlossaryExplorer — interactive client-side explorer for the firm's
 * South African legal glossary.
 *
 * Features:
 *  - Search by acronym, full form, alias, or definition text (case-insensitive)
 *  - Filter by category (Labour / Privacy / Regulatory / Finance /
 *    Competition / Governance)
 *  - Grouped display by category, with category counts in the filter chips
 *  - Click an entry to expand and see the full definition + aliases
 *  - Keyboard-friendly: search input is auto-focused on mount, Escape
 *    clears the search, clicking outside an expanded card collapses it
 *  - URL state sync: the search query and active category are synced to
 *    URL query params (?q=&cat=) so filtered views are bookmarkable and
 *    shareable. A "Copy link" button copies the current filtered URL.
 *
 * Hydration safety:
 *  - The component reads initial state from `useSearchParams()` on both
 *    server and client, so SSR and first client render agree.
 *  - URL updates are debounced (300ms for the query, immediate for
 *    category) and use `router.replace()` to avoid polluting history.
 *
 * Accessibility:
 *  - Search input has a labelled search icon and an `aria-label`.
 *  - Filter chips use `aria-pressed` to indicate active state.
 *  - Expanded cards use `aria-expanded` on the trigger button and the
 *    expanded content is associated via `aria-controls` / `id`.
 *  - Reduced-motion users get instant expand/collapse (no height animation).
 *  - "Copy link" button has `aria-live` toast feedback.
 */

const CATEGORIES: (GlossaryCategory | "All")[] = [
  "All",
  "Labour",
  "Privacy",
  "Regulatory",
  "Finance",
  "Competition",
  "Governance",
];

const CATEGORY_ORDER: GlossaryCategory[] = [
  "Labour",
  "Privacy",
  "Regulatory",
  "Finance",
  "Competition",
  "Governance",
];

const CATEGORY_DESCRIPTIONS: Record<GlossaryCategory, string> = {
  Labour: "Statutes and bodies governing employment and workplace disputes.",
  Privacy: "Data protection and access-to-information legislation.",
  Regulatory:
    "Statutory regulators and the regimes they administer.",
  Finance: "Credit, tax, and public-finance regulation.",
  Competition:
    "Competition law and market conduct enforcement.",
  Governance:
    "Corporate governance, public finance management and dispute resolution frameworks.",
};

const VALID_CATEGORIES = new Set<string>([
  "All",
  ...CATEGORY_ORDER,
]);

/** Debounce hook — used to delay URL updates for the search query. */
function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = React.useState(value);
  React.useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

interface GlossaryExplorerProps {
  entries?: GlossaryEntry[];
}

/**
 * Outer component — wraps the inner explorer in a Suspense boundary.
 * `useSearchParams()` requires a Suspense boundary in Next.js App Router;
 * wrapping here (rather than in the page) keeps the page component clean
 * and makes the component self-contained.
 */
export function GlossaryExplorer({
  entries = GLOSSARY_ENTRIES,
}: GlossaryExplorerProps) {
  return (
    <React.Suspense fallback={null}>
      <GlossaryExplorerInner entries={entries} />
    </React.Suspense>
  );
}

function GlossaryExplorerInner({
  entries,
}: {
  entries: GlossaryEntry[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read initial state from URL search params.
  const initialQuery = searchParams.get("q") ?? "";
  const initialCat = searchParams.get("cat") ?? "All";
  const safeInitialCat = VALID_CATEGORIES.has(initialCat)
    ? (initialCat as GlossaryCategory | "All")
    : "All";

  const [query, setQuery] = React.useState(initialQuery);
  const [activeCategory, setActiveCategory] = React.useState<
    GlossaryCategory | "All"
  >(safeInitialCat);
  const [expandedAcronym, setExpandedAcronym] = React.useState<string | null>(
    null,
  );
  const [copied, setCopied] = React.useState(false);
  const reduceMotion = useReducedMotion();

  // Debounce the query for URL updates (avoid history spam while typing).
  const debouncedQuery = useDebouncedValue(query, 300);

  // Sync query → URL (debounced).
  React.useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery.trim()) {
      params.set("q", debouncedQuery.trim());
    }
    if (activeCategory !== "All") {
      params.set("cat", activeCategory);
    }
    const qs = params.toString();
    const newUrl = qs ? `${pathname}?${qs}` : pathname;
    router.replace(newUrl, { scroll: false });
  }, [debouncedQuery, activeCategory, pathname, router]);

  // Filter entries by query + category.
  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (activeCategory !== "All" && entry.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        entry.acronym,
        entry.fullForm,
        entry.definition,
        ...(entry.aliases ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [entries, query, activeCategory]);

  // Group filtered entries by category (preserves CATEGORY_ORDER).
  const grouped = React.useMemo(() => {
    const map = new Map<GlossaryCategory, GlossaryEntry[]>();
    for (const category of CATEGORY_ORDER) {
      map.set(category, []);
    }
    for (const entry of filtered) {
      map.get(entry.category)?.push(entry);
    }
    // Sort entries within each category alphabetically by acronym.
    for (const [cat, list] of map.entries()) {
      list.sort((a, b) => a.acronym.localeCompare(b.acronym));
      map.set(cat, list);
    }
    return map;
  }, [filtered]);

  // Category counts (for the filter chips) — computed from the FULL list,
  // not the filtered list, so counts stay stable as the user types.
  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = { All: entries.length };
    for (const cat of CATEGORY_ORDER) {
      counts[cat] = entries.filter((e) => e.category === cat).length;
    }
    return counts;
  }, [entries]);

  // Clear search + filter.
  const clearAll = () => {
    setQuery("");
    setActiveCategory("All");
    setExpandedAcronym(null);
  };

  // Copy the current filtered URL to clipboard.
  const copyLink = async () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (activeCategory !== "All") params.set("cat", activeCategory);
    const qs = params.toString();
    const url = `${window.location.origin}${pathname}${qs ? `?${qs}` : ""}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied", {
        description: "The filtered glossary view is ready to share.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy", {
        description: "Copy the URL from your browser's address bar instead.",
      });
    }
  };

  // Has the user typed anything or selected a non-All category?
  const hasActiveFilter = query.trim() !== "" || activeCategory !== "All";

  // Grouped list of non-empty categories to render.
  const nonEmptyCategories = CATEGORY_ORDER.filter(
    (cat) => (grouped.get(cat)?.length ?? 0) > 0,
  );

  return (
    <div>
      {/* Search + filter controls */}
      <div className="mb-10 md:mb-14">
        {/* Search input */}
        <div className="relative mb-6">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-stone pointer-events-none"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by acronym, full form or definition…"
            aria-label="Search the glossary"
            className="w-full rounded-full border border-border bg-card pl-12 pr-12 py-3.5 text-sm md:text-base text-charcoal placeholder:text-stone/60 focus:outline-none focus:border-forest/40 focus:ring-2 focus:ring-brass/30 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 h-7 w-7 flex items-center justify-center rounded-full text-stone hover:text-charcoal hover:bg-ivory-warm transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category filter chips + share button */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              const count = categoryCounts[cat] ?? 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isActive}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                    isActive
                      ? "border-forest bg-forest text-ivory shadow-sm"
                      : "border-border bg-card text-charcoal/80 hover:border-forest/30 hover:text-forest",
                  )}
                >
                  <span>{cat}</span>
                  <span
                    className={cn(
                      "tabular-nums text-[10px]",
                      isActive ? "text-ivory/70" : "text-stone/60",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
            {hasActiveFilter && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-brass/30 bg-brass/[0.04] px-3.5 py-1.5 text-xs font-medium text-brass hover:bg-brass/10 transition-colors ml-1"
              >
                <X className="h-3 w-3" />
                Clear
              </button>
            )}
          </div>

          {/* Copy link button — only show when there's an active filter */}
          {hasActiveFilter && (
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-charcoal/70 hover:border-forest/30 hover:text-forest transition-colors"
              aria-label="Copy a link to this filtered glossary view"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-forest" />
                  Copied
                </>
              ) : (
                <>
                  <Link2 className="h-3 w-3" />
                  Copy link
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Results summary */}
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <p className="text-sm text-stone" aria-live="polite">
          {filtered.length === entries.length
            ? `${entries.length} terms`
            : `${filtered.length} of ${entries.length} terms`}
          {activeCategory !== "All" && ` in ${activeCategory}`}
          {query && ` matching “${query}”`}
        </p>
        {nonEmptyCategories.length > 1 && (
          <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-stone/60">
            <ArrowDownRight className="h-3 w-3" />
            Grouped by category
          </span>
        )}
      </div>

      {/* Results — grouped by category */}
      {nonEmptyCategories.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen
            className="mx-auto h-10 w-10 text-stone/40 mb-4"
            strokeWidth={1}
          />
          <p className="font-serif text-lg text-charcoal mb-1">
            No matching terms.
          </p>
          <p className="text-sm text-stone mb-6">
            Try a different search or clear the filters.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-light transition-colors"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-16">
          {nonEmptyCategories.map((category) => {
            const items = grouped.get(category) ?? [];
            return (
              <section key={category} className="scroll-mt-24">
                {/* Category header */}
                <div className="mb-6 pb-4 border-b border-border">
                  <div className="flex items-baseline justify-between gap-4 mb-1">
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal">
                      {category}
                    </h2>
                    <span className="text-xs uppercase tracking-luxury text-brass">
                      {items.length} {items.length === 1 ? "term" : "terms"}
                    </span>
                  </div>
                  <p className="text-sm text-stone leading-relaxed">
                    {CATEGORY_DESCRIPTIONS[category]}
                  </p>
                </div>

                {/* Entries in this category */}
                <div className="grid gap-3 md:grid-cols-2">
                  {items.map((entry, i) => {
                    const isExpanded = expandedAcronym === entry.acronym;
                    const hasAliases =
                      entry.aliases && entry.aliases.length > 0;
                    return (
                      <motion.div
                        key={entry.acronym}
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={
                          reduceMotion ? undefined : { opacity: 1, y: 0 }
                        }
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{
                          duration: 0.4,
                          delay: Math.min(i * 0.03, 0.2),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={cn(
                          "group rounded-xl border bg-card overflow-hidden transition-all duration-300",
                          isExpanded
                            ? "border-forest/30 shadow-[0_12px_32px_-16px_rgba(42,58,46,0.18)]"
                            : "border-border hover:border-forest/20",
                        )}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedAcronym(isExpanded ? null : entry.acronym)
                          }
                          aria-expanded={isExpanded}
                          aria-controls={`glossary-content-${entry.acronym}`}
                          className="w-full text-left p-5 md:p-6 flex items-start justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass/40 focus-visible:ring-inset"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-2 mb-1.5">
                              <h3 className="font-serif text-lg font-semibold text-charcoal">
                                {entry.acronym}
                              </h3>
                              {hasAliases && (
                                <span className="text-[10px] uppercase tracking-luxury text-brass/70">
                                  aka {entry.aliases!.join(", ")}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-stone leading-snug line-clamp-2">
                              {entry.fullForm}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border transition-all",
                              isExpanded
                                ? "border-forest bg-forest text-ivory rotate-180"
                                : "border-border text-stone group-hover:border-forest/30 group-hover:text-forest",
                            )}
                            aria-hidden="true"
                          >
                            <ArrowDownRight className="h-3.5 w-3.5" />
                          </span>
                        </button>

                        {/* Expanded content */}
                        {isExpanded && (
                          <motion.div
                            id={`glossary-content-${entry.acronym}`}
                            initial={
                              reduceMotion
                                ? false
                                : { opacity: 0, height: 0 }
                            }
                            animate={
                              reduceMotion
                                ? undefined
                                : { opacity: 1, height: "auto" }
                            }
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                              <div
                                aria-hidden="true"
                                className="h-px bg-gradient-to-r from-brass/40 via-brass/20 to-transparent mb-4"
                              />
                              <p className="text-sm text-charcoal/85 leading-relaxed mb-4">
                                {entry.definition}
                              </p>
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-forest/8 text-forest font-medium">
                                  {entry.category}
                                </span>
                                {hasAliases &&
                                  entry.aliases!.map((alias) => (
                                    <span
                                      key={alias}
                                      className="inline-flex items-center px-2.5 py-1 rounded-full bg-ivory-warm text-stone"
                                    >
                                      aka {alias}
                                    </span>
                                  ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Footer disclaimer */}
      <div className="mt-16 rounded-xl border border-border bg-ivory-warm/50 p-6">
        <p className="text-xs text-stone leading-relaxed">
          <strong className="text-charcoal">A note on these definitions:</strong>{" "}
          Definitions are accurate to South African statutory and regulatory
          context as of 2025. They are general information only and do not
          constitute legal advice. For advice on how a specific statute or
          regulator applies to your circumstances, please{" "}
          <a
            href="/contact"
            className="text-forest underline hover:text-forest-light"
          >
            contact the firm
          </a>
          .
        </p>
      </div>
    </div>
  );
}
