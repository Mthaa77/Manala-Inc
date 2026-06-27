"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CountUp } from "@/components/site/count-up";
import type { Insight } from "@/data/insights";
import { estimateReadingTime } from "@/lib/reading-time";

interface InsightsStatsProps {
  insights: Insight[];
}

interface StatItem {
  /** Numeric value for count-up animation. */
  value: number;
  /** Final display string (used for aria-label + non-animated fallback). */
  formatted: string;
  /** CountUp suffix (e.g. " min"). Empty for compound displays. */
  suffix?: string;
  /** Whether this stat is a compound display (e.g. "1 hrs 23 min") that
   *  CountUp cannot animate, so it's rendered as a static string. */
  isCompound?: boolean;
  /** Human-readable label below the number. */
  label: string;
}

/**
 * Stats banner for the /insights hub page.
 *
 * Renders a horizontal row of 4 stats (Total insights, Total reading
 * time, Practice areas covered, Categories) separated by subtle vertical
 * dividers. On mobile it collapses into a 2×2 grid.
 *
 * Numbers animate up from 0 when scrolled into view (CountUp), with a
 * reduced-motion fallback that renders the final value immediately.
 */
export function InsightsStats({ insights }: InsightsStatsProps) {
  const reduce = useReducedMotion();

  // --- compute stats -------------------------------------------------------
  const totalInsights = insights.length;

  const totalMinutes = insights.reduce(
    (sum, insight) => sum + estimateReadingTime(insight.content).minutes,
    0,
  );

  const uniquePracticeAreas = new Set(
    insights
      .map((insight) => insight.practiceArea)
      .filter((slug): slug is string => typeof slug === "string" && slug.length > 0),
  ).size;

  const uniqueCategories = new Set(
    insights.map((insight) => insight.category),
  ).size;

  // --- format total reading time ------------------------------------------
  // < 60 min  → "23 min"
  // >= 60 min → "1 hrs 23 min"
  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;
  const totalReadingTimeFormatted =
    hours > 0 ? `${hours} hrs ${remainingMinutes} min` : `${totalMinutes} min`;

  const stats: StatItem[] = [
    {
      value: totalInsights,
      formatted: String(totalInsights),
      label: "Insights",
    },
    {
      value: totalMinutes,
      formatted: totalReadingTimeFormatted,
      suffix: " min",
      isCompound: hours > 0,
      label: "Reading time",
    },
    {
      value: uniquePracticeAreas,
      formatted: String(uniquePracticeAreas),
      label: "Practice areas",
    },
    {
      value: uniqueCategories,
      formatted: String(uniqueCategories),
      label: "Categories",
    },
  ];

  return (
    <section
      data-insights-stats
      aria-label="Insights library at a glance"
      className="relative border-y border-border/60 bg-gradient-to-b from-ivory-warm/60 to-ivory"
    >
      {/* Brass accent line at top of container */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 md:py-16">
        <ul
          role="list"
          className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 md:divide-x md:divide-border/60"
        >
          {stats.map((stat, idx) => (
            <li
              key={stat.label}
              aria-label={`${stat.label}: ${stat.formatted}`}
              className="flex flex-col items-center text-center md:px-6"
            >
              <motion.div
                data-stat-value
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-serif text-3xl md:text-4xl font-semibold tabular-nums text-charcoal leading-none"
              >
                {stat.isCompound ? (
                  // Compound strings (e.g. "1 hrs 23 min") can't be animated
                  // by CountUp, so we render them statically. The motion.div
                  // above still provides the entrance animation.
                  <span>{stat.formatted}</span>
                ) : (
                  <CountUp
                    value={stat.value}
                    suffix={stat.suffix}
                    duration={1.6}
                    delay={idx * 0.1}
                    className="block"
                  />
                )}
              </motion.div>
              <motion.span
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                data-stat-label
                className="mt-3 text-xs uppercase tracking-luxury text-stone"
              >
                {stat.label}
              </motion.span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
