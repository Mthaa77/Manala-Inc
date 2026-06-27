"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X, SearchX } from "lucide-react";
import { FAQAccordion } from "@/components/site/faq-accordion";
import { FAQ_TOPICS, type FaqItem, type FaqTopic } from "@/data/faqs";
import { cn } from "@/lib/utils";

interface FaqSearchProps {
  faqs: FaqItem[];
  /**
   * Optional placeholder text for the search input.
   */
  placeholder?: string;
}

const ALL_TOPICS = "All topics";

/**
 * Derives the list of topics that have at least one FAQ in `faqs`,
 * preserving the canonical display order defined in `FAQ_TOPICS`.
 *
 * Exported so parent pages can render their own topic navigation or
 * table-of-contents (e.g. an anchor list above the FAQ section) without
 * re-deriving the order or filtering logic.
 */
export function getAvailableFaqTopics(faqs: FaqItem[]): FaqTopic[] {
  const used = new Set<FaqTopic>();
  for (const faq of faqs) {
    if (faq.topic) used.add(faq.topic);
  }
  return FAQ_TOPICS.filter((t) => used.has(t));
}

/**
 * Highlights occurrences of `query` (case-insensitive) inside `text` using
 * `<mark>` elements styled with the brand brass token. Returns the original
 * text unchanged when the query is empty or no match is found.
 */
function highlightMatch(text: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return text;

  // Escape regex special characters in the query.
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(regex);

  // If no split occurred, return original text (no match in this string).
  if (parts.length === 1) return text;

  return parts.map((part, i) => {
    const isMatch = part.toLowerCase() === q.toLowerCase();
    return isMatch ? (
      <mark key={i} className="bg-brass/30 text-charcoal rounded px-1">
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    );
  });
}

export function FaqSearch({
  faqs,
  placeholder = "Search questions…",
}: FaqSearchProps) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string>(ALL_TOPICS);

  // Available topics depend on the FAQs passed in — only render a chip for
  // a topic if at least one FAQ in the current set carries that topic.
  const availableTopics = useMemo(() => getAvailableFaqTopics(faqs), [faqs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((faq) => {
      if (topic !== ALL_TOPICS && faq.topic !== topic) {
        return false;
      }
      if (!q) return true;
      const haystack = `${faq.question} ${faq.answer}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [faqs, query, topic]);

  // Decorate questions with highlighted search terms for visual feedback.
  const decorated = useMemo(
    () =>
      filtered.map((faq) => ({
        question: highlightMatch(faq.question, query),
        answer: faq.answer,
      })),
    [filtered, query]
  );

  const hasQuery = query.trim().length > 0;
  const hasActiveFilter = hasQuery || topic !== ALL_TOPICS;

  const handleClear = () => {
    setQuery("");
    setTopic(ALL_TOPICS);
  };

  return (
    <div>
      {/* Search input */}
      <div className="relative mb-6 max-w-2xl mx-auto">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-stone"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label="Search frequently asked questions"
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

      {/* Topic chips — only render when more than one topic is present.
          A single-topic FAQ set has no filtering value to surface. */}
      {availableTopics.length > 1 && (
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-6 max-w-3xl mx-auto"
          role="group"
          aria-label="Filter questions by topic"
        >
          <motion.button
            type="button"
            layout={reduce ? false : true}
            onClick={() => setTopic(ALL_TOPICS)}
            aria-pressed={topic === ALL_TOPICS}
            className={cn(
              "inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300",
              topic === ALL_TOPICS
                ? "bg-forest text-ivory border-forest"
                : "bg-card border-border text-charcoal hover:border-forest/40"
            )}
          >
            {ALL_TOPICS}
          </motion.button>
          {availableTopics.map((t) => {
            const selected = topic === t;
            return (
              <motion.button
                key={t}
                type="button"
                layout={reduce ? false : true}
                onClick={() => setTopic(t)}
                aria-pressed={selected}
                className={cn(
                  "inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300",
                  selected
                    ? "bg-forest text-ivory border-forest"
                    : "bg-card border-border text-charcoal hover:border-forest/40"
                )}
              >
                {t}
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Result count + clear (only shown when filtering) */}
      {hasActiveFilter && (
        <div className="flex items-center justify-center gap-4 mb-6">
          <p className="text-sm text-stone">
            Showing{" "}
            <span className="font-medium text-charcoal">{filtered.length}</span>{" "}
            of <span className="font-medium text-charcoal">{faqs.length}</span>{" "}
            questions
          </p>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 text-sm text-stone hover:text-forest transition-colors"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {filtered.length > 0 ? (
          <motion.div
            key="results"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <FAQAccordion items={decorated} />
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center text-center py-16 md:py-20 px-6 rounded-2xl border border-dashed border-border bg-ivory-warm/40"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory border border-border text-stone mb-5">
              <SearchX className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-2">
              No questions match your search.
            </h3>
            <p className="text-sm md:text-base text-stone leading-relaxed max-w-md mb-6">
              Try a different term or contact us directly — we&apos;ll be glad
              to help.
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
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-charcoal hover:border-forest/40 transition-colors"
              >
                Contact us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
