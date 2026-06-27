"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { CtaButton } from "./cta-button";
import { SubtleReveal } from "./reveal";
import { siteConfig } from "@/data/siteConfig";

interface CTASectionProps {
  heading?: string;
  description?: string;
  variant?: "default" | "dark";
}

export function CTASection({
  heading = "Discuss your matter with clarity and confidence.",
  description = "Whether you are navigating a dispute, a regulatory question, or a complex commercial challenge, the first step is a confidential conversation.",
  variant = "dark",
}: CTASectionProps) {
  const reduce = useReducedMotion();

  return (
    <section className={variant === "dark" ? "relative overflow-hidden bg-charcoal text-ivory grain-overlay band-jewel-top" : "relative overflow-hidden bg-ivory-warm grain-overlay band-jewel-top"}>
      {/* Vibrant jewel mesh overlay for rich colour depth */}
      <div
        aria-hidden="true"
        className={variant === "dark" ? "absolute inset-0 bg-mesh-deep-jewel opacity-70 pointer-events-none mix-blend-screen" : "absolute inset-0 bg-mesh-jewel-light opacity-50 pointer-events-none"}
      />
      {/* Background structure */}
      <div className="absolute inset-0 pointer-events-none">
        {variant === "dark" && (
          <>
            <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-forest/20 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-brass/10 blur-3xl" />
            {/* Copper ambient glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-copper/8 blur-3xl" />
            {/* Architectural lines */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.06]" preserveAspectRatio="none" viewBox="0 0 1200 400" fill="none">
              <line x1="100" y1="0" x2="100" y2="400" stroke="#F6F2EA" strokeWidth="1" />
              <line x1="300" y1="0" x2="300" y2="400" stroke="#F6F2EA" strokeWidth="1" />
              <line x1="600" y1="0" x2="600" y2="400" stroke="#F6F2EA" strokeWidth="1" />
              <line x1="900" y1="0" x2="900" y2="400" stroke="#F6F2EA" strokeWidth="1" />
              <line x1="1100" y1="0" x2="1100" y2="400" stroke="#F6F2EA" strokeWidth="1" />
            </svg>
          </>
        )}
      </div>

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8 py-20 md:py-28">
        <div className="text-center max-w-3xl mx-auto">
          <SubtleReveal>
            <span className={`text-xs font-medium uppercase tracking-luxury ${variant === "dark" ? "text-brass" : "text-brass"}`}>
              Start the Conversation
            </span>
          </SubtleReveal>
          <SubtleReveal delay={0.08}>
            <h2 className={`font-serif text-3xl md:text-5xl font-semibold leading-[1.1] mt-4 mb-6 text-balance ${variant === "dark" ? "text-ivory" : "text-charcoal"}`}>
              {heading}
            </h2>
          </SubtleReveal>
          <SubtleReveal delay={0.16}>
            <p className={`text-base md:text-lg leading-relaxed mb-10 ${variant === "dark" ? "text-ivory/70" : "text-stone"}`}>
              {description}
            </p>
          </SubtleReveal>

          <SubtleReveal delay={0.24}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <CtaButton href="/contact" size="lg" variant={variant === "dark" ? "brass" : "primary"} withArrow>
                Book a Consultation
              </CtaButton>
              <CtaButton href="/contact" size="lg" variant={variant === "dark" ? "outline" : "outline"} className={variant === "dark" ? "border-ivory/30 text-ivory hover:bg-ivory hover:text-charcoal hover:border-ivory" : ""}>
                Request a Call Back
              </CtaButton>
            </div>
          </SubtleReveal>

          <SubtleReveal delay={0.32}>
            <div className={`mt-12 pt-10 border-t ${variant === "dark" ? "border-ivory/10" : "border-border"} grid grid-cols-1 sm:grid-cols-3 gap-6 text-center`}>
              <a href={`tel:${siteConfig.phone.primary}`} className={`group inline-flex flex-col items-center gap-1 p-4 rounded-xl transition-all duration-300 ${variant === "dark" ? "text-ivory/70 hover:text-brass hover:bg-ivory/5" : "text-stone hover:text-forest hover:bg-forest/5"}`}>
                <div className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 ${variant === "dark" ? "bg-ivory/10 group-hover:bg-brass/20" : "bg-forest/8 group-hover:bg-forest/15"}`}>
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">{siteConfig.phone.primaryDisplay}</span>
              </a>
              <a href={`mailto:${siteConfig.email.general}`} className={`group inline-flex flex-col items-center gap-1 p-4 rounded-xl transition-all duration-300 ${variant === "dark" ? "text-ivory/70 hover:text-brass hover:bg-ivory/5" : "text-stone hover:text-forest hover:bg-forest/5"}`}>
                <div className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 ${variant === "dark" ? "bg-ivory/10 group-hover:bg-brass/20" : "bg-forest/8 group-hover:bg-forest/15"}`}>
                  <Mail className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">{siteConfig.email.general}</span>
              </a>
              <div className={`inline-flex flex-col items-center gap-1 p-4 rounded-xl ${variant === "dark" ? "text-ivory/70" : "text-stone"}`}>
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${variant === "dark" ? "bg-ivory/10" : "bg-forest/8"}`}>
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">Menlyn Maine, Pretoria</span>
              </div>
            </div>
          </SubtleReveal>
        </div>
      </div>
    </section>
  );
}
