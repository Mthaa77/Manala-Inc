"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Cookie, X, Check, Settings2, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCookiePolicy } from "@/lib/cookie-policy-store";

type CookieCategory = "necessary" | "analytics" | "marketing";

const STORAGE_KEY = "manala-cookie-consent";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [prefs, setPrefs] = useState<Record<CookieCategory, boolean>>({
    necessary: true,
    analytics: false,
    marketing: false,
  });
  const reduce = useReducedMotion();

  // Placeholder: load analytics only after consent
  // e.g. gtag, Plausible, etc. — configured via env in production
  const loadAnalyticsScripts = () => {};

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Storage disabled/unavailable (e.g. private mode). Treat as no
      // stored consent and show the banner rather than crashing.
      stored = null;
    }
    if (!stored) {
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
    try {
      const parsed = JSON.parse(stored);
      if (parsed.analytics) loadAnalyticsScripts();
    } catch {
      /* ignore */
    }
  }, []);

  const save = (consent: Record<CookieCategory, boolean>) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch (err) {
      // Persisting consent failed (storage disabled/quota). The choice
      // still applies for this session; log for diagnostics.
      console.warn("[cookie-consent] Could not persist consent choice:", err);
    }
    if (consent.analytics) loadAnalyticsScripts();
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-[80] p-3 md:p-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-consent-title"
        >
          <div className="mx-auto max-w-5xl">
            <div className="relative glass-panel rounded-2xl shadow-2xl border border-border/60 overflow-hidden">
              {/* Brass top accent strip */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/70 to-transparent"
              />
              {/* Left vertical brass accent — editorial framing */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 bottom-0 w-px bg-gradient-to-b from-brass/60 via-brass/30 to-transparent"
              />
              {/* Forest corner watermark */}
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-forest/[0.04] blur-2xl pointer-events-none"
              />
              {/* Brass corner micro-glow */}
              <div
                aria-hidden="true"
                className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-brass/[0.05] blur-2xl pointer-events-none"
              />

              {!showPrefs ? (
                <div className="flex flex-col md:flex-row items-start md:items-center gap-5 p-5 md:p-6 pl-6 md:pl-7 relative">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-forest/15 to-forest/5 flex-shrink-0 ring-1 ring-forest/10">
                      <Cookie className="h-5 w-5 text-forest" strokeWidth={1.6} />
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-brass ring-2 ring-ivory"
                      />
                    </div>
                    <div className="min-w-0">
                      <p
                        id="cookie-consent-title"
                        className="font-serif text-base md:text-lg font-semibold text-charcoal mb-1.5"
                      >
                        Cookie preferences
                      </p>
                      <p className="text-xs md:text-sm text-stone leading-relaxed max-w-xl">
                        We use necessary cookies to operate this website. With your
                        consent, we may also use analytics cookies to understand how
                        the site is used. See our{" "}
                        <a
                          href="/privacy-notice"
                          className="font-medium text-forest underline decoration-brass/40 underline-offset-2 hover:decoration-brass hover:text-forest-light transition-colors"
                        >
                          Privacy Notice
                        </a>{" "}
                        for details.
                      </p>
                      {/* Privacy summary chip row */}
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-forest/[0.04] px-2.5 py-1 text-stone">
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-forest/70" />
                          3 categories
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-brass/20 bg-brass/[0.05] px-2.5 py-1 text-stone">
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brass" />
                          1 always required
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ivory-warm/60 px-2.5 py-1 text-stone">
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-stone/50" />
                          POPIA aligned
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 w-full md:w-auto">
                    <button
                      onClick={() => setShowPrefs(true)}
                      className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-full border border-border text-charcoal hover:border-forest/40 hover:bg-ivory-warm/60 transition-all"
                    >
                      <Settings2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Manage
                    </button>
                    <button
                      onClick={() =>
                        save({ necessary: true, analytics: false, marketing: false })
                      }
                      className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-full border border-border text-charcoal hover:border-forest/40 hover:bg-ivory-warm/60 transition-all"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() =>
                        save({ necessary: true, analytics: true, marketing: true })
                      }
                      className="group flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-full bg-forest text-ivory hover:bg-forest-light transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      Accept All
                    </button>
                    <button
                      onClick={() => setVisible(false)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-stone hover:bg-ivory-warm transition-colors md:hidden"
                      aria-label="Dismiss"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-5 md:p-6 pl-6 md:pl-7 relative">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-luxury text-brass mb-1">
                        Privacy controls
                      </p>
                      <h3 className="font-serif text-lg md:text-xl font-semibold text-charcoal">
                        Manage cookie preferences
                      </h3>
                    </div>
                    <button
                      onClick={() => setShowPrefs(false)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-stone hover:bg-ivory-warm transition-colors"
                      aria-label="Back"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {(
                      [
                        {
                          key: "necessary" as const,
                          label: "Necessary",
                          desc: "Required for the website to function. Cannot be disabled.",
                          locked: true,
                        },
                        {
                          key: "analytics" as const,
                          label: "Analytics",
                          desc: "Help us understand how visitors use the site, anonymously.",
                          locked: false,
                        },
                        {
                          key: "marketing" as const,
                          label: "Marketing",
                          desc: "Used to display relevant content. Only activated with consent.",
                          locked: false,
                        },
                      ]
                    ).map((cat) => (
                      <div
                        key={cat.key}
                        className={cn(
                          "flex items-center justify-between gap-4 p-3.5 rounded-lg border transition-colors",
                          prefs[cat.key]
                            ? "border-forest/20 bg-forest/[0.03]"
                            : "border-border bg-ivory-warm/40"
                        )}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-charcoal">
                              {cat.label}
                            </p>
                            {cat.locked && (
                              <span className="text-[10px] uppercase tracking-wider text-stone/70 border border-border rounded-full px-1.5 py-0.5">
                                Required
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stone mt-0.5">{cat.desc}</p>
                        </div>
                        <button
                          onClick={() =>
                            !cat.locked &&
                            setPrefs((p) => ({ ...p, [cat.key]: !p[cat.key] }))
                          }
                          disabled={cat.locked}
                          className={cn(
                            "relative h-6 w-11 rounded-full transition-colors flex-shrink-0",
                            prefs[cat.key] ? "bg-forest" : "bg-stone/30",
                            cat.locked && "opacity-60 cursor-not-allowed"
                          )}
                          aria-label={`Toggle ${cat.label}`}
                          aria-pressed={prefs[cat.key]}
                        >
                          <span
                            className={cn(
                              "absolute top-0.5 h-5 w-5 rounded-full bg-ivory shadow-sm transition-transform",
                              prefs[cat.key] ? "translate-x-5" : "translate-x-0.5"
                            )}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-5 pt-4 border-t border-border/60">
                    <p className="text-xs text-stone leading-relaxed">
                      You can change these settings at any time by clearing your browser storage for this site.
                    </p>
                    <button
                      onClick={() => save(prefs)}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-full bg-forest text-ivory hover:bg-forest-light transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 flex-shrink-0"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      Save preferences
                    </button>
                  </div>

                  {/* View full cookie policy — opens the Cookie Policy modal */}
                  <div className="mt-3 flex justify-center sm:justify-start">
                    <button
                      type="button"
                      onClick={() => {
                        // Close the banner first so the modal (z-50) doesn't
                        // conflict with the banner (z-[80]).
                        setVisible(false);
                        // Defer the modal open to the next tick so the banner
                        // exit animation starts cleanly before the modal mounts.
                        setTimeout(() => useCookiePolicy.getState().setOpen(true), 0);
                      }}
                      className="group inline-flex items-center gap-1 text-xs font-medium text-forest hover:text-forest-light transition-colors underline decoration-brass/40 underline-offset-2 hover:decoration-brass"
                    >
                      View full cookie policy
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
