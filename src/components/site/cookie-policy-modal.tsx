"use client";

import { useState } from "react";
import { useCookiePolicy } from "@/lib/cookie-policy-store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Check, ShieldCheck, BarChart3, Megaphone, ExternalLink } from "lucide-react";

type CookieCategory = "necessary" | "analytics" | "marketing";

const STORAGE_KEY = "manala-cookie-consent";

interface CookieRow {
  name: string;
  purpose: string;
  duration: string;
  type: "First-party" | "Third-party";
}

interface CategoryDef {
  key: CookieCategory;
  label: string;
  icon: typeof Check;
  description: string;
  cookies: CookieRow[];
  locked: boolean;
}

const CATEGORIES: CategoryDef[] = [
  {
    key: "necessary",
    label: "Necessary",
    icon: ShieldCheck,
    description:
      "Cookies required for the website to function correctly. They enable core functionality such as security, network management and your cookie consent preferences. The website cannot function properly without these cookies.",
    cookies: [
      {
        name: "manala-cookie-consent",
        purpose: "Stores your cookie category preferences (necessary / analytics / marketing).",
        duration: "1 year",
        type: "First-party",
      },
    ],
    locked: true,
  },
  {
    key: "analytics",
    label: "Analytics",
    icon: BarChart3,
    description:
      "Anonymous analytics cookies help us understand how visitors interact with the website so we can improve content and usability. No personally identifiable information is collected. Currently no analytics scripts are loaded — if you grant consent, an anonymous analytics provider (such as Plausible) may be activated in future.",
    cookies: [
      {
        name: "(if activated) Anonymous session hash",
        purpose: "Aggregated page-view and visit-duration statistics.",
        duration: "2 years",
        type: "First-party",
      },
    ],
    locked: false,
  },
  {
    key: "marketing",
    label: "Marketing",
    icon: Megaphone,
    description:
      "Marketing cookies may be used to measure the effectiveness of campaigns and to display relevant content. Currently no marketing scripts are loaded — if you grant consent, a conversion-tracking tag (such as LinkedIn Insight Tag) may be activated in future.",
    cookies: [
      {
        name: "(if activated) LinkedIn Insight Tag",
        purpose: "Conversion tracking and audience measurement.",
        duration: "90 days",
        type: "Third-party",
      },
    ],
    locked: false,
  },
];

const DEFAULT_PREFS: Record<CookieCategory, boolean> = {
  necessary: true,
  analytics: false,
  marketing: false,
};

/**
 * CookiePolicyModal
 *
 * A premium-styled detail modal that lists every cookie category, the
 * specific cookies in each category, and per-category consent state.
 * Reads from and writes to the same `manala-cookie-consent` localStorage
 * key as the existing consent banner — so changes here are immediately
 * reflected across the site.
 *
 * Opened via the `useCookiePolicy` Zustand store, which can be triggered
 * from the footer "Cookie Policy" link, from the cookie-consent banner's
 * "Manage" preferences panel, or from any other surface that needs to
 * surface detailed cookie info.
 *
 * Hydration safety: the outer component only reads the `open` flag from
 * the Zustand store (default false). When closed, the body is not
 * rendered. When opened (client-only — the user has to click something),
 * the body mounts and its `useState` lazy initializer reads localStorage.
 * The server and first client render therefore agree on "closed" → no
 * hydration mismatch.
 */
export function CookiePolicyModal() {
  const open = useCookiePolicy((s) => s.open);
  const setOpen = useCookiePolicy((s) => s.setOpen);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-h-[85vh] overflow-y-auto sm:max-w-2xl"
        // Slot into the existing z-stack: the cookie banner is z-80, the
        // mobile menu is z-70, the navbar is z-50. The Dialog defaults to
        // z-50 — bumping to z-[90] ensures the modal sits above the
        // banner when opened from the banner's "Manage" panel.
        style={{ zIndex: 90 }}
      >
        {/* Body is mounted only when `open` is true, so its useState
            lazy initializer (which reads localStorage) only runs on the
            client, after the user has explicitly opened the modal. */}
        {open && <CookiePolicyModalBody />}
      </DialogContent>
    </Dialog>
  );
}

