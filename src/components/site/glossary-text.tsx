"use client";

import { Fragment, useMemo, useRef, useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  GLOSSARY_ENTRIES,
  parseGlossaryText,
  type GlossaryEntry,
  type GlossaryCategory,
} from "@/data/glossary";

interface GlossaryTextProps {
  text: string;
  className?: string;
}

interface ActiveTooltip {
  /** Index in the segments array */
  segmentIndex: number;
  entry: GlossaryEntry;
  /** Position of the trigger button in viewport coords (for portal positioning) */
  rect: DOMRect;
}

const CATEGORY_COLORS: Record<GlossaryCategory, string> = {
  Labour: "bg-forest/10 text-forest border-forest/20",
  Privacy: "bg-brass/10 text-brass border-brass/25",
  Regulatory: "bg-forest/8 text-forest border-forest/15",
  Finance: "bg-copper/10 text-copper border-copper/20",
  Competition: "bg-charcoal/8 text-charcoal border-charcoal/15",
  Governance: "bg-stone/10 text-stone border-stone/20",
};

/**
 * GlossaryText — renders a string with recognized SA legal acronyms wrapped
 * in tooltip triggers. Hover/focus/tap a trigger to reveal a popover with
 * the acronym's full form, definition and category.
 *
 * - Only one tooltip can be open at a time.
 * - Tooltip is rendered via a portal (document.body) so it isn't clipped by
 *   overflow-hidden ancestors (e.g. the article column or scroll containers).
 * - Position: below the trigger by default, or above if there's not enough
 *   room below.
 * - All animations respect reduced-motion.
 */
export function GlossaryText({ text, className }: GlossaryTextProps) {
  const reduce = useReducedMotion();
  const [activeTooltip, setActiveTooltip] = useState<ActiveTooltip | null>(null);
  const containerRef = useRef<HTMLSpanElement | null>(null);

  const segments = useMemo(() => parseGlossaryText(text), [text]);

  // Track the trigger button refs so we can compute position on open.
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const openTooltip = useCallback(
    (segmentIndex: number, entry: GlossaryEntry, triggerEl: HTMLButtonElement) => {
      const rect = triggerEl.getBoundingClientRect();
      setActiveTooltip({ segmentIndex, entry, rect });
    },
    []
  );

  const closeTooltip = useCallback(() => {
    setActiveTooltip(null);
  }, []);

  // Close tooltip on Escape, on scroll (so it doesn't drift), on resize.
  useEffect(() => {
    if (!activeTooltip) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeTooltip();
    };
    const onScroll = () => closeTooltip();
    const onResize = () => closeTooltip();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, { capture: true as boolean });
      window.removeEventListener("resize", onResize);
    };
  }, [activeTooltip, closeTooltip]);

  // Close on click outside.
  useEffect(() => {
    if (!activeTooltip) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      // If click is inside the tooltip portal OR inside any trigger button, ignore.
      const tooltipEl = document.getElementById("glossary-tooltip-portal");
      if (tooltipEl && tooltipEl.contains(target)) return;
      if (containerRef.current && containerRef.current.contains(target)) {
        // Clicks on a different trigger should swap (handled by onClick on each trigger).
        // Clicks on the same trigger's text should toggle.
        return;
      }
      closeTooltip();
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [activeTooltip, closeTooltip]);

  return (
    <>
      <span ref={containerRef} className={className}>
        {segments.map((seg, idx) => {
          if (seg.type === "text") {
            return <Fragment key={idx}>{seg.text}</Fragment>;
          }
          if (!seg.entry) return <Fragment key={idx}>{seg.text}</Fragment>;

          const entry = seg.entry;
          const isActive = activeTooltip?.segmentIndex === idx;

          return (
            <GlossaryTrigger
              key={idx}
              entry={entry}
              isActive={isActive}
              onOpen={(triggerEl) => openTooltip(idx, entry, triggerEl)}
              onClose={closeTooltip}
              reduce={reduce ?? false}
            />
          );
        })}
      </span>

      {/* Tooltip portal — rendered to document.body so it isn't clipped */}
      {typeof document !== "undefined" && activeTooltip && (
        <TooltipPortal
          activeTooltip={activeTooltip}
          reduce={reduce ?? false}
          onClose={closeTooltip}
        />
      )}
    </>
  );
}

interface GlossaryTriggerProps {
  entry: GlossaryEntry;
  isActive: boolean;
  onOpen: (triggerEl: HTMLButtonElement) => void;
  onClose: () => void;
  reduce: boolean;
}

