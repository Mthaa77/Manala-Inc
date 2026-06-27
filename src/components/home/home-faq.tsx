"use client";

import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import { AnimatedSectionHeading } from "@/components/site/reveal";
import { FAQAccordion } from "@/components/site/faq-accordion";
import { CtaButton } from "@/components/site/cta-button";
import { generalFaqs } from "@/data/faqs";

export function HomeFaq() {
  const featured = generalFaqs.slice(0, 5);

  return (
    <section className="relative overflow-hidden py-16 md:py-24 bg-ivory band-jewel-top">
      {/* Vibrant jewel mesh overlay for rich colour depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mesh-jewel-light opacity-50 pointer-events-none"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left: heading */}
          <div className="lg:col-span-5">
            <AnimatedSectionHeading
              eyebrow="Common Questions"
              title="Frequently asked questions."
              description="Answers to the questions clients most often ask before engaging the firm. For specific matters, please contact us directly."
              gradient
              gradientVariant="teal-amber"
            />
            <div className="mt-8 hidden lg:block">
              <CtaButton href="/contact" variant="outline" withArrow>
                Ask Your Own Question
              </CtaButton>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <FAQAccordion items={featured} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-6 flex items-start gap-3 p-5 rounded-xl bg-ivory-warm/60 border border-border"
            >
              <HelpCircle className="h-5 w-5 text-brass flex-shrink-0 mt-0.5" />
              <p className="text-sm text-stone leading-relaxed">
                Have a question about a specific matter? These answers are general
                information only and do not constitute legal advice.{" "}
                <a href="/contact" className="text-forest font-medium hover:text-forest-light underline">
                  Contact us
                </a>{" "}
                for guidance tailored to your situation.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
