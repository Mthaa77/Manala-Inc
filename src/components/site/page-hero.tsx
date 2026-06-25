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
      {/* Decorative background */}
      <div className="absolute inset-0 bg-radial-spotlight pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.04] blur-3xl bg-forest pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.05] blur-3xl bg-brass pointer-events-none" />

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
              <span className="text-xs font-medium uppercase tracking-luxury text-brass">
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
    </section>
  );
}
