"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Scale, ShieldCheck, TrendingUp, FileSearch, BadgeCheck } from "lucide-react";

interface TrustIndicator {
  icon: typeof Scale;
  label: string;
  description: string;
}

const indicators: TrustIndicator[] = [
  {
    icon: Scale,
    label: "Legal Practice Council",
    description:
      "Subject to the rules and ethical standards of the Legal Practice Council of South Africa",
  },
  {
    icon: ShieldCheck,
    label: "POPIA Compliant",
    description:
      "Compliant with the Protection of Personal Information Act 2013",
  },
  {
    icon: TrendingUp,
    label: "B-BBEE Aligned",
    description:
      "A majority black-owned firm aligned with B-BBEE transformation objectives",
  },
  {
    icon: FileSearch,
    label: "PAIA Accessible",
    description:
      "Promotion of Access to Information Act manual available upon request",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const iconPulseVariants = {
  hidden: { scale: 1 },
  visible: {
    scale: [1, 1.08, 1],
    transition: {
      duration: 0.6,
      delay: 0.3,
      ease: "easeInOut",
    },
  },
};

export function TrustIndicators() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Professional trust and compliance indicators"
      className="relative py-16 md:py-20 border-y border-border/40 bg-gradient-to-r from-ivory via-ivory-warm/20 to-ivory overflow-hidden"
    >
      {/* Decorative brass hairline — top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px brass-line"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 relative">
          {/* Brass vertical dividers between cards (desktop only) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-1/4 w-px bg-gradient-to-b from-transparent via-brass/30 to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-2/4 w-px bg-gradient-to-b from-transparent via-brass/30 to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-3/4 w-px bg-gradient-to-b from-transparent via-brass/30 to-transparent"
          />

          {indicators.map((indicator, i) => {
            const Icon = indicator.icon;

            if (prefersReducedMotion) {
              return (
                <div
                  key={indicator.label}
                  className="group relative p-6 rounded-xl border border-border bg-card overflow-hidden transition-all duration-500 hover:border-forest/30 hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.15)] hover:-translate-y-1"
                >
                  {/* Brass accent line on top */}
                  <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
                    <div className="absolute inset-0 brass-line" />
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-forest/8 text-forest transition-all duration-500 group-hover:bg-forest group-hover:text-ivory">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-semibold text-charcoal">
                          {indicator.label}
                        </span>
                        <BadgeCheck
                          className="h-4 w-4 text-brass flex-shrink-0"
                          strokeWidth={1.5}
                          aria-label="Verified"
                        />
                      </div>
                      <p className="text-xs text-charcoal-soft leading-relaxed mt-1">
                        {indicator.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <motion.div
                key={indicator.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={cardVariants}
                className="group relative p-6 rounded-xl border border-border bg-card overflow-hidden transition-all duration-500 hover:border-forest/30 hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.15)] hover:-translate-y-1"
              >
                {/* Brass accent line on top — slides in on hover */}
                <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
                  <div className="absolute inset-0 brass-line translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
                </div>

                <div className="flex items-start gap-4">
                  <motion.div
                    variants={iconPulseVariants}
                    className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-forest/8 text-forest transition-all duration-500 group-hover:bg-forest group-hover:text-ivory"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-charcoal">
                        {indicator.label}
                      </span>
                      <BadgeCheck
                        className="h-4 w-4 text-brass flex-shrink-0"
                        strokeWidth={1.5}
                        aria-label="Verified"
                      />
                    </div>
                    <p className="text-xs text-charcoal-soft leading-relaxed mt-1">
                      {indicator.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Decorative brass hairline — bottom */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px brass-line"
      />
    </section>
  );
}
