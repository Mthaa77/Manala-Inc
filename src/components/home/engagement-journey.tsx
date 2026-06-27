"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Phone,
  FileText,
  Users,
  ScrollText,
  Gavel,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Premium font constants (Tailwind 4 safe)                          */
/* ------------------------------------------------------------------ */
const FONT_DISPLAY = 'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = 'var(--font-jakarta), system-ui, -apple-system, sans-serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

/* ------------------------------------------------------------------ */
/*  Engagement journey steps                                          */
/* ------------------------------------------------------------------ */
type JourneyStep = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  icon: LucideIcon;
  duration: string;
};

const STEPS: JourneyStep[] = [
  {
    id: "inquiry",
    index: "01",
    title: "Inquiry",
    subtitle: "First contact",
    description:
      "You reach out by phone, email or the contact form. We respond within one business day to acknowledge receipt and schedule a confidential conversation.",
    details: [
      "Conflict check completed before any substantive discussion",
      "Initial intake call typically 15–20 minutes",
      "All communications are treated as strictly confidential",
    ],
    icon: Phone,
    duration: "Day 0–1",
  },
  {
    id: "triage",
    index: "02",
    title: "Triage & scope",
    subtitle: "Understanding the matter",
    description:
      "We review the facts, identify the legal issues, and assess the strategic posture. A senior team member leads this assessment — not a junior referral.",
    details: [
      "Document review and preliminary legal research",
      "Risk assessment and likely pathway mapped",
      "Conflict check finalised and engagement terms prepared",
    ],
    icon: Users,
    duration: "Day 1–5",
  },
  {
    id: "strategy",
    index: "03",
    title: "Strategy session",
    subtitle: "The plan, together",
    description:
      "A structured conversation where we present our assessment, recommended approach, scope of work, and fee structure — so you can decide with full information.",
    details: [
      "Written strategy summary and scope of work",
      "Fee proposal with itemised billing model",
      "Timelines, milestones and communication protocol agreed",
    ],
    icon: FileText,
    duration: "Day 5–8",
  },
  {
    id: "engagement",
    index: "04",
    title: "Engagement letter",
    subtitle: "Formal mandate",
    description:
      "Once terms are agreed, we issue an engagement letter under section 4 of the Legal Practice Act. No work is billed before this document is signed.",
    details: [
      "Engagement letter complies with LSSA conduct rules",
      "Clear scope, fee structure and disbursement policy",
      "Client care and communication standards documented",
    ],
    icon: ScrollText,
    duration: "Day 8–10",
  },
  {
    id: "execution",
    index: "05",
    title: "Active work",
    subtitle: "Mandate in motion",
    description:
      "We execute against the agreed strategy with regular progress reporting. You receive a named lead attorney and a documented communication cadence.",
    details: [
      "Named lead attorney with direct line and email",
      "Monthly narrative progress reports",
      "Real-time access to key documents via secure portal",
    ],
    icon: Gavel,
    duration: "Week 2 onwards",
  },
  {
    id: "resolution",
    index: "06",
    title: "Resolution",
    subtitle: "Outcome & aftercare",
    description:
      "Matter concluded with a written closing memorandum, final fee reconciliation, and a debrief on lessons learned. We remain available for follow-on questions.",
    details: [
      "Closing memorandum and document handover",
      "Final fee reconciliation and trust account statement",
      "Post-matter review and forward-looking guidance",
    ],
    icon: CheckCircle2,
    duration: "On conclusion",
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */
export function EngagementJourney() {
  const reduce = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const current = STEPS[activeStep];
  const ActiveIcon = current.icon;

  return (
    <section
      aria-labelledby="engagement-journey-heading"
      className="relative overflow-hidden bg-gradient-charcoal text-ivory grain-overlay"
    >
      {/* Vibrant forest atmospheric mesh — deep premium depth */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-mesh-forest-vibrant opacity-95"
      />
      {/* BOLD gradient band at top — visible premium accent */}
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #7A6238 15%, #A88A57 30%, #C2A679 45%, #E8D9B8 50%, #C2A679 55%, #B07556 70%, #8A553E 85%, transparent 100%)",
        }}
      />
      {/* Atmospheric layers */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
      >
        {/* Deep forest ambient orb — animated, BOLD */}
        {!reduce && (
          <div
            className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(26,36,29,0.8) 0%, rgba(42,58,46,0.45) 40%, transparent 70%)",
              filter: "blur(55px)",
              animation: "orbFloatSlow 26s ease-in-out infinite",
            }}
          />
        )}
        {/* Brass ambient orb — animated, BOLD vibrant */}
        {!reduce && (
          <div
            className="absolute -bottom-40 -right-32 w-[550px] h-[550px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(168,138,87,0.35) 0%, rgba(176,117,86,0.18) 40%, transparent 70%)",
              filter: "blur(50px)",
              animation: "orbFloat 24s ease-in-out infinite",
            }}
          />
        )}
        {/* Copper subtle accent — animated */}
        {!reduce && (
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse, rgba(176,117,86,0.18) 0%, transparent 60%)",
              filter: "blur(55px)",
              animation: "pulseGlow 8s ease-in-out infinite",
            }}
          />
        )}
        {/* Sage/forest-light accent — BOLD color variety */}
        {!reduce && (
          <div
            className="absolute top-[15%] right-[20%] w-[340px] h-[340px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(92,114,100,0.32) 0%, transparent 65%)",
              filter: "blur(40px)",
              animation: "orbFloatSlow 30s ease-in-out infinite reverse",
            }}
          />
        )}
        {/* Brass-pale highlight — additional vibrancy */}
        {!reduce && (
          <div
            className="absolute bottom-[25%] left-[25%] w-[260px] h-[260px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(232,217,184,0.18) 0%, transparent 65%)",
              filter: "blur(35px)",
              animation: "orbFloat 28s ease-in-out infinite",
            }}
          />
        )}
        {/* Architectural blueprint grid */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none pattern-blueprint opacity-40"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)",
          }}
        />
        {/* Chevron directional accent — subtle */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none pattern-chevron opacity-30"
        />
        {/* Top + bottom brass hairlines */}
        <div
          aria-hidden
          className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(168,138,87,0.6), rgba(176,117,86,0.4), rgba(168,138,87,0.6), transparent)",
          }}
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-1/2"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(168,138,87,0.35), transparent)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-20 md:py-28">
        {/* ---- Header ---- */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-dark shadow-premium-sm mb-5"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              aria-hidden
              style={{
                background:
                  "linear-gradient(135deg, #C2A679, #A88A57)",
                boxShadow: "0 0 8px rgba(168,138,87,0.6)",
              }}
            />
            <span
              className="text-[10px] font-medium uppercase tracking-[0.22em]"
              style={{
                fontFamily: FONT_MONO,
                background:
                  "linear-gradient(90deg, #E8D9B8, #C2A679, #B07556)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Onboarding · The engagement journey
            </span>
          </motion.div>

          <motion.h2
            id="engagement-journey-heading"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] tracking-[-0.02em] text-ivory"
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}
          >
            From first call to{" "}
            <span
              style={{
                background:
                  "linear-gradient(120deg, #E8D9B8 0%, #C2A679 25%, #A88A57 50%, #B07556 75%, #8A553E 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200% auto",
                animation: reduce
                  ? undefined
                  : "gradientShift 8s ease infinite",
              }}
            >
              resolution.
            </span>
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base md:text-lg text-stone-light leading-relaxed"
            style={{ fontFamily: FONT_UI }}
          >
            A transparent, six-step path — so you always know what comes next,
            who is doing it, and what it will cost. Click any step to see the
            detail.
          </motion.p>
        </div>

        {/* ---- Journey body ---- */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: vertical step rail */}
          <div className="lg:col-span-5">
            <ol className="relative">
              {/* Vertical progress line */}
              <div
                aria-hidden
                className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-brass/40 via-brass/20 to-transparent"
              />
              {/* Active progress overlay */}
              <motion.div
                aria-hidden
                className="absolute left-[27px] top-2 w-px bg-gradient-to-b from-brass via-brass-light to-brass"
                initial={false}
                animate={{
                  height: `calc((100% - 16px) * ${(activeStep + 1) / STEPS.length})`,
                }}
                transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              />

              {STEPS.map((step, i) => {
                const isActive = i === activeStep;
                const isPast = i < activeStep;
                const StepIcon = step.icon;
                return (
                  <li key={step.id} className="relative">
                    <button
                      type="button"
                      onClick={() => setActiveStep(i)}
                      className={cn(
                        "group relative w-full text-left pl-16 pr-4 py-3.5 rounded-xl transition-all duration-300 overflow-hidden",
                        isActive
                          ? "border border-brass/30 shadow-premium-md"
                          : "border border-transparent hover:bg-charcoal-soft/30 hover:border-brass/15",
                      )}
                      style={
                        isActive
                          ? {
                              background:
                                "linear-gradient(135deg, rgba(168,138,87,0.10) 0%, rgba(176,117,86,0.06) 50%, rgba(42,58,46,0.08) 100%)",
                            }
                          : undefined
                      }
                    >
                      {/* hover spotlight */}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background:
                            "radial-gradient(circle 200px at var(--mx, 50%) var(--my, 50%), rgba(168,138,87,0.10), transparent 60%)",
                        }}
                      />
                      {/* Node */}
                      <span
                        className={cn(
                          "absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                          isActive
                            ? "border-transparent text-ivory shadow-brass"
                            : isPast
                              ? "border-transparent text-ivory"
                              : "bg-charcoal-soft border-brass/30 text-stone group-hover:border-brass/60 group-hover:text-brass",
                        )}
                        style={
                          isActive
                            ? {
                                background:
                                  "linear-gradient(135deg, #E8D9B8 0%, #C2A679 30%, #A88A57 60%, #B07556 100%)",
                              }
                            : isPast
                              ? {
                                  background:
                                    "linear-gradient(135deg, #3D5142 0%, #2A3A2E 60%, #5C7264 100%)",
                                }
                              : undefined
                        }
                      >
                        {isPast && !isActive ? (
                          <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
                        ) : (
                          <StepIcon className="h-4 w-4" strokeWidth={1.75} />
                        )}
                      </span>

                      {/* Text */}
                      <span className="block">
                        <span className="flex items-baseline gap-2 mb-0.5">
                          <span
                            className="text-[10px] uppercase tracking-[0.22em] text-brass"
                            style={{ fontFamily: FONT_MONO }}
                          >
                            {step.index}
                          </span>
                          <span
                            className={cn(
                              "text-[15px] font-medium transition-colors",
                              isActive
                                ? "text-ivory"
                                : "text-stone-light group-hover:text-ivory",
                            )}
                            style={{ fontFamily: FONT_UI }}
                          >
                            {step.title}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "block text-[12px] transition-colors",
                            isActive ? "text-brass/90" : "text-stone/70",
                          )}
                          style={{ fontFamily: FONT_MONO }}
                        >
                          {step.subtitle} · {step.duration}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right: detail panel */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-brass/20 shadow-premium-xl min-h-[460px]">
              {/* Vibrant gradient background — deep forest with brass glow */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(26,36,29,0.85) 0%, rgba(42,58,46,0.75) 40%, rgba(28,27,25,0.85) 100%)",
                }}
              />
              {/* Inner mesh gradient — atmospheric depth */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none bg-mesh-brass-glow opacity-40"
              />
              {/* Top gradient hairline — multi-stop vibrant */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(232,217,184,0.7), rgba(194,166,121,0.8), rgba(176,117,86,0.6), rgba(194,166,121,0.8), rgba(232,217,184,0.7), transparent)",
                }}
              />
              {/* Atmospheric corner glows — multi-color */}
              <div
                aria-hidden
                className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(168,138,87,0.22) 0%, transparent 60%)",
                  filter: "blur(35px)",
                }}
              />
              <div
                aria-hidden
                className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(61,81,66,0.30) 0%, transparent 60%)",
                  filter: "blur(35px)",
                }}
              />
              {/* Subtle diagonal pattern */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none pattern-diagonal opacity-30"
              />
              {/* Glass backdrop blur layer */}
              <div
                aria-hidden
                className="absolute inset-0 backdrop-blur-sm"
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? false : { opacity: 0, y: -12 }}
                  transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative p-8 md:p-10"
                >
                  {/* Step header */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-brass shadow-brass">
                        <ActiveIcon className="h-6 w-6 text-ivory" strokeWidth={1.5} />
                      </span>
                      <div>
                        <span
                          className="block text-[10px] uppercase tracking-[0.22em] text-brass mb-1"
                          style={{ fontFamily: FONT_MONO }}
                        >
                          Step {current.index} · {current.duration}
                        </span>
                        <h3
                          className="text-[1.75rem] md:text-[2rem] leading-tight text-ivory"
                          style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}
                        >
                          {current.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p
                    className="text-[15px] md:text-base text-stone-light leading-relaxed mb-7 max-w-xl"
                    style={{ fontFamily: FONT_UI }}
                  >
                    {current.description}
                  </p>

                  {/* Details list */}
                  <div className="space-y-3 mb-8">
                    {current.details.map((detail, i) => (
                      <motion.div
                        key={detail}
                        initial={reduce ? false : { opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: reduce ? 0 : 0.4,
                          delay: reduce ? 0 : 0.15 + i * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start gap-3"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brass shrink-0"
                          aria-hidden
                        />
                        <span
                          className="text-[14px] text-ivory/85 leading-relaxed"
                          style={{ fontFamily: FONT_UI }}
                        >
                          {detail}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Footer nav */}
                  <div className="flex items-center justify-between pt-6 border-t border-brass/10">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStep((s) => Math.max(0, s - 1))
                      }
                      disabled={activeStep === 0}
                      className={cn(
                        "inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors",
                        activeStep === 0
                          ? "text-stone/40 cursor-not-allowed"
                          : "text-stone-light hover:text-brass",
                      )}
                      style={{ fontFamily: FONT_MONO }}
                    >
                      <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                      Previous step
                    </button>

                    {activeStep === STEPS.length - 1 ? (
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-brass hover:text-brass-light transition-colors"
                        style={{ fontFamily: FONT_MONO }}
                      >
                        Start your journey
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStep((s) => Math.min(STEPS.length - 1, s + 1))
                        }
                        className="group inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-brass hover:text-brass-light transition-colors"
                        style={{ fontFamily: FONT_MONO }}
                      >
                        Next step
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress footer */}
              <div className="relative px-8 md:px-10 pb-5">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[10px] uppercase tracking-[0.22em] text-stone"
                    style={{ fontFamily: FONT_MONO }}
                  >
                    Engagement progress
                  </span>
                  <span
                    className="text-[10px] uppercase tracking-[0.22em] text-brass"
                    style={{ fontFamily: FONT_MONO }}
                  >
                    {Math.round(((activeStep + 1) / STEPS.length) * 100)}%
                  </span>
                </div>
                <div className="h-1 w-full rounded-full bg-charcoal-soft overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background:
                        "linear-gradient(to right, #C2A679, #A88A57, #B07556)",
                    }}
                    initial={false}
                    animate={{
                      width: `${((activeStep + 1) / STEPS.length) * 100}%`,
                    }}
                    transition={{
                      duration: reduce ? 0 : 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
