"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Search,
  ChevronRight,
  CornerDownLeft,
  ArrowDown,
  ArrowUp,
  Scale,
  Gavel,
  Landmark,
  FileSearch,
  ShieldCheck,
  Building2,
  Home as HomeIcon,
  Users,
  Newspaper,
  Receipt,
  Mail,
  FileText,
  BookOpen,
  SearchX,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { practiceAreas } from "@/data/practiceAreas";
import type { PracticeArea } from "@/data/practiceAreas";
import { teamMembers } from "@/data/team";
import { insights } from "@/data/insights";
import { sectors } from "@/data/sectors";
import { useCommandPalette } from "@/lib/command-palette-store";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type ResultGroup = "pages" | "practice-areas" | "team" | "insights";

interface SearchResult {
  id: string;
  group: ResultGroup;
  title: string;
  subtitle?: string;
  href: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  /** Stable ordering within a group when no query is typed. */
  index: number;
  /** Lowercase haystack used for case-insensitive matching. */
  haystack: string;
  /** Lowercased title — used to detect direct title matches. */
  titleLower: string;
  /** Optional tags (e.g. team practiceFocus strings, insight categories). */
  tags: string[];
}

/* ------------------------------------------------------------------ */
/*  Static icon maps                                                   */
/* ------------------------------------------------------------------ */

const practiceAreaIconMap: Record<
  PracticeArea["icon"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  scale: Scale,
  gavel: Gavel,
  landmark: Landmark,
  fileSearch: FileSearch,
  shieldCheck: ShieldCheck,
  building: Building2,
};

const pageIconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "/": HomeIcon,
  "/about": Users,
  "/team": Users,
  "/practice-areas": Scale,
  "/sectors": Building2,
  "/insights": Newspaper,
  "/fees-and-process": Receipt,
  "/contact": Mail,
  "/glossary": BookOpen,
  "/privacy-notice": ShieldCheck,
  "/paia-manual": FileText,
  "/terms-of-use": FileText,
};

const teamIcon = Users;
const insightIcon = Newspaper;

/* ------------------------------------------------------------------ */
/*  Search index (built once on the client)                            */
/* ------------------------------------------------------------------ */

function buildSearchIndex(): SearchResult[] {
  const items: SearchResult[] = [];

  // Pages — main nav first, then legal links, then home (if not already present)
  const navEntries = [...siteConfig.nav];
  // Ensure Home is present as the first page entry.
  if (!navEntries.some((n) => n.href === "/")) {
    navEntries.unshift({ label: "Home", href: "/" });
  }
  const allPageEntries = [
    ...navEntries,
    // Add the glossary page to the command palette even though it isn't
    // in the main navbar (the navbar is already at capacity). Users find
    // it via the command palette, the footer, and in-context links from
    // article/practice-area pages.
    { label: "Legal Glossary", href: "/glossary" },
    ...siteConfig.legalLinks,
  ];

  allPageEntries.forEach((entry, i) => {
    const Icon = pageIconMap[entry.href] ?? FileText;
    items.push({
      id: `page:${entry.href}`,
      group: "pages",
      title: entry.label,
      subtitle: entry.href === "/" ? "Manala & Co Incorporated home" : undefined,
      href: entry.href,
      icon: Icon,
      index: i,
      haystack: `${entry.label} ${entry.href}`.toLowerCase(),
      titleLower: entry.label.toLowerCase(),
      tags: [],
    });
  });

  // Practice areas
  practiceAreas.forEach((area, i) => {
    const Icon = practiceAreaIconMap[area.icon] ?? Scale;
    items.push({
      id: `practice:${area.slug}`,
      group: "practice-areas",
      title: area.title,
      subtitle: area.tagline,
      href: `/practice-areas/${area.slug}`,
      icon: Icon,
      index: i,
      haystack: `${area.title} ${area.shortTitle} ${area.tagline} ${area.summary} ${area.commonMatters
        .map((m) => m.title)
        .join(" ")}`.toLowerCase(),
      titleLower: `${area.title} ${area.shortTitle}`.toLowerCase(),
      tags: area.seo.keywords,
    });
  });

  // Sectors — sector detail pages
  sectors.forEach((sector, i) => {
    items.push({
      id: `sector:${sector.slug}`,
      group: "practice-areas",
      title: sector.name,
      subtitle: sector.tagline,
      href: `/sectors/${sector.slug}`,
      icon: Building2,
      index: practiceAreas.length + i,
      haystack: `${sector.name} ${sector.tagline} ${sector.description} ${sector.challenges.join(" ")}`.toLowerCase(),
      titleLower: sector.name.toLowerCase(),
      tags: [`sector`, sector.name],
    });
  });

  // Team
  teamMembers.forEach((member, i) => {
    items.push({
      id: `team:${member.slug}`,
      group: "team",
      title: member.name,
      subtitle: member.role,
      href: `/team#${member.slug}`,
      icon: teamIcon,
      index: i,
      haystack: `${member.name} ${member.role} ${member.practiceFocus.join(" ")}`.toLowerCase(),
      titleLower: member.name.toLowerCase(),
      tags: member.practiceFocus,
    });
  });

  // Insights — only published ones
  insights
    .filter((i) => i.published)
    .forEach((insight, i) => {
      items.push({
        id: `insight:${insight.slug}`,
        group: "insights",
        title: insight.title,
        subtitle: `${insight.category}`,
        href: `/insights/${insight.slug}`,
        icon: insightIcon,
        index: i,
        haystack: `${insight.title} ${insight.excerpt} ${insight.category} ${insight.author}`.toLowerCase(),
        titleLower: insight.title.toLowerCase(),
        tags: [insight.category, insight.author],
      });
    });

  return items;
}

