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
    "bg-forest text-ivory hover:bg-forest-light shadow-sm hover:shadow-md",
  secondary:
    "bg-charcoal text-ivory hover:bg-charcoal/90 shadow-sm hover:shadow-md",
  outline:
    "border border-forest/30 text-forest hover:bg-forest hover:text-ivory hover:border-forest",
  ghost: "text-forest hover:bg-forest/5",
  brass: "bg-brass text-charcoal hover:bg-brass-light shadow-sm hover:shadow-md",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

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
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ivory",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        {withArrow && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {withArrow && <ArrowRight className="h-4 w-4" />}
    </Link>
  );
}
