"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Linkedin, Facebook, Twitter, Link2, Check, Share2 } from "lucide-react";
import { toast } from "sonner";

/**
 * Returns `false` during SSR and the first client render, then `true`
 * thereafter. Implemented via `useSyncExternalStore` so that:
 *   1. The server and the first client render agree on the value
 *      (`false`) — no hydration mismatch.
 *   2. No `setState` is called synchronously inside a `useEffect`,
 *      which would trip the `react-hooks/set-state-in-effect` lint rule
 *      and cause cascading renders.
 *
 * The no-op `subscribe` is correct here because the snapshot never
 * changes after the first client render — once we're mounted, we're
 * mounted.
 */
function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

interface ShareButtonsProps {
  title: string;
  slug: string;
}

/**
 * ShareButtons
 *
 * Renders social-share buttons (LinkedIn, Twitter/X, Facebook) and a
 * copy-link button for an insight article.
 *
 * Hydration safety: the share URL depends on `window.location.origin`,
 * which differs between server render and client mount. We therefore
 * render a stable placeholder until the client has mounted, then swap
 * in the real share URLs in a single effect-driven update. This avoids
 * the React hydration-mismatch warning that occurs when the server
 * renders `https://manala-inc.co.za/...` and the client renders
 * `http://localhost:3000/...` (or any other origin).
 *
 * Until mounted, the share anchors render with `href="#"` and
 * `aria-disabled="true"` so they remain focusable and announced as
 * disabled by assistive tech, but are non-navigating.
 */
export function ShareButtons({ title, slug }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  // `mounted` gates all client-only state (URL derivation). Stays false
  // during SSR and the first client render, then flips to true once
  // the client has hydrated — at which point the URLs swap in
  // atomically. Implemented via `useSyncExternalStore` to avoid both
  // the hydration mismatch (server vs client `window.location.origin`)
  // and the `set-state-in-effect` lint rule.
  const mounted = useMounted();
  const reduce = useReducedMotion();

  // Pre-mount we use an empty-string URL so the encoded share hrefs
  // resolve to just the share-host root (e.g. "https://www.linkedin.com/.../?url=").
  // Post-mount we use the actual origin. The href attribute on each
  // share anchor is therefore stable for any given render pass.
  const url = mounted
    ? `${window.location.origin}/insights/${slug}`
    : "";

  const shareLinks = [
    {
      label: "Share on LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      label: "Share on Twitter/X",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: "Share on Facebook",
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
  ];

  const copyLink = async () => {
    if (!mounted) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy", {
        description: "Your browser blocked clipboard access. Copy the URL from the address bar instead.",
      });
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs uppercase tracking-luxury text-stone flex items-center gap-1.5">
        <Share2 className="h-3 w-3" />
        Share
      </span>
      <div className="flex items-center gap-2">
        {shareLinks.map((link) => {
          const disabled = !mounted;
          return (
            <motion.a
              key={link.label}
              href={disabled ? "#" : link.href}
              aria-label={link.label}
              aria-disabled={disabled ? "true" : undefined}
              tabIndex={disabled ? -1 : 0}
              onClick={(e) => {
                if (disabled) e.preventDefault();
              }}
              target={disabled ? undefined : "_blank"}
              rel={disabled ? undefined : "noopener noreferrer"}
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.95 }}
              className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-stone hover:border-forest/40 hover:text-forest transition-colors"
            >
              <link.icon
                className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.5}
              />
              {/* Brass corner micro-accent on hover */}
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-brass opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.a>
          );
        })}
        <motion.button
          type="button"
          onClick={copyLink}
          disabled={!mounted}
          aria-label="Copy link"
          whileHover={reduce ? undefined : { y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.95 }}
          className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-stone hover:border-forest/40 hover:text-forest transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {copied ? (
            <Check
              className="h-4 w-4 text-forest"
              strokeWidth={2}
            />
          ) : (
            <Link2
              className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
              strokeWidth={1.5}
            />
          )}
          {/* Brass corner micro-accent on hover */}
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-brass opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        </motion.button>
      </div>
    </div>
  );
}
