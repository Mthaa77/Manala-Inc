"use client";

import { motion } from "framer-motion";
import { Layers, Scale, Users } from "lucide-react";
import { AnimatedSectionHeading } from "@/components/site/reveal";

const values = [
  {
    icon: Layers,
    title: "Multidisciplinary Expertise",
    description:
      "A single team spanning employment, competition, litigation, public law and forensic investigations — with financial perspective integrated where it matters.",
  },
  {
    icon: Scale,
    title: "Integrated Legal & Financial Perspective",
    description:
      "Legal problems rarely arrive in isolation. Our structure combines legal counsel with accounting and financial insight to produce more complete advice.",
  },
  {
    icon: Users,
    title: "Client-Focused, Strategic Support",
    description:
      "We begin with your commercial reality, agree a clear scope, and pursue matters strategically — communicating plainly throughout.",
  },
];

export function ValueProposition() {
  return (
    <section className="py-16 md:py-24 bg-ivory relative overflow-hidden">
      {/* Subtle vertical guides */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
        fill="none"
        aria-hidden="true"
      >
        <line x1="400" y1="0" x2="400" y2="800" stroke="#1C1B19" strokeWidth="1" />
        <line x1="800" y1="0" x2="800" y2="800" stroke="#1C1B19" strokeWidth="1" />
      </svg>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <AnimatedSectionHeading
          eyebrow="Why Manala & Co"
          title="Legal precision. Commercial understanding. Practical strategy."
          description="A multidisciplinary approach built for the complexity faced by modern businesses, executives and regulated organisations."
          align="center"
          className="mb-14 md:mb-16"
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative p-8 rounded-2xl border border-border bg-card/80 glass-panel overflow-hidden transition-all duration-500 hover:border-forest/40 hover:shadow-[0_24px_60px_-24px_rgba(42,58,46,0.28)] hover:-translate-y-1"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.04] via-transparent to-brass/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              {/* Top brass line — slides in */}
              <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
                <div className="absolute inset-0 brass-line translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
              </div>

              {/* Corner glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -top-10 -right-10 h-20 w-20 rounded-full bg-brass/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              />
              {/* Bottom-left forest glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-10 -left-10 h-24 w-24 rounded-full bg-forest/8 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              />
              {/* Decorative dot grid — appears on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700"
                style={{
                  backgroundImage: "radial-gradient(circle, #1C1B19 0.5px, transparent 0.5px)",
                  backgroundSize: "16px 16px",
                }}
              />

              <div className="relative">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-forest/8 text-forest mb-6 transition-all duration-500 group-hover:bg-forest group-hover:text-ivory group-hover:scale-110 group-hover:shadow-[0_8px_20px_-6px_rgba(42,58,46,0.4)]">
                  <value.icon className="h-6 w-6" strokeWidth={1.5} />
                  <span className="absolute inset-0 rounded-xl border border-forest/20 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500" />
                  {/* Small brass dot — top-right of icon */}
                  <span aria-hidden="true" className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-brass opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-3 leading-tight transition-colors duration-300 group-hover:text-forest">
                  {value.title}
                </h3>
                <p className="text-sm md:text-base text-stone leading-relaxed">
                  {value.description}
                </p>
                {/* Learn more link */}
                <div className="mt-5 pt-4 border-t border-border/60">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest/70 group-hover:text-forest transition-colors duration-300">
                    <span className="relative">
                      Learn more
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-500 group-hover:w-full" />
                    </span>
                    <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Number — bottom right, animated */}
              <span className="absolute bottom-6 right-6 font-serif text-5xl font-semibold text-forest/[0.06] transition-all duration-500 group-hover:text-forest/15 group-hover:scale-110 origin-bottom-right">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
