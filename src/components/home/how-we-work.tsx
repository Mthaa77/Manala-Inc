"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { AnimatedSectionHeading, SubtleReveal } from "@/components/site/reveal";
import { LegalNoticeBlock } from "@/components/site/legal-notice-block";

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
    <section className="py-20 md:py-28 bg-ivory-warm/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSectionHeading
          eyebrow="How We Work"
          title="A clear, structured path from enquiry to resolution."
          description="We believe clients should understand how their matter will be handled from the outset. Here is what to expect when you engage us."
          align="center"
          className="mb-14 md:mb-16"
        />

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Step number circle */}
                <div className="relative z-10 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory font-serif text-lg font-semibold shadow-md">
                    {step.step}
                  </div>
                </div>
                <h3 className="font-serif text-lg md:text-xl font-semibold text-charcoal mb-3 leading-tight">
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
          <div className="flex items-start gap-4 p-5 rounded-xl border border-brass/30 bg-brass/[0.04]">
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
