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
}

export function AnimatedSectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: AnimatedSectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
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
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-charcoal text-balance">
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
          >
            {description}
          </p>
        </SubtleReveal>
      )}
    </div>
  );
}
