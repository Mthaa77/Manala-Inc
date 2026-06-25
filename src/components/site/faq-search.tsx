"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X, SearchX } from "lucide-react";
import { FAQAccordion } from "@/components/site/faq-accordion";
import type { FaqItem } from "@/data/faqs";
import { cn } from "@/lib/utils";

interface FaqSearchProps {
  faqs: FaqItem[];
  /**
   * Optional placeholder text for the search input.
   */
  placeholder?: string;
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter((faq) => {
      const haystack = `${faq.question} ${faq.answer}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [faqs, query]);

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

  return (
    <div>
      {/* Search input */}
      <div className="relative mb-8 max-w-2xl mx-auto">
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

      {/* Result count (only shown when filtering) */}
      {hasQuery && filtered.length > 0 && (
        <p className="text-center text-sm text-stone mb-6">
          Showing{" "}
          <span className="font-medium text-charcoal">{filtered.length}</span>{" "}
          of <span className="font-medium text-charcoal">{faqs.length}</span>{" "}
          questions
        </p>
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
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-forest text-ivory px-5 py-2.5 text-sm font-medium hover:bg-forest-light transition-colors"
            >
              Contact us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
