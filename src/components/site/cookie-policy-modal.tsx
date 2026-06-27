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
import { Check, ShieldCheck, BarChart3, Megaphone, ExternalLink, Printer } from "lucide-react";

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

  // Open a clean printable window with the full cookie policy and trigger
  // print. This gives users a "Save as PDF" option for their records —
  // useful for POPIA compliance evidence and for offline reference.
  const printPolicy = () => {
    const consentState = CATEGORIES.map((cat) => {
      const isOn = prefs[cat.key];
      return `<tr>
        <td>${cat.label}</td>
        <td>${cat.locked ? "Always required" : isOn ? "Consented" : "Declined"}</td>
      </tr>`;
    }).join("");

    const categoryHtml = CATEGORIES.map((cat) => {
      const isOn = prefs[cat.key];
      const cookieRows = cat.cookies
        .map(
          (c) => `<tr>
            <td><code>${c.name}</code></td>
            <td>${c.purpose}</td>
            <td>${c.duration}</td>
            <td>${c.type}</td>
          </tr>`,
        )
        .join("");
      return `<section class="category">
        <h2>${cat.label} <span class="status ${cat.locked ? "locked" : isOn ? "on" : "off"}">${cat.locked ? "Always required" : isOn ? "On" : "Off"}</span></h2>
        <p>${cat.description}</p>
        <table>
          <thead><tr><th>Cookie</th><th>Purpose</th><th>Duration</th><th>Type</th></tr></thead>
          <tbody>${cookieRows}</tbody>
        </table>
      </section>`;
    }).join("");

    const dateStr = new Date().toLocaleDateString("en-ZA", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Manala & Co — Cookie Policy</title>
<style>
  @page { margin: 2cm 2.5cm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #1C1B19; line-height: 1.6; max-width: 720px; margin: 0 auto; padding: 2rem 0; }
  .masthead { border-bottom: 2px solid #2A3A2E; padding-bottom: 1rem; margin-bottom: 2rem; }
  .masthead .firm { font-size: 1.5rem; font-weight: 700; color: #2A3A2E; margin: 0; }
  .masthead .tagline { font-family: Arial, sans-serif; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.15em; color: #A88A57; margin: 0.25rem 0 0; }
  h1 { font-size: 1.6rem; margin: 0 0 0.5rem; }
  .intro { font-size: 0.9rem; color: #4A463F; margin: 0 0 1.5rem; }
  .consent-box { background: #F6F2EA; border: 1px solid #E5DDD0; border-radius: 8px; padding: 1rem 1.25rem; margin-bottom: 2rem; }
  .consent-box h2 { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.1em; color: #8C8579; margin: 0 0 0.5rem; font-family: Arial, sans-serif; }
  .consent-box table { width: 100%; font-size: 0.85rem; }
  .consent-box td { padding: 0.2rem 0; }
  .consent-box td:first-child { font-weight: 600; width: 40%; }
  .category { padding: 1.25rem 0; border-bottom: 1px solid #E5DDD0; break-inside: avoid; }
  .category:last-of-type { border-bottom: none; }
  .category h2 { font-size: 1.2rem; margin: 0 0 0.5rem; }
  .category h2 .status { font-family: Arial, sans-serif; font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.08em; padding: 0.15rem 0.5rem; border-radius: 999px; font-weight: 600; margin-left: 0.5rem; vertical-align: middle; }
  .status.locked { background: #E5DDD0; color: #8C8579; }
  .status.on { background: #DDE6DF; color: #2A3A2E; }
  .status.off { background: #F0EBE0; color: #8C8579; }
  .category p { font-size: 0.88rem; color: #4A463F; margin: 0 0 0.75rem; }
  table { width: 100%; border-collapse: collapse; font-size: 0.8rem; }
  th { text-align: left; font-family: Arial, sans-serif; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.05em; color: #8C8579; padding: 0.4rem 0.5rem; border-bottom: 1px solid #E5DDD0; }
  td { padding: 0.4rem 0.5rem; border-bottom: 1px solid #F0EBE0; vertical-align: top; }
  code { font-family: "Courier New", monospace; font-size: 0.78rem; color: #2A3A2E; }
  .footer { margin-top: 3rem; padding-top: 1rem; border-top: 1px solid #E5DDD0; font-family: Arial, sans-serif; font-size: 0.7rem; color: #8C8579; }
  .footer p { margin: 0.2rem 0; }
  .no-print { text-align: center; margin-bottom: 2rem; }
  .no-print button { font-family: Arial, sans-serif; background: #2A3A2E; color: #F6F2EA; border: none; padding: 0.6rem 1.5rem; border-radius: 999px; font-size: 0.85rem; cursor: pointer; }
  @media print { body { padding: 0; } .no-print { display: none; } }
</style>
</head>
<body>
  <div class="no-print"><button onclick="window.print()">Print / Save as PDF</button></div>
  <header class="masthead">
    <p class="firm">Manala &amp; Co Incorporated</p>
    <p class="tagline">Pretoria Multidisciplinary Law Firm</p>
  </header>
  <h1>Cookie Policy</h1>
  <p class="intro">Detailed information about the cookies and similar technologies used on this website. This policy is aligned with POPIA (Protection of Personal Information Act 4 of 2013) and our Privacy Notice.</p>
  <div class="consent-box">
    <h2>Your current consent state</h2>
    <table>${consentState}</table>
    <p style="font-size: 0.75rem; color: #8C8579; margin: 0.5rem 0 0;">Recorded on ${dateStr}</p>
  </div>
  ${categoryHtml}
  <div class="footer">
    <p><strong>Manala &amp; Co Incorporated</strong> — Menlyn Maine, Pretoria</p>
    <p>This cookie policy was generated on ${dateStr}. For the full privacy notice, visit manala-inc.co.za/privacy-notice</p>
    <p>Changes to your consent can be made at any time via the cookie banner on this site.</p>
  </div>
  <script>window.addEventListener('load', function() { setTimeout(function() { window.print(); }, 300); });</script>
</body>
</html>`;

    const printWindow = window.open("", "_blank", "width=720,height=900");
    if (!printWindow) {
      // Pop-up blocked — fall back to alerting the user.
      alert("Please allow pop-ups to print the cookie policy.");
      return;
    }
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={printPolicy}
            className="inline-flex items-center gap-1.5 text-xs text-stone hover:text-forest transition-colors"
          >
            <Printer className="h-3 w-3" />
            Print / Save as PDF
          </button>
          <a
            href="/privacy-notice"
            className="inline-flex items-center gap-1 text-xs text-stone hover:text-forest transition-colors"
          >
            Read full Privacy Notice
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </>
  );
}
