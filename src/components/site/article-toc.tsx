"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArticleTocProps {
  /** The article paragraphs — used to synthesize short TOC labels */
  paragraphs: string[];
  /** Optional override labels per index — if provided, used instead of synthesized labels */
  labels?: string[];
  /** Optional reading-time string (e.g. "6 min read") rendered as a small badge */
  readingTime?: string;
  className?: string;
}

const MAX_ENTRIES = 6;
const MIN_PARAGRAPH_LENGTH = 30;
const MAX_LABEL_LENGTH = 40;

/**
 * Leading articles / conjunctions stripped when synthesising a label.
 * Only stripped from the *first* token of the synthesised label.
 */
const LEADING_NOISE_WORDS = new Set<string>([
  "the",
  "a",
  "an",
  "and",
  "or",
  "but",
  "for",
  "nor",
  "yet",
  "so",
]);

/**
 * Strip very light trailing punctuation from a token (used both when
 * checking against the noise-word list and when cleaning up the final
 * label).
 */
function stripTrailingPunct(token: string): string {
  return token.replace(/[.,;:!?"'’‘()]+$/g, "");
}

function stripLeadingPunct(token: string): string {
  return token.replace(/^[“‘"']+/, "");
}

/**
 * Synthesise a short TOC label from a paragraph. Returns null if the
 * paragraph should be skipped (too short, or is the disclaimer).
 */
function synthesizeLabel(paragraph: string): string | null {
  if (paragraph.length < MIN_PARAGRAPH_LENGTH) return null;
  if (
    paragraph.toLowerCase().includes("does not constitute legal advice")
  ) {
    return null;
  }

  // Take the first sentence-ish chunk. Split on sentence terminators
  // (followed by whitespace) and em-dashes.
  const firstChunk =
    paragraph.split(/(?<=[.;])\s+|\s—\s|—/)[0] ?? paragraph;

  const words = firstChunk.split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  // Take first 6-8 words. Use 8 if the chunk is reasonably long,
  // 6 if it is short — gives slightly tighter labels for short intros.
  const targetWordCount = words.length >= 8 ? 8 : 6;
  let taken = words.slice(0, targetWordCount);

  // Strip leading articles / conjunctions (only the first token).
  while (taken.length > 0) {
    const first = taken[0];
    const cleaned = stripLeadingPunct(first).toLowerCase();
    const noiseKey = stripTrailingPunct(cleaned);
    if (LEADING_NOISE_WORDS.has(noiseKey)) {
      taken.shift();
    } else {
      break;
    }
  }

  if (taken.length === 0) return null;

  let label = taken.join(" ").trim();
  // Strip trailing punctuation that survived the slice.
  label = stripTrailingPunct(label);

  // Re-capitalize the first letter — stripping a leading article often
  // leaves the label starting with a lowercase word, which reads oddly
  // in a TOC. This is a presentation concern only; the original
  // paragraph is unchanged.
  if (label.length > 0) {
    label = label.charAt(0).toUpperCase() + label.slice(1);
  }

  // Add ellipsis if the original paragraph had more words than we took.
  const hadMore = words.length > targetWordCount;
  if (hadMore && !label.endsWith("…")) {
    label += "…";
  }

  // Cap at ~40 characters. If truncating, end with an ellipsis.
  if (label.length > MAX_LABEL_LENGTH) {
    // Try to break on a word boundary near the limit.
    const sliced = label.slice(0, MAX_LABEL_LENGTH - 1);
    const lastSpace = sliced.lastIndexOf(" ");
    const trimmed =
      lastSpace > Math.floor(MAX_LABEL_LENGTH * 0.6)
        ? sliced.slice(0, lastSpace)
        : sliced;
    label = stripTrailingPunct(trimmed) + "…";
  }

  return label || null;
}

interface TocEntry {
  /** Index in the original paragraphs array — used for the DOM id `paragraph-{i}` */
  paragraphIndex: number;
  label: string;
}

/**
 * Build the list of TOC entries from the paragraphs (and optional
 * explicit label overrides). Filters out the disclaimer and too-short
 * paragraphs, and caps the result at MAX_ENTRIES.
 */
function buildEntries(paragraphs: string[], labels?: string[]): TocEntry[] {
  const entries: TocEntry[] = [];
  for (let i = 0; i < paragraphs.length; i++) {
    if (entries.length >= MAX_ENTRIES) break;
    const para = paragraphs[i];

    // Always skip the disclaimer paragraph, even if an explicit label
    // override was provided for it.
    if (para.toLowerCase().includes("does not constitute legal advice")) {
      continue;
    }
    if (para.length < MIN_PARAGRAPH_LENGTH) continue;

    let label: string | null = null;
    if (labels && i < labels.length && labels[i]) {
      label = labels[i];
    } else {
      label = synthesizeLabel(para);
    }
    if (!label) continue;

    entries.push({ paragraphIndex: i, label });
  }
  return entries;
}

/**
 * ArticleToc — a sticky table-of-contents for long-form insight articles.
 *
 * - Synthesises short labels from each paragraph (or uses provided labels).
 * - Skips the disclaimer paragraph and too-short paragraphs.
 * - Caps at 6 entries.
 * - Tracks the active section via IntersectionObserver (rootMargin
 *   `0px 0px -70% 0px` so the active section is the one whose top has
 *   crossed ~30% from the top of the viewport).
 * - Smooth-scrolls on click (reduced-motion aware).
 * - Hidden on mobile by default (the parent `<aside>` controls visibility).
 */
export function ArticleToc({
  paragraphs,
  labels,
  readingTime,
  className,
}: ArticleTocProps) {
  const reduce = useReducedMotion();
  const entries = useMemo(
    () => buildEntries(paragraphs, labels),
    [paragraphs, labels]
  );

  /** Active index into `entries` (not the paragraph index). -1 = none. */
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  /**
   * Refs to the actual paragraph DOM nodes, keyed by entry index. We
   * resolve them once on mount (and again if `entries` changes, which
   * only happens on slug navigation).
   */
  const elementRefs = useRef<Array<HTMLElement | null>>([]);

  // Resolve DOM elements + (re)attach observer whenever entries change.
  useEffect(() => {
    if (entries.length === 0) return;

    // Reset refs array to match the new entries length.
    elementRefs.current = entries.map((entry) =>
      typeof document === "undefined"
        ? null
        : document.getElementById(`paragraph-${entry.paragraphIndex}`)
    );

    const elements = elementRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    /**
     * Compute the active entry: the *latest* entry whose paragraph top
     * is at or above the 30%-from-top line. This matches the spec's
     * "active section is the one whose top has crossed ~30% from the
     * top of the viewport".
     */
    const computeActive = () => {
      const line = window.innerHeight * 0.3;
      let activeIdx = -1;
      for (let i = 0; i < elementRefs.current.length; i++) {
        const el = elementRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= line) {
          activeIdx = i;
        } else {
          break;
        }
      }
      setActiveIndex(activeIdx);
    };

    // Initial compute (in case the article is loaded with a hash jump).
    computeActive();

    // Primary mechanism: IntersectionObserver with the spec'd rootMargin.
    // The observer's callback just triggers a recompute — we re-derive
    // the active entry from the live DOM positions, which is more robust
    // than trusting the observed entries alone (handles short paragraphs
    // and rapid scrolling).
    const observer = new IntersectionObserver(
      () => {
        computeActive();
      },
      {
        root: null,
        rootMargin: "0px 0px -70% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Backup: scroll/resize listeners ensure the active index tracks the
    // user's position even if IntersectionObserver callbacks are batched
    // or skipped (e.g. very fast scrolling, or no intersection change
    // between two paragraphs that both stay above the line).
    window.addEventListener("scroll", computeActive, { passive: true });
    window.addEventListener("resize", computeActive);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", computeActive);
      window.removeEventListener("resize", computeActive);
    };
  }, [entries]);

  /** Smooth-scroll to the paragraph corresponding to the clicked entry. */
  const handleJump = useCallback(
    (entryIdx: number) => {
      const entry = entries[entryIdx];
      if (!entry) return;
      if (typeof document === "undefined") return;
      const el = document.getElementById(`paragraph-${entry.paragraphIndex}`);
      if (!el) return;

      el.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });

      // Move keyboard focus to the target paragraph for accessibility.
      // `tabindex="-1"` makes a non-interactive <p> focusable programmatically.
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });

      // Update active immediately for responsiveness — the observer will
      // confirm once the scroll settles.
      setActiveIndex(entryIdx);
    },
    [entries, reduce]
  );

  /** Scroll back to the top of the page (reduced-motion aware). */
  const handleBackToTop = useCallback(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [reduce]);

  if (entries.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      data-article-toc
      className={cn("border-l border-brass/40 pl-4", className)}
    >
      <p className="mb-3 text-xs uppercase tracking-luxury text-stone">
        On this page
      </p>

      {readingTime ? (
        <div className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-brass/40 px-2.5 py-1 text-[11px] text-stone">
          <Clock className="h-3 w-3 text-brass" aria-hidden="true" />
          <span>{readingTime}</span>
        </div>
      ) : null}

      <ul className="flex flex-col gap-2">
        {entries.map((entry, idx) => {
          const isActive = idx === activeIndex;
          const num = String(idx + 1).padStart(2, "0");
          return (
            <li key={entry.paragraphIndex} className="relative">
              <button
                type="button"
                onClick={() => handleJump(idx)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group relative flex w-full items-start gap-3 py-1.5 text-left text-sm transition-colors duration-200 rounded-md",
                  isActive
                    ? "text-charcoal font-medium"
                    : "text-stone font-normal",
                  "hover:text-forest focus-visible:text-forest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brass/40 px-2 -mx-2"
                )}
              >
                {/* Active indicator — Framer Motion sliding vertical bar */}
                {isActive && (
                  <motion.span
                    layoutId="toc-active-indicator"
                    aria-hidden="true"
                    className="absolute left-0 top-1 bottom-1 w-[2px] rounded-full bg-gradient-to-b from-brass via-brass/80 to-brass/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {/* Active dot — appears at the indicator when active (legacy visual cue, kept for redundancy) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-[0.45rem] h-1 w-1 flex-shrink-0 rounded-full bg-brass transition-opacity duration-200",
                    isActive ? "opacity-100" : "opacity-0"
                  )}
                />
                {/* Index number — small serif brass numerals */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 w-5 flex-shrink-0 font-serif text-xs tabular-nums transition-colors",
                    isActive ? "text-brass" : "text-brass/60"
                  )}
                >
                  {num}
                </span>
                {/* Label */}
                <span className="line-clamp-1">{entry.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Back to top */}
      <button
        type="button"
        onClick={handleBackToTop}
        className="mt-6 inline-flex items-center gap-1.5 text-xs text-stone transition-colors hover:text-forest focus-visible:text-forest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brass/40 rounded-sm"
      >
        <ArrowUp className="h-3 w-3" aria-hidden="true" />
        Back to top
      </button>
    </nav>
  );
}
