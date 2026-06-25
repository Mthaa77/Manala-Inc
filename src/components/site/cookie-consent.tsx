"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Cookie, X, Check, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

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
    const stored = localStorage.getItem(STORAGE_KEY);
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    if (consent.analytics) loadAnalyticsScripts();
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-[80] p-4 md:p-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto max-w-5xl">
            <div className="glass-panel rounded-2xl shadow-2xl border border-border/60 overflow-hidden">
              {!showPrefs ? (
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 p-5 md:p-6">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest/10 flex-shrink-0">
                      <Cookie className="h-5 w-5 text-forest" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-charcoal mb-1">
                        Cookie preferences
                      </p>
                      <p className="text-xs text-stone leading-relaxed max-w-xl">
                        We use necessary cookies to operate this website. With your
                        consent, we may also use analytics cookies to understand how
                        the site is used. See our{" "}
                        <a href="/privacy-notice" className="text-forest underline hover:text-forest-light">
                          Privacy Notice
                        </a>{" "}
                        for details.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 w-full md:w-auto">
                    <button
                      onClick={() => setShowPrefs(true)}
                      className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-full border border-border text-charcoal hover:bg-ivory-warm transition-colors"
                    >
                      <Settings2 className="h-3.5 w-3.5" />
                      Manage
                    </button>
                    <button
                      onClick={() =>
                        save({ necessary: true, analytics: false, marketing: false })
                      }
                      className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-full border border-border text-charcoal hover:bg-ivory-warm transition-colors"
                    >
                      Reject Non-Essential
                    </button>
                    <button
                      onClick={() =>
                        save({ necessary: true, analytics: true, marketing: true })
                      }
                      className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors"
                    >
                      <Check className="h-3.5 w-3.5" />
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
                <div className="p-5 md:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      Manage cookie preferences
                    </h3>
                    <button
                      onClick={() => setShowPrefs(false)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-stone hover:bg-ivory-warm transition-colors"
                      aria-label="Back"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="space-y-3">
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
                        className="flex items-center justify-between gap-4 p-3 rounded-lg bg-ivory-warm/50"
                      >
                        <div>
                          <p className="text-sm font-medium text-charcoal">
                            {cat.label}
                          </p>
                          <p className="text-xs text-stone">{cat.desc}</p>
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
                  <div className="flex justify-end gap-2 mt-5">
                    <button
                      onClick={() => save(prefs)}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors"
                    >
                      Save preferences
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
