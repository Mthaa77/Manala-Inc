"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Insight } from "@/data/insights";
import { estimateReadingTime } from "@/lib/reading-time";
import { BookmarkButton } from "@/components/site/bookmark-button";
import { useReadingList, useReadingListMounted } from "@/lib/reading-list-store";
import { cn } from "@/lib/utils";

interface InsightCardProps {
  insight: Insight;
  index?: number;
  compact?: boolean;
  /**
   * Whether to render the bookmark toggle in the top-right corner of the
   * card's visual header. Defaults to `true`. Set to `false` when the
   * card is rendered inside a context that provides its own remove
   * affordance (e.g. the ReadingListPanel).
   */
  showBookmark?: boolean;
}

export function InsightCard({
  insight,
  index = 0,
  compact = false,
  showBookmark = true,
}: InsightCardProps) {
  // Use the dynamically computed reading time (more accurate than the
  // hardcoded `readingTime` field on the Insight type, which is kept
  // only for backward compatibility with any consumers still reading it).
  // Plural-aware form ("1 min read" / "5 mins read") for grammatical
  // correctness — see `src/lib/reading-time.ts`.
  const readingTime = estimateReadingTime(insight.content).displayStringPlural;

  // Subscribe to the saved state so the bookmark button can stay visible
  // when the article is already saved (otherwise it only shows on hover).
  // Gated on `mounted` to match the SSR-rendered (not-saved) state.
  const mounted = useReadingListMounted();
  const isSavedRaw = useReadingList((s) => s.savedSlugs.includes(insight.slug));
  const isSaved = mounted && isSavedRaw;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full"
    >
      <Link href={`/insights/${insight.slug}`} className="block h-full">
        {/* Visual header */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-gradient-to-br from-forest via-forest-light to-charcoal mb-5 transition-all duration-500 group-hover:shadow-[0_24px_60px_-24px_rgba(42,58,46,0.4)] group-hover:-translate-y-1">
          {/* Abstract line pattern */}
          <svg
            className="absolute inset-0 w-full h-full opacity-20 transition-transform duration-700 group-hover:scale-105"
            viewBox="0 0 400 225"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M0 180 Q100 120 200 150 T400 100" stroke="#A88A57" strokeWidth="1" fill="none" />
            <path d="M0 200 Q120 140 240 170 T400 130" stroke="#A88A57" strokeWidth="0.5" fill="none" />
            <line x1="40" y1="0" x2="40" y2="225" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.3" />
            <line x1="120" y1="0" x2="120" y2="225" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.3" />
            <line x1="200" y1="0" x2="200" y2="225" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.3" />
            <line x1="280" y1="0" x2="280" y2="225" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.3" />
            <line x1="360" y1="0" x2="360" y2="225" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.3" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium bg-ivory/90 text-forest backdrop-blur-sm shadow-sm">
              {insight.category}
            </span>
          </div>
          <div className="absolute bottom-4 right-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/15 backdrop-blur-sm border border-ivory/20 transition-all duration-500 group-hover:bg-brass group-hover:border-brass group-hover:scale-110 group-hover:rotate-12">
              <ArrowUpRight className="h-4 w-4 text-ivory transition-colors duration-500 group-hover:text-charcoal" />
            </div>
          </div>
          {/* Brass corner accent */}
          <div className="absolute top-0 right-0 h-12 w-12 overflow-hidden">
            <div className="absolute top-0 right-0 h-px w-12 brass-line opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-0 right-0 h-12 w-px bg-gradient-to-b from-brass to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>

        {/* Content */}
        <div>
          <div className="flex items-center gap-3 text-xs text-stone mb-3">
            <span>
              {new Date(insight.date).toLocaleDateString("en-ZA", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="text-stone/40">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {readingTime}
            </span>
          </div>
          <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-3 leading-tight transition-colors duration-300 group-hover:text-forest text-balance">
            {insight.title}
          </h3>
          {!compact && (
            <p className="text-sm text-stone leading-relaxed mb-4 line-clamp-2">
              {insight.excerpt}
            </p>
          )}
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest transition-colors group-hover:text-forest-light">
            <span className="relative">
              Read Insight
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-500 group-hover:w-full" />
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>

      {/* Bookmark toggle — top-right corner of the visual header.
          Rendered as a sibling of the Link (not inside it) to keep the
          HTML valid (<button> cannot be nested in <a>). The button's
          click handler calls `preventDefault` + `stopPropagation` so it
          doesn't trigger card navigation. */}
      {showBookmark && (
        <div
          className={cn(
            "absolute top-3 right-3 z-10 transition-all duration-300",
            // Visible on hover; always visible when the article is saved
            // so the user has a persistent indicator of saved state.
            isSaved
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 focus-within:opacity-100 focus-within:scale-100",
          )}
        >
          <BookmarkButton
            slug={insight.slug}
            title={insight.title}
            variant="icon"
            size="sm"
          />
        </div>
      )}
    </motion.article>
  );
}
