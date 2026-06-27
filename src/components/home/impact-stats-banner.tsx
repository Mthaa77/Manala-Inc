"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CountUp } from "@/components/site/count-up";

/* -------------------------------------------------------------------------- */
/* Data                                                                       */
/* -------------------------------------------------------------------------- */

const stats = [
  {
    value: 5,
    suffix: "",
    label: "Core Practice Areas",
    sub: "Employment, competition, litigation, public law, forensics",
  },
  {
    value: 2,
    suffix: "",
    label: "Integrated Disciplines",
    sub: "Legal + financial/accounting perspective",
  },
  {
    value: 100,
    suffix: "%",
    label: "Majority Black-Owned",
    sub: "Transformation-led positioning",
  },
  {
    value: 1,
    suffix: "",
    label: "Coordinated Team",
    sub: "Single mandate, integrated advice",
  },
  {
    value: 3,
    suffix: "",
    label: "Legal Professionals",
    sub: "Experienced attorneys and counsel",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export function ImpactStatsBanner() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Firm impact and credentials"
      className="relative border-y border-border/60 bg-ivory-warm/30 overflow-hidden"
    >
      {/* Subtle architectural SVG guide lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 400"
        fill="none"
        aria-hidden="true"
      >
        <line x1="240" y1="0" x2="240" y2="400" stroke="#1C1B19" strokeWidth="1" />
        <line x1="480" y1="0" x2="480" y2="400" stroke="#1C1B19" strokeWidth="1" />
        <line x1="720" y1="0" x2="720" y2="400" stroke="#1C1B19" strokeWidth="1" />
        <line x1="960" y1="0" x2="960" y2="400" stroke="#1C1B19" strokeWidth="1" />
      </svg>

      {/* Faint brass gradient sweep */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          background:
            "linear-gradient(135deg, transparent 30%, rgba(168,138,87,0.35) 50%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle brass horizontal line above stats */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-20">
        {/* Stagger container */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={reduceMotion ? undefined : { opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Desktop: horizontal row of 5 with dividers */}
          <div className="hidden md:flex items-stretch justify-between gap-0">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex items-stretch flex-1">
                {/* Stat block */}
                <motion.div
                  className="group flex-1 flex flex-col items-center text-center px-4 lg:px-6"
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {/* Animated counter */}
                  <div className="font-serif text-5xl lg:text-6xl font-semibold text-forest transition-all duration-500 group-hover:scale-105 group-hover:text-forest-light">
                    <CountUp
                      value={stat.value}
                      suffix={stat.suffix}
                      duration={1.6}
                      delay={i * 0.1}
                    />
                  </div>

                  {/* Decorative dot pattern */}
                  <div
                    className="flex items-center justify-center gap-1 mt-3 mb-3"
                    aria-hidden="true"
                  >
                    <span className="h-1 w-1 rounded-full bg-brass/40" />
                    <span className="h-1 w-1 rounded-full bg-brass/60" />
                    <span className="h-1 w-1 rounded-full bg-brass/40" />
                  </div>

                  {/* Label */}
                  <p className="text-sm font-medium text-charcoal mt-2">
                    {stat.label}
                  </p>

                  {/* Sub-description */}
                  <p className="text-xs text-stone leading-relaxed mt-1 max-w-[180px]">
                    {stat.sub}
                  </p>
                </motion.div>

                {/* Brass vertical divider (between items, not after last) */}
                {i < stats.length - 1 && (
                  <div
                    className="h-16 w-px bg-border/40 self-center flex-shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Mobile: 2-column grid, 5th item spanning full width */}
          <div className="grid grid-cols-2 gap-8 md:hidden">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className={`group flex flex-col items-center text-center ${
                  i === 4 ? "col-span-2" : ""
                }`}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Animated counter */}
                <div className="font-serif text-5xl font-semibold text-forest transition-all duration-500 group-hover:scale-105 group-hover:text-forest-light">
                  <CountUp
                    value={stat.value}
                    suffix={stat.suffix}
                    duration={1.6}
                    delay={i * 0.1}
                  />
                </div>

                {/* Decorative dot pattern */}
                <div
                  className="flex items-center justify-center gap-1 mt-3 mb-3"
                  aria-hidden="true"
                >
                  <span className="h-1 w-1 rounded-full bg-brass/40" />
                  <span className="h-1 w-1 rounded-full bg-brass/60" />
                  <span className="h-1 w-1 rounded-full bg-brass/40" />
                </div>

                {/* Label */}
                <p className="text-sm font-medium text-charcoal mt-2">
                  {stat.label}
                </p>

                {/* Sub-description */}
                <p className="text-xs text-stone leading-relaxed mt-1 max-w-[200px]">
                  {stat.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Subtle bottom brass line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/20 to-transparent" />
    </section>
  );
}