function GlossaryTrigger({
  entry,
  isActive,
  onOpen,
  onClose,
  reduce,
}: GlossaryTriggerProps) {
  const ref = useRef<HTMLButtonElement | null>(null);

  // Hover handlers (desktop). Touch users use click (handled by onClick).
  const hoverTimer = useRef<number | null>(null);

  const handleMouseEnter = () => {
    if (hoverTimer.current) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
    if (ref.current) onOpen(ref.current);
  };

  const handleMouseLeave = () => {
    // Small delay so moving from trigger to tooltip doesn't close it.
    hoverTimer.current = window.setTimeout(() => {
      onClose();
    }, 120);
  };

  // Cleanup timer on unmount.
  useEffect(() => {
    return () => {
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isActive) {
      onClose();
    } else if (ref.current) {
      onOpen(ref.current);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (isActive) {
        onClose();
      } else if (ref.current) {
        onOpen(ref.current);
      }
    }
  };

  const tooltipId = `glossary-tip-${entry.acronym}`;

  return (
    <button
      ref={ref}
      type="button"
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      onFocus={() => {
        if (ref.current) onOpen(ref.current);
      }}
      onBlur={onClose}
      aria-describedby={isActive ? tooltipId : undefined}
      aria-expanded={isActive}
      aria-label={`${entry.acronym} — ${entry.fullForm}. ${entry.definition}`}
      className={cn(
        "relative inline-flex items-baseline cursor-help align-baseline",
        "border-b border-dotted transition-colors duration-200",
        isActive
          ? "border-brass text-forest"
          : "border-brass/60 text-charcoal hover:border-brass hover:text-forest"
      )}
      style={{ paddingBottom: "1px" }}
    >
      <span className="font-medium">{entry.acronym}</span>
      {/* Superscript indicator dot — small brass dot above and to the right */}
      <span
        aria-hidden="true"
        className={cn(
          "ml-0.5 -mt-2 inline-block h-1 w-1 rounded-full",
          isActive ? "bg-brass" : "bg-brass/50"
        )}
        style={{ verticalAlign: "super" }}
      />
    </button>
  );
}

interface TooltipPortalProps {
  activeTooltip: ActiveTooltip;
  reduce: boolean;
  onClose: () => void;
}

function TooltipPortal({ activeTooltip, reduce, onClose }: TooltipPortalProps) {
  const { entry, rect } = activeTooltip;
  const tooltipId = `glossary-tip-${entry.acronym}`;

  // Compute position: below the trigger by default, or above if there isn't
  // enough room. The tooltip is max 320px wide; centered on the trigger,
  // clamped to the viewport.
  const position = useMemo(() => {
    const TOOLTIP_WIDTH = 300;
    const TOOLTIP_ESTIMATED_HEIGHT = 180; // rough estimate for positioning
    const MARGIN = 12;

    const triggerCenterX = rect.left + rect.width / 2;
    const triggerBottom = rect.bottom;
    const triggerTop = rect.top;

    const spaceBelow = window.innerHeight - triggerBottom;
    const placeBelow = spaceBelow >= TOOLTIP_ESTIMATED_HEIGHT + MARGIN;

    let left = triggerCenterX - TOOLTIP_WIDTH / 2;
    // Clamp to viewport
    left = Math.max(MARGIN, Math.min(left, window.innerWidth - TOOLTIP_WIDTH - MARGIN));

    const top = placeBelow
      ? triggerBottom + MARGIN
      : Math.max(MARGIN, triggerTop - TOOLTIP_ESTIMATED_HEIGHT - MARGIN);

    return { left, top, width: TOOLTIP_WIDTH, placeBelow };
  }, [rect]);

  // Ensure the portal element exists. We render into a div we own.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        id={tooltipId}
        role="tooltip"
        // Mouse leave from the tooltip itself closes it.
        onMouseLeave={onClose}
        onMouseEnter={() => {
          // Stop hover-close timer in parent. This is handled in parent via
          // the portal element listener below — but to be safe we do nothing
          // here; the parent's onMouseLeave has a 120ms delay, and the click-
          // outside listener ignores clicks inside #glossary-tooltip-portal.
        }}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
        transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          left: position.left,
          top: position.top,
          width: position.width,
          zIndex: 60,
        }}
        className="bg-ivory rounded-xl border border-border shadow-xl overflow-hidden"
      >
        {/* Brass top accent */}
        <div
          aria-hidden="true"
          className="h-px bg-gradient-to-r from-transparent via-brass to-transparent"
        />
        <div className="p-4">
          {/* Header row */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="min-w-0">
              <p className="font-serif text-base font-semibold text-charcoal">
                {entry.acronym}
              </p>
              <p className="text-xs text-stone leading-snug mt-0.5 text-pretty">
                {entry.fullForm}
              </p>
            </div>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium flex-shrink-0",
                CATEGORY_COLORS[entry.category]
              )}
            >
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current" />
              {entry.category}
            </span>
          </div>
          {/* Definition */}
          <p className="text-sm text-stone leading-relaxed text-pretty">
            {entry.definition}
          </p>
          {/* Footer hint */}
          <div className="mt-3 pt-3 border-t border-border/60 flex items-center justify-between text-[10px] text-stone/70">
            <span>General reference only — not legal advice.</span>
            <span aria-hidden="true" className="inline-flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-brass/60" />
              <span>{GLOSSARY_ENTRIES.length} terms</span>
            </span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
