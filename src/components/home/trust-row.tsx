"use client";

import { motion } from "framer-motion";
import { MapPin, Layers, Scale, ShieldCheck } from "lucide-react";

const trustItems = [
  { icon: MapPin, label: "Menlyn Maine, Pretoria" },
  { icon: Layers, label: "Multidisciplinary Legal Practice" },
  { icon: Scale, label: "Legal + Financial Perspective" },
  { icon: ShieldCheck, label: "Confidential Client Support" },
];

export function TrustRow() {
  return (
    <section className="relative border-y border-border/60 bg-ivory-warm/40 overflow-hidden grain-overlay">
      {/* Subtle top highlight */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6 md:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative">
          {/* Dividers between items (desktop only) */}
          <div className="hidden lg:block absolute inset-y-0 left-1/4 w-px bg-border/60" aria-hidden />
          <div className="hidden lg:block absolute inset-y-0 left-2/4 w-px bg-border/60" aria-hidden />
          <div className="hidden lg:block absolute inset-y-0 left-3/4 w-px bg-border/60" aria-hidden />

          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex items-center gap-3 lg:justify-center"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-forest/8 text-forest flex-shrink-0 transition-all duration-500 group-hover:bg-forest group-hover:text-ivory group-hover:scale-110">
                <item.icon className="h-4 w-4" strokeWidth={1.5} />
                <span className="absolute inset-0 rounded-full border border-forest/20 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500" />
              </div>
              <span className="text-xs md:text-sm font-medium text-charcoal leading-tight transition-colors duration-300 group-hover:text-forest">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle bottom shadow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-forest/10 to-transparent" />
    </section>
  );
}
