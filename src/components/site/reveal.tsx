"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SubtleRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

export function SubtleReveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
}: SubtleRevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function StaggerGroup({ children, className, delay = 0 }: StaggerGroupProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delayChildren: delay }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

/**
 * Client wrapper for a motion element that participates in a parent
 * StaggerGroup's stagger animation. Allows server components to compose
 * staggered children without importing framer-motion directly.
 */
export function StaggerItem({ children, className }: StaggerItemProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

interface AnimatedSectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  /** Render the title with a vibrant jewel-tone gradient fill. */
  gradient?: boolean;
  /** Which gradient to use when gradient=true. */
  gradientVariant?:
    | "jewel"
    | "sunset"
    | "aurora"
    | "teal-amber"
    | "burgundy-brass";
  /** Override the title size. "lg" is the default; "xl" is hero-adjacent. */
  size?: "md" | "lg" | "xl";
}

const GRADIENT_CLASS: Record<
  NonNullable<AnimatedSectionHeadingProps["gradientVariant"]>,
  string
> = {
  jewel: "text-gradient-jewel",
  sunset: "text-gradient-sunset-bold",
  aurora: "text-gradient-aurora-rich",
  "teal-amber": "text-gradient-teal-amber",
  "burgundy-brass": "text-gradient-burgundy-brass",
};

const SIZE_CLASS: Record<NonNullable<AnimatedSectionHeadingProps["size"]>, string> = {
  md: "text-3xl md:text-4xl lg:text-5xl",
  lg: "text-4xl md:text-5xl lg:text-6xl",
  xl: "text-5xl md:text-6xl lg:text-7xl",
};

export function AnimatedSectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  gradient = false,
  gradientVariant = "jewel",
  size = "lg",
}: AnimatedSectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <SubtleReveal>
          <span
            className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-luxury text-brass"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
          >
            {/* Brass accent line — left of eyebrow */}
            <span
              aria-hidden="true"
              className={cn(
                "h-px bg-gradient-to-r from-transparent via-teal/40 to-brass/70",
                align === "center" ? "w-8" : "w-10"
              )}
            />
            {eyebrow}
            {/* Brass accent line — right of eyebrow (center only) */}
            {align === "center" && (
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gradient-to-l from-transparent via-teal/40 to-brass/70"
              />
            )}
          </span>
        </SubtleReveal>
      )}
      <SubtleReveal delay={0.08}>
        <h2
          className={cn(
            "font-medium leading-[1.05] text-balance text-charcoal",
            SIZE_CLASS[size],
            gradient && GRADIENT_CLASS[gradientVariant]
          )}
          style={{
            fontFamily:
              "var(--font-fraunces), var(--font-cormorant), Georgia, serif",
            letterSpacing: "-0.028em",
            fontOpticalSizing: "auto",
            fontVariationSettings: '"opsz" 60, "SOFT" 0, "WONK" 0',
            textShadow: gradient
              ? "0 1px 2px rgba(28,27,25,0.04), 0 4px 12px rgba(28,27,25,0.08), 0 16px 40px -8px rgba(28,27,25,0.12)"
              : "0 1px 2px rgba(28,27,25,0.06), 0 4px 12px rgba(28,27,25,0.10), 0 16px 40px -8px rgba(28,27,25,0.14), 0 1px 0 rgba(255,255,255,0.5)",
          }}
        >
          {title}
        </h2>
      </SubtleReveal>
      {description && (
        <SubtleReveal delay={0.16}>
          <p
            className={cn(
              "text-base md:text-lg text-stone leading-relaxed text-pretty",
              align === "center" && "max-w-2xl"
            )}
            style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
          >
            {description}
          </p>
        </SubtleReveal>
      )}
    </div>
  );
}
