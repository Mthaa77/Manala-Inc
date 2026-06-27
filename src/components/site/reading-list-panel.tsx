"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bookmark, Trash2, X, BookmarkX, Copy, Printer, Check } from "lucide-react";
import { toast } from "sonner";
import { InsightCard } from "@/components/site/insight-card";
import { CtaButton } from "@/components/site/cta-button";
import { insights } from "@/data/insights";
import { useReadingList, useReadingListMounted } from "@/lib/reading-list-store";
import { cn } from "@/lib/utils";

/**
 * Reading list panel — mounted on the /insights hub between the stats
 * banner and the insights explorer.
 *
 * Reads the saved slugs from the `useReadingList` Zustand store and
 * renders a compact list of saved InsightCards with remove buttons, a
 * count badge, a "Clear all" action (with undo via sonner toast), and an
 * empty state CTA.
 *
 * SSR safety: the panel renders nothing visible on the server and on the
 * first client render (because `savedSlugs` is empty until the store
 * hydrates). Once hydrated, the panel either shows the saved list or the
 * empty state, depending on whether anything is saved.
 */

/** Escape HTML special characters for safe injection into the print window. */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function ReadingListPanel() {
  const mounted = useReadingListMounted();
  const savedSlugs = useReadingList((s) => s.savedSlugs);
  const remove = useReadingList((s) => s.remove);
  const clear = useReadingList((s) => s.clear);
  const reduce = useReducedMotion();
  const [copied, setCopied] = React.useState(false);

  // Match saved slugs to insight records (in the order they were saved).
  // Slugs that don't correspond to any published insight are filtered out
  // (e.g. an article was unpublished after the user bookmarked it).
  const savedInsights = savedSlugs
    .map((slug) => insights.find((i) => i.slug === slug))
    .filter((i): i is NonNullable<typeof i> => i !== undefined);

  const hasSaved = savedInsights.length > 0;

  // Copy the saved articles as a formatted plain-text list.
  const copyList = async () => {
    if (!hasSaved) return;
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://manala-inc.co.za";
    const lines = [
      "Manala & Co Incorporated — Reading List",
      `${savedInsights.length} saved article${savedInsights.length === 1 ? "" : "s"}`,
      "",
      ...savedInsights.map((insight, i) => {
        const url = `${origin}/insights/${insight.slug}`;
        return `${i + 1}. ${insight.title}\n   ${insight.category} · ${insight.readingTime}\n   ${url}`;
      }),
      "",
      "Saved at manala-inc.co.za/insights",
    ];
    const text = lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Reading list copied", {
        description: `${savedInsights.length} article${savedInsights.length === 1 ? "" : "s"} ready to paste anywhere.`,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy", {
        description: "Your browser blocked clipboard access. Try the Print option instead.",
      });
    }
  };

  // Open a clean printable window with the reading list and trigger print.
  const printList = () => {
    if (!hasSaved) return;
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://manala-inc.co.za";

    const articlesHtml = savedInsights
      .map(
        (insight, i) => `
        <article class="article">
          <div class="article-head">
            <span class="num">${String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2>${escapeHtml(insight.title)}</h2>
              <p class="meta">${escapeHtml(insight.category)} &middot; ${escapeHtml(insight.readingTime)} &middot; ${escapeHtml(insight.date)}</p>
            </div>
          </div>
          <p class="excerpt">${escapeHtml(insight.excerpt)}</p>
          <p class="url">${origin}/insights/${insight.slug}</p>
        </article>`,
      )
      .join("");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Manala & Co — Reading List</title>
<style>
  @page { margin: 2cm 2.5cm; }
  * { box-sizing: border-box; }
  body {
    font-family: Georgia, "Times New Roman", serif;
    color: #1C1B19;
    line-height: 1.6;
    max-width: 680px;
    margin: 0 auto;
    padding: 2rem 0;
  }
  .masthead {
    border-bottom: 2px solid #2A3A2E;
    padding-bottom: 1rem;
    margin-bottom: 2rem;
  }
  .masthead .firm {
    font-family: Georgia, serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: #2A3A2E;
    margin: 0;
  }
  .masthead .tagline {
    font-family: Arial, sans-serif;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #A88A57;
    margin: 0.25rem 0 0;
  }
  h1 {
    font-size: 1.6rem;
    margin: 0 0 0.25rem;
  }
  .count {
    font-family: Arial, sans-serif;
    font-size: 0.8rem;
    color: #8C8579;
    margin: 0 0 2rem;
  }
  .article {
    padding: 1.25rem 0;
    border-bottom: 1px solid #E5DDD0;
    break-inside: avoid;
  }
  .article:last-child { border-bottom: none; }
  .article-head {
    display: flex;
    align-items: baseline;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
  }
  .num {
    font-family: Georgia, serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: #A88A57;
    flex-shrink: 0;
  }
  .article h2 {
    font-size: 1.15rem;
    margin: 0;
    line-height: 1.3;
  }
  .meta {
    font-family: Arial, sans-serif;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #8C8579;
    margin: 0.2rem 0 0;
  }
  .excerpt {
    font-size: 0.92rem;
    color: #4A463F;
    margin: 0.5rem 0;
  }
  .url {
    font-family: "Courier New", monospace;
    font-size: 0.72rem;
    color: #2A3A2E;
    word-break: break-all;
    margin: 0.5rem 0 0;
  }
  .footer {
    margin-top: 3rem;
    padding-top: 1rem;
    border-top: 1px solid #E5DDD0;
    font-family: Arial, sans-serif;
    font-size: 0.7rem;
    color: #8C8579;
    text-align: center;
  }
  .footer a { color: #2A3A2E; text-decoration: none; }
  @media print {
    body { padding: 0; }
    .no-print { display: none; }
  }
  .no-print {
    text-align: center;
    margin-bottom: 2rem;
  }
  .no-print button {
    font-family: Arial, sans-serif;
    background: #2A3A2E;
    color: #F6F2EA;
    border: none;
    padding: 0.6rem 1.5rem;
    border-radius: 999px;
    font-size: 0.85rem;
    cursor: pointer;
  }
</style>
</head>
<body>
  <div class="no-print">
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  <header class="masthead">
    <p class="firm">Manala &amp; Co Incorporated</p>
    <p class="tagline">Pretoria Multidisciplinary Law Firm</p>
  </header>
  <h1>Reading List</h1>
  <p class="count">${savedInsights.length} saved article${savedInsights.length === 1 ? "" : "s"} &middot; Generated ${new Date().toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}</p>
  ${articlesHtml}
  <footer class="footer">
    <p>Saved at <a href="${origin}/insights">manala-inc.co.za/insights</a></p>
    <p>This reading list is for personal reference. Articles are general information and do not constitute legal advice.</p>
  </footer>
  <script>
    // Auto-trigger print after the window loads.
    window.addEventListener('load', function() {
      setTimeout(function() { window.print(); }, 300);
    });
  </script>
</body>
</html>`;

    const printWindow = window.open("", "_blank", "width=720,height=900");
    if (!printWindow) {
      toast.error("Pop-up blocked", {
        description: "Allow pop-ups for this site to print your reading list.",
      });
      return;
    }
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
  };

  // Until the client has hydrated the store, render a neutral placeholder
  // matching the empty-state height so the page doesn't jump on hydration.
  if (!mounted) {
    return <ReadingListSkeleton aria-hidden />;
  }

  return (
    <section
      data-reading-list-panel
      aria-label="Your reading list"
      className="py-16 md:py-20 bg-ivory-warm/40 border-y border-border/60"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-10">
          <div className="flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-luxury text-brass">
              <Bookmark className="h-3.5 w-3.5" strokeWidth={1.75} />
              Saved for later
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold leading-[1.1] text-charcoal text-balance flex items-center gap-3 flex-wrap">
              Your reading list
              <AnimatePresence mode="popLayout" initial={false}>
                {hasSaved && (
                  <motion.span
                    key={`count-${savedInsights.length}`}
                    initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
                    transition={
                      reduce
                        ? { duration: 0.15 }
                        : { type: "spring", stiffness: 480, damping: 22, mass: 0.6 }
                    }
                    className="inline-flex items-center min-w-[2.25rem] h-7 px-2.5 justify-center rounded-full bg-forest/10 text-forest text-xs font-medium tabular-nums border border-forest/15"
                    aria-label={`${savedInsights.length} saved`}
                  >
                    {savedInsights.length} saved
                  </motion.span>
                )}
              </AnimatePresence>
            </h2>
          </div>

          {hasSaved && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={copyList}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm text-charcoal/80 hover:text-forest hover:border-forest/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                aria-label="Copy reading list as text"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-forest" strokeWidth={1.75} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Copy list
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={printList}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm text-charcoal/80 hover:text-forest hover:border-forest/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                aria-label="Print or save reading list as PDF"
              >
                <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
                Print / PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  const snapshot = useReadingList.getState().snapshot();
                  clear();
                  toast("Reading list cleared", {
                    description: `${snapshot.length} article${snapshot.length === 1 ? "" : "s"} removed`,
                    duration: 8000,
                    action: {
                      label: "Undo",
                      onClick: () => {
                        snapshot.forEach((slug) =>
                          useReadingList.getState().add(slug),
                        );
                      },
                    },
                  });
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm text-stone hover:text-charcoal hover:border-charcoal/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                aria-label="Clear all saved articles"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Body: saved list OR empty state */}
        <AnimatePresence mode="wait" initial={false}>
          {hasSaved ? (
            <motion.div
              key="list"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                layout={reduce ? false : true}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
              >
                <AnimatePresence mode="popLayout">
                  {savedInsights.map((insight, i) => (
                    <motion.div
                      key={insight.slug}
                      layout={reduce ? false : true}
                      initial={reduce ? false : { opacity: 0, scale: 0.94, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={
                        reduce
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.92, y: -8 }
                      }
                      transition={{
                        duration: 0.4,
                        delay: Math.min(i, 4) * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative group/item"
                    >
                      <InsightCard
                        insight={insight}
                        index={i}
                        compact
                        showBookmark={false}
                      />
                      {/* Remove (X) button — top-right of the card */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          remove(insight.slug);
                          toast.success("Removed from your reading list", {
                            description: insight.title,
                            duration: 8000,
                            action: {
                              label: "Undo",
                              onClick: () =>
                                useReadingList.getState().add(insight.slug),
                            },
                          });
                        }}
                        aria-label={`Remove "${insight.title}" from your reading list`}
                        title={`Remove "${insight.title}" from your reading list`}
                        className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ivory/95 border border-border text-charcoal shadow-[0_4px_14px_-4px_rgba(28,27,25,0.35)] backdrop-blur-sm transition-all duration-300 hover:bg-charcoal hover:text-ivory hover:border-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                      >
                        <X className="h-4 w-4" strokeWidth={2} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center text-center py-16 md:py-20 px-6 rounded-2xl border border-dashed border-border bg-ivory/50"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory border border-border text-stone mb-5">
                <BookmarkX className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-2">
                No saved articles yet.
              </h3>
              <p className="text-sm md:text-base text-stone leading-relaxed max-w-md mb-6">
                Bookmark insights you want to revisit — they&apos;ll appear here
                for quick access on any device you use to browse the site.
              </p>
              <CtaButton href="/insights" variant="outline" withArrow>
                Browse insights
              </CtaButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/**
 * Lightweight skeleton rendered during SSR + first client render so the
 * page layout doesn't shift when the panel hydrates. Matches the empty
 * state's vertical footprint roughly.
 */
function ReadingListSkeleton({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <section
      aria-hidden={ariaHidden}
      className={cn(
        "py-16 md:py-20 bg-ivory-warm/40 border-y border-border/60",
        "animate-pulse",
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-3 mb-8">
          <div className="h-3 w-32 rounded-full bg-stone/15" />
          <div className="h-9 w-64 rounded-full bg-stone/15" />
        </div>
        <div className="h-48 rounded-2xl border border-dashed border-border bg-ivory/40" />
      </div>
    </section>
  );
}