/* ------------------------------------------------------------------ */
/*  Group metadata                                                     */
/* ------------------------------------------------------------------ */

const GROUP_META: Record<
  ResultGroup,
  { label: string; order: number; priorityForDirectMatch: number }
> = {
  // priorityForDirectMatch: lower number = higher priority when a query matches a name directly.
  // Spec: "Rank practice areas and team above insights when query matches a name directly."
  "practice-areas": { label: "Practice Areas", order: 1, priorityForDirectMatch: 0 },
  team: { label: "Team", order: 2, priorityForDirectMatch: 1 },
  pages: { label: "Pages", order: 0, priorityForDirectMatch: 2 },
  insights: { label: "Insights", order: 3, priorityForDirectMatch: 3 },
};

const MAX_RESULTS = 8;

/* ------------------------------------------------------------------ */
/*  Search + ranking                                                   */
/* ------------------------------------------------------------------ */

function filterAndRank(all: SearchResult[], rawQuery: string): SearchResult[] {
  const query = rawQuery.trim().toLowerCase();

  if (!query) {
    // No query: show pages first (nav order), then practice areas, then team, then insights.
    return [...all]
      .sort((a, b) => {
        if (a.group !== b.group) {
          return GROUP_META[a.group].order - GROUP_META[b.group].order;
        }
        return a.index - b.index;
      })
      .slice(0, MAX_RESULTS);
  }

  const matched = all.filter((item) => {
    if (item.titleLower.includes(query)) return true;
    if (item.haystack.includes(query)) return true;
    return item.tags.some((t) => t.toLowerCase().includes(query));
  });

  return matched
    .map((item) => {
      const directTitleMatch = item.titleLower.includes(query);
      const groupPriority = GROUP_META[item.group].priorityForDirectMatch;
      // Sort key: direct matches first, then by group priority (practice areas & team above pages & insights),
      // then by original index within group for stable ordering.
      return {
        item,
        direct: directTitleMatch ? 0 : 1,
        groupPriority,
        index: item.index,
      };
    })
    .sort((a, b) => {
      if (a.direct !== b.direct) return a.direct - b.direct;
      if (a.groupPriority !== b.groupPriority) return a.groupPriority - b.groupPriority;
      return a.index - b.index;
    })
    .slice(0, MAX_RESULTS)
    .map((x) => x.item);
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function CommandPalette() {
  const open = useCommandPalette((s) => s.open);
  const setOpen = useCommandPalette((s) => s.setOpen);
  const reduce = useReducedMotion();

  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusedBeforeOpen = useRef<HTMLElement | null>(null);

  // Build the search index once.
  const index = useMemo(() => buildSearchIndex(), []);

  const results = useMemo(() => filterAndRank(index, query), [index, query]);

  /* ---------------- keyboard shortcut (Cmd/Ctrl + K) ---------------- */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isModK = (e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K");
      if (isModK) {
        e.preventDefault();
        setOpen(!useCommandPalette.getState().open);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setOpen]);

  /* ---------------- body scroll lock + focus management -------------- */
  useEffect(() => {
    if (!open) return;

    // Capture whatever had focus before we opened (navbar ⌘K button, body, etc.)
    lastFocusedBeforeOpen.current = (document.activeElement as HTMLElement) ?? null;

    // Lock body scroll.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Reset search state + focus the input on the next frame.
    // Deferring via rAF avoids the set-state-in-effect cascading-render lint rule
    // and ensures the input is mounted (AnimatePresence) before we focus it.
    const raf = requestAnimationFrame(() => {
      setQuery("");
      setActiveIndex(0);
      inputRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      cancelAnimationFrame(raf);
      // Restore focus to whatever opened the palette.
      const restore = lastFocusedBeforeOpen.current;
      if (restore && typeof restore.focus === "function") {
        try {
          restore.focus({ preventScroll: true });
        } catch {
          /* ignore */
        }
      }
    };
  }, [open]);

  /* ------------------------- focus trap ----------------------------- */
  const trapFocus = useCallback(
    (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;

      // Select candidate focusable elements, then filter to those with tabIndex >= 0
      // (excludes elements with tabindex="-1" like the option buttons and backdrop).
      const candidates = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]'
        )
      ).filter((el) => el.tabIndex >= 0);
      if (candidates.length === 0) {
        e.preventDefault();
        inputRef.current?.focus();
        return;
      }
      const first = candidates[0];
      const last = candidates[candidates.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first || !panel.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    []
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", trapFocus, true);
    return () => document.removeEventListener("keydown", trapFocus, true);
  }, [open, trapFocus]);

  /* --------------------- scroll active row into view ---------------- */
  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    if (!list) return;
    const active = list.querySelector<HTMLElement>(`[data-result-index="${activeIndex}"]`);
    active?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  /* --------------------------- navigation --------------------------- */
  const navigateTo = useCallback(
    (href: string) => {
      setOpen(false);
      setQuery("");
      router.push(href);
    },
    [router, setOpen]
  );

  /* ----------------------- keyboard navigation ---------------------- */
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (results.length === 0) return;
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length === 0) return;
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const active = results[activeIndex];
      if (active) navigateTo(active.href);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  };

  /** Reset active selection to the top whenever the query changes. */
  const onQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setActiveIndex(0);
  };

  /* ------------------------- grouped results ------------------------ */
  // Preserve the ranked order but render group headers when the group changes.
  const grouped = useMemo(() => {
    const out: { group: ResultGroup; items: SearchResult[] }[] = [];
    for (const r of results) {
      const last = out[out.length - 1];
      if (last && last.group === r.group) {
        last.items.push(r);
      } else {
        out.push({ group: r.group, items: [r] });
      }
    }
    return out;
  }, [results]);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[10vh] sm:pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
        >
          {/* Backdrop */}
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={close}
            className="absolute inset-0 cursor-default bg-charcoal/40 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Brass top accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/70 to-transparent"
            />
            {/* Ambient forest orb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-forest/[0.05] blur-2xl"
            />

            {/* Header / search input */}
            <div className="relative flex items-center gap-3 border-b border-border/60 px-5 py-4">
              <Search className="h-5 w-5 flex-shrink-0 text-stone" strokeWidth={1.75} />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                value={query}
                onChange={onQueryChange}
                onKeyDown={onKeyDown}
                placeholder="Search pages, practice areas, team, insights…"
                className="flex-1 bg-transparent text-base text-charcoal placeholder:text-stone/70 focus:outline-none"
                aria-label="Search query"
                aria-controls="command-palette-results"
                aria-expanded="true"
                aria-activedescendant={
                  results.length > 0 ? `command-palette-option-${activeIndex}` : undefined
                }
                autoComplete="off"
                spellCheck={false}
              />
              <kbd
                className="hidden sm:inline-flex h-6 items-center rounded-md border border-border bg-ivory-warm/70 px-1.5 text-[10px] font-medium uppercase tracking-wider text-stone"
                aria-hidden="true"
              >
                esc
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto px-2 py-2 [scrollbar-width:thin]">
              {results.length === 0 ? (
                <EmptyState query={query} onClose={close} />
              ) : (
                <ul
                  ref={listRef}
                  id="command-palette-results"
                  role="listbox"
                  aria-label="Search results"
                  className="space-y-1"
                >
                  {grouped.map((groupBlock) => (
                    <li key={groupBlock.group} role="presentation">
                      <div className="px-3 pb-1 pt-3" aria-hidden="true">
                        <span className="text-[10px] font-medium uppercase tracking-luxury text-brass">
                          {GROUP_META[groupBlock.group].label}
                        </span>
                      </div>
                      <ul role="presentation" className="space-y-0.5">
                        {groupBlock.items.map((item) => {
                          const globalIndex = results.indexOf(item);
                          const active = globalIndex === activeIndex;
                          const Icon = item.icon;
                          return (
                            <li key={item.id} role="presentation">
                              <button
                                type="button"
                                tabIndex={-1}
                                id={`command-palette-option-${globalIndex}`}
                                role="option"
                                aria-selected={active}
                                data-result-index={globalIndex}
                                onMouseEnter={() => setActiveIndex(globalIndex)}
                                onClick={() => navigateTo(item.href)}
                                className={cn(
                                  "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                                  active ? "bg-forest/8" : "hover:bg-ivory-warm/60"
                                )}
                              >
                                {/* Active left brass accent */}
                                {active && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-brass"
                                  />
                                )}
                                <span
                                  className={cn(
                                    "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md transition-colors",
                                    active
                                      ? "bg-forest text-ivory"
                                      : "bg-ivory-warm/70 text-forest"
                                  )}
                                >
                                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate font-serif text-sm font-medium text-charcoal">
                                    {item.title}
                                  </span>
                                  {item.subtitle && (
                                    <span className="mt-0.5 block truncate text-xs text-stone">
                                      {item.subtitle}
                                    </span>
                                  )}
                                </span>
                                <ChevronRight
                                  className={cn(
                                    "h-4 w-4 flex-shrink-0 transition-colors",
                                    active ? "text-brass" : "text-stone/40"
                                  )}
                                  strokeWidth={2}
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            <div className="relative flex items-center justify-between gap-3 border-t border-border/60 bg-ivory-warm/40 px-5 py-3">
              <div className="flex items-center gap-3 text-[11px] text-stone">
                <span className="inline-flex items-center gap-1">
                  <kbd className="inline-flex h-5 w-5 items-center justify-center rounded border border-border bg-ivory/80">
                    <ArrowUp className="h-3 w-3" strokeWidth={2} />
                  </kbd>
                  <kbd className="inline-flex h-5 w-5 items-center justify-center rounded border border-border bg-ivory/80">
                    <ArrowDown className="h-3 w-3" strokeWidth={2} />
                  </kbd>
                  <span className="ml-1">navigate</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="inline-flex h-5 items-center justify-center rounded border border-border bg-ivory/80">
                    <CornerDownLeft className="h-3 w-3" strokeWidth={2} />
                  </kbd>
                  <span className="ml-1">select</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1">
                  <kbd className="inline-flex h-5 items-center justify-center rounded border border-border bg-ivory/80 px-1 text-[10px] font-medium uppercase text-stone">
                    esc
                  </kbd>
                  <span className="ml-1">close</span>
                </span>
              </div>
              <span className="hidden sm:inline text-[11px] text-stone/80">
                Manala &amp; Co Incorporated · Press{" "}
                <span className="font-medium text-charcoal">Enter</span> to open
              </span>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Empty state                                                        */
/* ------------------------------------------------------------------ */

function EmptyState({ query, onClose }: { query: string; onClose: () => void }) {
  return (
    <div className="px-5 py-10 text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-ivory-warm/70">
        <SearchX className="h-6 w-6 text-stone" strokeWidth={1.5} />
      </div>
      <p className="font-serif text-lg text-charcoal">
        {query.trim() ? (
          <>
            No results for{" "}
            <span className="text-forest">&lsquo;{query.trim()}&rsquo;</span>
          </>
        ) : (
          "Start typing to search"
        )}
      </p>
      <p className="mt-1 text-xs text-stone">
        Try a practice area, team member or topic.
      </p>
      <Link
        href="/practice-areas"
        onClick={onClose}
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-forest underline decoration-brass/40 underline-offset-2 hover:decoration-brass"
      >
        Browse all practice areas
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
      </Link>
    </div>
  );
}
