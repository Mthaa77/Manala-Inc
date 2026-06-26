"use client";

import { useCookiePolicy } from "@/lib/cookie-policy-store";
import { Cookie } from "lucide-react";
import { cn } from "@/lib/utils";

interface CookiePolicyLinkProps {
  className?: string;
  /**
   * When `true` (default), renders a small Cookie icon before the label.
   * Set to `false` for inline contexts where the icon would clutter the
   * surrounding link row (e.g. dense legal-link bars).
   */
  withIcon?: boolean;
  label?: string;
}

/**
 * CookiePolicyLink
 *
 * A small client-side button that opens the global Cookie Policy modal
 * (via the `useCookiePolicy` Zustand store). Renders as an inline link
 * so it can drop into the footer's existing legal-link rows without
 * disrupting their visual rhythm.
 *
 * Why a client component: the link triggers a Zustand store update,
 * which can only happen on the client. The server-rendered output is a
 * plain-looking link; click behaviour attaches on mount.
 */
export function CookiePolicyLink({
  className,
  withIcon = true,
  label = "Cookie Policy",
}: CookiePolicyLinkProps) {
  const setOpen = useCookiePolicy((s) => s.setOpen);

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={cn(
        "inline-flex items-center gap-1.5 text-xs transition-colors hover:text-brass",
        className,
      )}
    >
      {withIcon && <Cookie className="h-3 w-3" strokeWidth={1.75} />}
      {label}
    </button>
  );
}
