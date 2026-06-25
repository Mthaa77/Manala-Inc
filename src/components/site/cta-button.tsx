import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "brass";
type Size = "sm" | "md" | "lg";

interface CtaButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  withArrow?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-forest text-ivory hover:bg-forest-light shadow-[0_2px_8px_-2px_rgba(42,58,46,0.35)] hover:shadow-[0_12px_28px_-8px_rgba(42,58,46,0.5)] hover:-translate-y-0.5",
  secondary:
    "bg-charcoal text-ivory hover:bg-charcoal/90 shadow-[0_2px_8px_-2px_rgba(28,27,25,0.35)] hover:shadow-[0_12px_28px_-8px_rgba(28,27,25,0.45)] hover:-translate-y-0.5",
  outline:
    "border border-forest/30 text-forest hover:bg-forest hover:text-ivory hover:border-forest hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(42,58,46,0.35)]",
  ghost:
    "text-forest hover:bg-forest/5 hover:-translate-y-0.5",
  brass:
    "bg-brass text-charcoal hover:bg-brass-light shadow-[0_2px_8px_-2px_rgba(168,138,87,0.4)] hover:shadow-[0_12px_28px_-8px_rgba(168,138,87,0.55)] hover:-translate-y-0.5",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const baseClasses =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory active:translate-y-0 active:scale-[0.98] overflow-hidden";

export function CtaButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  withArrow = false,
}: CtaButtonProps) {
  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  // Subtle sheen sweep on hover (skipped for ghost variant to keep it minimal)
  const sheen =
    variant === "ghost" ? null : (
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
      />
    );

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {withArrow && (
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
        )}
      </span>
      {sheen}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
