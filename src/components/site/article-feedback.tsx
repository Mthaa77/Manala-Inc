"use client";

import { useSyncExternalStore, useState, useId, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ThumbsUp, ThumbsDown, Check, MessageSquareQuote } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArticleFeedbackProps {
  slug: string;
}

type Vote = "yes" | "no" | null;

const STORAGE_KEY = "manala-article-feedback";

/* ------------------------------------------------------------------ */
/*  useSyncExternalStore scaffolding for localStorage                 */
/* ------------------------------------------------------------------ */
// subscribe returns an unsubscribe function. It listens to the storage
// event so feedback given in another tab is reflected here too.
function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

// Server snapshot — always null (no localStorage on the server).
function getServerSnapshot(): Vote {
  return null;
}

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */
/**
 * Reader feedback widget rendered at the end of an article. Lets the
 * reader tap "Yes" or "No" to "Was this helpful?". The vote is stored
 * in localStorage so the user's prior choice is remembered on revisit.
 *
 * The component deliberately does NOT transmit data to a backend — the
 * firm has not configured an analytics endpoint, and silent network
 * calls would conflict with the site's privacy-first posture. The
 * widget is a UI affordance only; the storage key is namespaced and
 * contains only the slug + vote.
 *
 * Uses `useSyncExternalStore` for hydration-safe localStorage reads
 * (server snapshot returns null; client snapshot reads on demand).
 */
export function ArticleFeedback({ slug }: ArticleFeedbackProps) {
  const getClientSnapshot = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const map: Record<string, Vote> = JSON.parse(raw);
      return map[slug] ?? null;
    } catch {
      return null;
    }
  }, [slug]);
  const priorVote = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  // Local UI state — whether the user has submitted in this session.
  // Starts `false` on both server and client (avoids hydration mismatch);
  // the prior-vote read from useSyncExternalStore flips it after mount.
  const [sessionSubmitted, setSessionSubmitted] = useState(false);
  const reduce = useReducedMotion();
  const headingId = useId();

  const submitted = sessionSubmitted || priorVote !== null;

  const record = (v: Exclude<Vote, null>) => {
    setSessionSubmitted(true);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const map: Record<string, Vote> = raw ? JSON.parse(raw) : {};
      map[slug] = v;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
      // Dispatch a synthetic storage event so other open tabs update.
      window.dispatchEvent(
        new StorageEvent("storage", { key: STORAGE_KEY }),
      );
    } catch {
      // ignore storage failures
    }
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mt-10 rounded-2xl border border-border bg-ivory-warm/60 p-6 md:p-7"
      aria-labelledby={headingId}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-forest/8 border border-forest/15 text-forest">
            <MessageSquareQuote className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div>
            <h3
              id={headingId}
              className="font-serif text-base md:text-lg font-semibold text-charcoal leading-tight"
            >
              Was this article helpful?
            </h3>
            <p className="mt-1 text-xs text-stone leading-relaxed">
              Your feedback helps us refine future insights. No data leaves
              your browser.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="buttons"
                className="flex items-center gap-2"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                transition={reduce ? { duration: 0 } : { duration: 0.2 }}
              >
                <FeedbackButton
                  label="Yes, helpful"
                  icon={<ThumbsUp className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => record("yes")}
                />
                <FeedbackButton
                  label="Not really"
                  icon={<ThumbsDown className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => record("no")}
                />
              </motion.div>
            ) : (
              <motion.div
                key="thanks"
                initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={reduce ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-2 rounded-full bg-forest/[0.08] border border-forest/20 px-4 py-2"
              >
                <Check className="h-4 w-4 text-forest" aria-hidden="true" />
                <span className="text-sm font-medium text-forest">
                  {priorVote === "yes" || sessionSubmitted
                    ? "Thanks — glad it helped."
                    : "Thanks for the feedback."}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function FeedbackButton({
  label,
  icon,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300",
        "border-border bg-card text-charcoal hover:border-forest/40 hover:bg-forest hover:text-ivory hover:-translate-y-0.5 hover:shadow-md",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-warm",
      )}
    >
      <span className="transition-transform duration-300 group-hover:scale-110">
        {icon}
      </span>
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