function CookiePolicyModalBody() {
  const setOpen = useCookiePolicy((s) => s.setOpen);

  // Lazy initializer reads localStorage on mount (client-only). Since
  // this component only mounts after `open` becomes true (which only
  // happens client-side, via a user click), there's no hydration risk.
  const [prefs, setPrefs] = useState<Record<CookieCategory, boolean>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<
          Record<CookieCategory, boolean>
        >;
        return {
          necessary: true, // always-on regardless of stored value
          analytics: !!parsed.analytics,
          marketing: !!parsed.marketing,
        };
      }
    } catch {
      /* ignore parse errors — defaults remain */
    }
    return DEFAULT_PREFS;
  });

  const save = (next: Record<CookieCategory, boolean>) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      // Dispatch a synthetic storage event so any other open tabs (and
      // the consent banner's stored-consent subscriber) pick up the change.
      window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
    } catch {
      /* storage unavailable (private mode) — non-fatal */
    }
    setOpen(false);
  };

  return (
    <>
      <DialogHeader>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest/10 ring-1 ring-forest/15"
          >
            <ShieldCheck className="h-4 w-4 text-forest" strokeWidth={1.75} />
          </span>
          <DialogTitle className="font-serif text-xl text-charcoal">
            Cookie Policy
          </DialogTitle>
        </div>
        <DialogDescription className="text-stone leading-relaxed">
          Detailed information about the cookies and similar technologies we
          use on this website. This policy is aligned with POPIA and our{" "}
          <a
            href="/privacy-notice"
            className="font-medium text-forest underline decoration-brass/40 underline-offset-2 hover:decoration-brass transition-colors"
          >
            Privacy Notice
          </a>
          .
        </DialogDescription>
      </DialogHeader>

      {/* Category sections */}
      <div className="mt-6 space-y-5">
        {CATEGORIES.map((cat) => {
          const isOn = prefs[cat.key];
          const Icon = cat.icon;
          return (
            <section
              key={cat.key}
              className={cn(
                "rounded-xl border p-5 transition-colors",
                isOn
                  ? "border-forest/20 bg-forest/[0.03]"
                  : "border-border bg-ivory-warm/40",
              )}
            >
              {/* Section header */}
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex h-9 w-9 items-center justify-center rounded-full flex-shrink-0 transition-colors",
                      isOn
                        ? "bg-forest/12 text-forest"
                        : "bg-ivory-warm text-stone",
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-serif text-base font-semibold text-charcoal">
                        {cat.label}
                      </h3>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider",
                          cat.locked
                            ? "border-stone/30 text-stone/70"
                            : isOn
                              ? "border-forest/30 bg-forest/10 text-forest"
                              : "border-border text-stone/60",
                        )}
                      >
                        {cat.locked ? (
                          "Always required"
                        ) : isOn ? (
                          <>
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                            On
                          </>
                        ) : (
                          "Off"
                        )}
                      </span>
                    </div>
                  </div>
                </div>
                {/* Toggle */}
                <button
                  type="button"
                  onClick={() =>
                    !cat.locked &&
                    setPrefs((p) => ({ ...p, [cat.key]: !p[cat.key] }))
                  }
                  disabled={cat.locked}
                  aria-label={`Toggle ${cat.label} cookies`}
                  aria-pressed={isOn}
                  className={cn(
                    "relative h-6 w-11 flex-shrink-0 rounded-full transition-colors",
                    isOn ? "bg-forest" : "bg-stone/30",
                    cat.locked && "opacity-60 cursor-not-allowed",
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-5 w-5 rounded-full bg-ivory shadow-sm transition-transform",
                      isOn ? "translate-x-5" : "translate-x-0.5",
                    )}
                  />
                </button>
              </div>

              {/* Description */}
              <p className="text-xs text-stone leading-relaxed mb-3">
                {cat.description}
              </p>

              {/* Cookie list */}
              <div className="rounded-lg border border-border/60 bg-card/50 overflow-hidden">
                <table className="w-full text-xs">
                  <thead className="bg-ivory-warm/60">
                    <tr className="text-left text-stone/70">
                      <th className="px-3 py-2 font-medium">Cookie</th>
                      <th className="px-3 py-2 font-medium">Purpose</th>
                      <th className="px-3 py-2 font-medium">Duration</th>
                      <th className="px-3 py-2 font-medium">Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {cat.cookies.map((cookie) => (
                      <tr key={cookie.name} className="text-stone">
                        <td className="px-3 py-2 font-mono text-[11px] text-charcoal">
                          {cookie.name}
                        </td>
                        <td className="px-3 py-2">{cookie.purpose}</td>
                        <td className="px-3 py-2 whitespace-nowrap">
                          {cookie.duration}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap">
                          {cookie.type}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-5 border-t border-border space-y-3">
        <p className="text-xs text-stone leading-relaxed">
          You can change these settings at any time via the cookie banner
          (which re-appears if you clear your browser storage) or by returning
          to this dialog. Changes take effect immediately upon saving.
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2">
          <button
            type="button"
            onClick={() =>
              save({ necessary: true, analytics: false, marketing: false })
            }
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-full border border-border text-charcoal hover:border-forest/40 hover:bg-ivory-warm/60 transition-all"
          >
            Reject all optional
          </button>
          <button
            type="button"
            onClick={() => save(prefs)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-full border border-border text-charcoal hover:border-forest/40 hover:bg-ivory-warm/60 transition-all"
          >
            Save current
          </button>
          <button
            type="button"
            onClick={() =>
              save({ necessary: true, analytics: true, marketing: true })
            }
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-full bg-forest text-ivory hover:bg-forest-light transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            Accept all
          </button>
        </div>
        <a
          href="/privacy-notice"
          className="inline-flex items-center gap-1 text-xs text-stone hover:text-forest transition-colors"
        >
          Read full Privacy Notice
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </>
  );
}
