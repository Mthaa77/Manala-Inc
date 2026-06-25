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
    <section className="border-y border-border/60 bg-ivory-warm/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6 md:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-center gap-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest/8 text-forest flex-shrink-0">
                <item.icon className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <span className="text-xs md:text-sm font-medium text-charcoal leading-tight">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
