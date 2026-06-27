import Link from "next/link";
import { User, ArrowUpRight, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

interface AuthorCardProps {
  author: string;
  /** Optional short description of the firm's authorship voice */
  description?: string;
  /** Number of additional articles by the same author (passed in from the page) */
  moreFromCount?: number;
  className?: string;
  /** When true, links to the insights hub with a querystring filter pre-fill (currently
   *  we don't filter server-side, so this just links to /insights). Reserved for
   *  future per-author filter. */
  showMoreLink?: boolean;
}

/**
 * AuthorCard — a compact editorial byline card rendered at the top of the
 * article body (below the meta row, above the lead paragraph). Replaces the
 * plain "Written by" text with a structured card: avatar placeholder, role
 * badge, brief description, and a "More from this author" link.
 *
 * The avatar is a placeholder (a User icon in a circle) because the firm has
 * not yet confirmed photography. This is consistent with the team-card pattern.
 */
export function AuthorCard({
  author,
  description = "Editorial perspective from Manala & Co Incorporated — written collaboratively by the firm's multidisciplinary team and reviewed for plain-language clarity before publication.",
  moreFromCount = 0,
  className,
  showMoreLink = true,
}: AuthorCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col sm:flex-row sm:items-center gap-5 p-5 md:p-6 rounded-2xl",
        "bg-gradient-to-br from-ivory-warm/80 via-ivory-warm/40 to-transparent",
        "border border-border/60 hover:border-forest/15 transition-colors duration-500",
        className
      )}
    >
      {/* Brass top accent — fades in on hover */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Avatar placeholder */}
      <div className="relative flex-shrink-0 self-start sm:self-center">
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-forest/15 via-ivory to-brass/10 ring-1 ring-border group-hover:ring-brass/40 transition-all duration-500">
          <User className="h-6 w-6 text-forest" strokeWidth={1.4} />
          {/* Brass corner dot */}
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-brass ring-2 ring-ivory-warm"
          />
        </div>
      </div>

      {/* Author info */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
          <p className="text-[10px] font-medium uppercase tracking-luxury text-brass">
            Written by
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-forest/[0.04] px-2 py-0.5 text-[10px] font-medium text-forest">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-forest/70" />
            Editorial team
          </span>
        </div>
        <p className="font-serif text-lg font-semibold text-charcoal mb-2">
          {author}
        </p>
        <p className="text-sm text-stone leading-relaxed text-pretty line-clamp-3">
          {description}
        </p>
      </div>

      {/* Right-side actions */}
      {showMoreLink && (
        <div className="flex flex-col gap-2 self-start sm:self-center flex-shrink-0">
          <Link
            href="/insights"
            className="group/btn inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-light transition-colors"
          >
            <span className="relative">
              {moreFromCount > 0
                ? `More from ${author.split(" ")[0]}`
                : "Browse insights"}
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-500 group-hover/btn:w-full"
              />
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
          <Link
            href="/contact"
            className="group/btn inline-flex items-center gap-1.5 text-xs text-stone hover:text-forest transition-colors"
          >
            <Mail className="h-3 w-3 text-brass" />
            <span className="relative">
              Discuss this matter
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass/50 transition-all duration-500 group-hover/btn:w-full"
              />
            </span>
          </Link>
        </div>
      )}

      {/* Corner brass accents — decorative */}
      <div
        aria-hidden="true"
        className="absolute top-3 right-3 hidden md:flex flex-col items-end gap-1 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      >
        <div className="w-6 h-px bg-brass/40" />
        <div className="w-3 h-px bg-brass/30" />
      </div>
    </div>
  );
}
