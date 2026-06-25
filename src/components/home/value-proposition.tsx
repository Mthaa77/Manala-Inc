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
    <section className="py-20 md:py-28 bg-ivory">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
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
              className="group relative p-8 rounded-2xl border border-border bg-card overflow-hidden transition-all duration-500 hover:border-forest/30 hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.2)]"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Top brass line */}
              <div className="absolute top-0 left-0 right-0 h-px brass-line opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-forest/8 text-forest mb-6 transition-all duration-500 group-hover:bg-forest group-hover:text-ivory group-hover:scale-105">
                  <value.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-3 leading-tight">
                  {value.title}
                </h3>
                <p className="text-sm md:text-base text-stone leading-relaxed">
                  {value.description}
                </p>
              </div>

              {/* Number */}
              <span className="absolute bottom-6 right-6 font-serif text-5xl font-semibold text-forest/5 group-hover:text-forest/10 transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
