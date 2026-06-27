"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { toast } from "sonner";
import { useReadingList, useReadingListMounted } from "@/lib/reading-list-store";
import { cn } from "@/lib/utils";

type Variant = "icon" | "pill" | "outline";
type Size = "sm" | "md" | "lg";

interface BookmarkButtonProps {
  slug: string;
  title: string;
  variant?: Variant;
  size?: Size;
  className?: string;
}

/**
 * Bookmark / reading-list toggle button.
 *
 * Reads the saved state from the `useReadingList` Zustand store and
 * toggles it on click, firing a `sonner` toast confirmation.
 *
 * SSR safety: the button always renders as "not saved" on the server
 * and on the first client render. The persisted state is reflected only
 * after the store hydrates on the client (gated by the store's
 * `hasHydrated` flag), preventing hydration mismatches.
 *
 * Variants:
 *  - `icon`:     square icon button (Bookmark / BookmarkCheck)
 *  - `pill`:     rounded-full pill with icon + label ("Save" / "Saved")
 *  - `outline`:  bordered button matching CtaButton's outline style
 */
export function BookmarkButton({
  slug,
  title,
  variant = "icon",
  size = "md",
  className,
}: BookmarkButtonProps) {
  // `useReadingListMounted` triggers `hydrate()` on first client mount.
  // Until hydration completes, `savedSlugs` is empty, so `isSavedRaw` is
  // `false` — matching the server-rendered HTML.
  const mounted = useReadingListMounted();
  const toggle = useReadingList((s) => s.toggle);
  const reduce = useReducedMotion();

  // Subscribe to the saved state for this slug. Using a direct subscription
  // (rather than `has(slug)`) so the component re-renders on every change.
  const isSavedRaw = useReadingList((s) => s.savedSlugs.includes(slug));
  // Defensive: gate on `mounted` so the visible state cannot flip before
  // the client has hydrated, even if the store somehow rehydrates early.
  const isSaved = mounted && isSavedRaw;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(slug);
    const willBeSaved = !isSaved;
    if (willBeSaved) {
      toast.success("Saved to your reading list", {
        description: title,
      });
    } else {
      toast.success("Removed from your reading list", {
        description: title,
      });
    }
  };

  const ariaLabel = isSaved
    ? `Remove "${title}" from your reading list`
    : `Save "${title}" to your reading list`;

  // --- shared icon (animated on transition to "saved") -------------------
  const Icon = isSaved ? BookmarkCheck : Bookmark;
  const iconSize = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-5 w-5" : "h-4 w-4";

  const iconElement = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={isSaved ? "saved" : "unsaved"}
        initial={reduce ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
        transition={
          reduce
            ? { duration: 0.15 }
            : { type: "spring", stiffness: 480, damping: 18, mass: 0.6 }
        }
        className="inline-flex"
      >
        <Icon
          className={cn(iconSize, isSaved ? "text-brass" : "text-current")}
          strokeWidth={1.75}
        />
      </motion.span>
    </AnimatePresence>
  );

  // --- icon variant ------------------------------------------------------
  if (variant === "icon") {
    const iconBox =
      size === "sm" ? "h-8 w-8" : size === "lg" ? "h-11 w-11" : "h-9 w-9";
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isSaved}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={cn(
          "inline-flex items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory",
          iconBox,
          isSaved
            ? "bg-ivory/95 border-brass/60 text-brass shadow-[0_4px_14px_-4px_rgba(168,138,87,0.45)]"
            : "bg-ivory/80 border-ivory/40 text-charcoal hover:bg-ivory hover:border-brass/40",
          className,
        )}
      >
        {iconElement}
      </button>
    );
  }

  // --- pill variant ------------------------------------------------------
  if (variant === "pill") {
    const pillSize =
      size === "sm"
        ? "px-3 py-1.5 text-xs gap-1.5"
        : size === "lg"
          ? "px-5 py-2.5 text-sm gap-2"
          : "px-4 py-2 text-sm gap-1.5";
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isSaved}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={cn(
          "inline-flex items-center rounded-full border font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory",
          pillSize,
          isSaved
            ? "bg-brass/10 border-brass/50 text-brass"
            : "bg-card border-border text-charcoal hover:border-brass/40 hover:text-brass",
          className,
        )}
      >
        {iconElement}
        <span>{isSaved ? "Saved" : "Save"}</span>
      </button>
    );
  }

  // --- outline variant (matches CtaButton outline style) ----------------
  const outlineSize =
    size === "sm"
      ? "px-4 py-2 text-sm"
      : size === "lg"
        ? "px-8 py-4 text-base"
        : "px-6 py-3 text-sm";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={cn(
        "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory active:translate-y-0 active:scale-[0.98] overflow-hidden",
        outlineSize,
        isSaved
          ? "border border-brass/50 bg-brass/8 text-brass hover:bg-brass/12"
          : "border border-forest/30 text-forest hover:bg-forest hover:text-ivory hover:border-forest hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(42,58,46,0.35)]",
        className,
      )}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {iconElement}
        <span>{isSaved ? "Saved" : "Save"}</span>
      </span>
      {/* Subtle sheen sweep on hover (matches CtaButton) */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
      />
    </button>
  );
}
