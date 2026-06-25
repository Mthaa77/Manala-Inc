"use client";

import { type ReactNode } from "react";
import { SubtleReveal } from "./reveal";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  align?: "left" | "center";
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  breadcrumbs,
  align = "left",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ivory pt-32 pb-16 md:pt-40 md:pb-24 grain-overlay">
      {/* Atmospheric depth stack */}
      <div className="absolute inset-0 bg-radial-spotlight pointer-events-none" />
      {/* Forest ambient orb (top-right) */}
      <div
        aria-hidden="true"
        className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] rounded-full opacity-[0.05] blur-3xl bg-forest pointer-events-none"
      />
      {/* Brass ambient orb (bottom-left) */}
      <div
        aria-hidden="true"
        className="absolute bottom-[-150px] left-[-50px] w-[500px] h-[500px] rounded-full opacity-[0.06] blur-3xl bg-brass pointer-events-none"
      />

      {/* Architectural vertical hairlines */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 600"
        fill="none"
      >
        <line x1="200" y1="0" x2="200" y2="600" stroke="#1C1B19" strokeWidth="0.6" />
        <line x1="1000" y1="0" x2="1000" y2="600" stroke="#1C1B19" strokeWidth="0.6" />
        <line x1="0" y1="120" x2="1200" y2="120" stroke="#A88A57" strokeWidth="0.4" opacity="0.5" />
        <line x1="0" y1="480" x2="1200" y2="480" stroke="#A88A57" strokeWidth="0.4" opacity="0.5" />
      </svg>

      {/* Corner brass accents — editorial framing (desktop only) */}
      <div
        aria-hidden="true"
        className="absolute top-24 left-6 lg:left-8 hidden md:block pointer-events-none"
      >
        <div className="flex flex-col gap-1">
          <div className="w-10 h-px bg-brass/40" />
          <div className="w-5 h-px bg-brass/30" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-24 right-6 lg:right-8 hidden md:block pointer-events-none"
      >
        <div className="flex flex-col items-end gap-1">
          <div className="w-5 h-px bg-brass/30" />
          <div className="w-10 h-px bg-brass/40" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <SubtleReveal className="mb-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-sm text-stone">
                <li>
                  <Link
                    href="/"
                    className="hover:text-forest transition-colors inline-flex items-center"
                  >
                    <Home className="h-3.5 w-3.5" />
                  </Link>
                </li>
                {breadcrumbs.map((crumb, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <ChevronRight className="h-3.5 w-3.5 text-stone/50" />
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-forest transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-charcoal/70">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </SubtleReveal>
        )}

        <div
          className={cn(
            "flex flex-col gap-6",
            align === "center" && "items-center text-center"
          )}
        >
          {eyebrow && (
            <SubtleReveal>
              <span className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-luxury text-brass">
                <span
                  aria-hidden="true"
                  className="inline-block w-8 h-px bg-brass/60"
                />
                {eyebrow}
              </span>
            </SubtleReveal>
          )}
          <SubtleReveal delay={0.08}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] text-charcoal text-balance max-w-4xl">
              {title}
            </h1>
          </SubtleReveal>
          {description && (
            <SubtleReveal delay={0.16}>
              <p
                className={cn(
                  "text-lg md:text-xl text-stone leading-relaxed text-pretty",
                  align === "center" ? "max-w-2xl" : "max-w-3xl"
                )}
              >
                {description}
              </p>
            </SubtleReveal>
          )}
          {children && <SubtleReveal delay={0.24}>{children}</SubtleReveal>}
        </div>
      </div>

      {/* Bottom brass hairline accent — separates hero from content */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent"
      />
    </section>
  );
}
