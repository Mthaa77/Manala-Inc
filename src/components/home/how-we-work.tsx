"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { AnimatedSectionHeading, SubtleReveal } from "@/components/site/reveal";

const steps = [
  {
    step: "01",
    title: "Initial Enquiry",
    description:
      "You submit an enquiry through our contact form or call our office. We acknowledge receipt and begin a preliminary conflict check.",
  },
  {
    step: "02",
    title: "Conflict Review & Matter Assessment",
    description:
      "We complete a conflict check and assess the nature of your matter. If there is no conflict and we can assist, we arrange an initial consultation.",
  },
  {
    step: "03",
    title: "Strategy & Scope",
    description:
      "We discuss your objectives, agree a scope of work, confirm the fee arrangement in writing, and establish a clear communication plan.",
  },
  {
    step: "04",
    title: "Clear Communication & Delivery",
    description:
      "We pursue your matter strategically, communicate progress plainly, and deliver advice and representation aligned to your commercial reality.",
  },
];

export function HowWeWork() {
  return (
    <section className="py-20 md:py-28 bg-ivory-warm/50 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSectionHeading
          eyebrow="How We Work"
          title="A clear, structured path from enquiry to resolution."
          description="We believe clients should understand how their matter will be handled from the outset. Here is what to expect when you engage us."
          align="center"
          className="mb-14 md:mb-16"
        />

        <div className="relative">
          {/* Connecting line — animated draw on scroll (desktop only) */}
          <div className="hidden lg:block absolute top-6 left-0 right-0 h-px overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border to-transparent" />
            <motion.div
              className="absolute top-0 left-0 h-px bg-gradient-to-r from-brass via-forest to-brass"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="group relative"
              >
                {/* Step number circle */}
                <div className="relative z-10 mb-6">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory font-serif text-lg font-semibold shadow-[0_4px_14px_-4px_rgba(42,58,46,0.45)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_10px_28px_-6px_rgba(42,58,46,0.55)]">
                    {step.step}
                    {/* Pulsing ring on hover */}
                    <span className="absolute inset-0 rounded-full border border-forest/30 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500" />
                  </div>
                  {/* Brass dot connector to title */}
                  <div className="hidden lg:block absolute -bottom-2 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-brass opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="font-serif text-lg md:text-xl font-semibold text-charcoal mb-3 leading-tight transition-colors duration-300 group-hover:text-forest">
                  {step.title}
                </h3>
                <p className="text-sm md:text-base text-stone leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Professional notice */}
        <SubtleReveal delay={0.2} className="mt-14 max-w-4xl mx-auto">
          <div className="relative flex items-start gap-4 p-5 rounded-xl border border-brass/30 bg-brass/[0.04] overflow-hidden">
            {/* Subtle top accent line */}
            <div className="absolute top-0 left-0 right-0 h-px brass-line" />
            <AlertCircle className="h-5 w-5 text-brass flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-charcoal mb-1">
                Important professional notice
              </p>
              <p className="text-sm text-stone leading-relaxed">
                Please do not submit confidential documents or detailed legal
                facts through this website until a conflict check and formal
                mandate have been confirmed. No attorney-client relationship
                arises from submitting an enquiry.
              </p>
            </div>
          </div>
        </SubtleReveal>
      </div>
    </section>
  );
}
