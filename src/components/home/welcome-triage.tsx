"use client";

import { useState, useMemo, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  Sparkles,
  Building2,
  UserRound,
  Landmark,
  Briefcase,
  Scale,
  Gavel,
  FileSearch,
  ShieldCheck,
  Clock,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { practiceAreas, type PracticeAreaSlug } from "@/data/practiceAreas";

/* ------------------------------------------------------------------ */
/*  Premium font constants (Tailwind 4 safe — see worklog Phase 11)   */
/* ------------------------------------------------------------------ */
const FONT_DISPLAY = 'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = 'var(--font-jakarta), system-ui, -apple-system, sans-serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

/* ------------------------------------------------------------------ */
/*  Lightweight onboarding question bank (3 questions — homepage)     */
/* ------------------------------------------------------------------ */
// Distinct from the full practice-triage-wizard (4 questions, deeper).
// This compact version is designed to onboard a homepage visitor in
// under 30 seconds and route them to the right practice area page.

type Option = {
  label: string;
  description: string;
  icon: LucideIcon;
  weights: Partial<Record<PracticeAreaSlug, number>>;
};

type Step = {
  id: string;
  prompt: string;
  helper: string;
  options: Option[];
};

const STEPS: Step[] = [
  {
    id: "context",
    prompt: "Where is the situation playing out?",
    helper:
      "Select the domain where your legal matter arises. This helps us route you to the practice team with deep expertise in that specific area.",
    options: [
      {
        label: "Workplace or employment",
        description: "Dismissals, disciplinary procedures, restructuring, executive negotiations, employment contracts, or HR compliance matters.",
        icon: Building2,
        weights: { "employment-law": 3 },
      },
      {
        label: "Commercial or market conduct",
        description: "M&A transactions, supplier negotiations, pricing concerns, competition issues, or market-conduct compliance.",
        icon: Briefcase,
        weights: { "competition-law": 3, "civil-litigation-adr": 1 },
      },
      {
        label: "A dispute heading to court",
        description: "Breach of contract claims, partnership disputes, debt recovery, damages claims, or pre-litigation strategy.",
        icon: Scale,
        weights: { "civil-litigation-adr": 3, "employment-law": 1 },
      },
      {
        label: "A government or regulator decision",
        description: "Licence refusals, tender award challenges, administrative actions, PAJA reviews, or regulatory appeals.",
        icon: Landmark,
        weights: {
          "administrative-constitutional-law": 3,
          "competition-law": 1,
        },
      },
      {
        label: "Misconduct, fraud or governance failure",
        description: "Internal investigations, financial irregularity, whistleblower reports, fraud matters, or governance breakdowns.",
        icon: ShieldCheck,
        weights: { "forensic-investigations": 3, "civil-litigation-adr": 1 },
      },
    ],
  },
  {
    id: "party",
    prompt: "Who are you in this matter?",
    helper:
      "Understanding your role — whether you're representing a company, yourself, or managing governance — helps us tailor strategy and scope.",
    options: [
      {
        label: "An employer or business entity",
        description: "Corporate, SME, or owner-managed entity seeking counsel on employment, competition, or general business matters.",
        icon: Building2,
        weights: {
          "employment-law": 1,
          "competition-law": 1,
          "forensic-investigations": 1,
        },
      },
      {
        label: "An employee or individual executive",
        description: "Individual facing termination, discipline, severance negotiation, or executive employment issues.",
        icon: UserRound,
        weights: { "employment-law": 2 },
      },
      {
        label: "A board, audit committee or organisation",
        description: "Governance oversight, internal investigations, compliance matters, or organisational risk management.",
        icon: Landmark,
        weights: {
          "forensic-investigations": 2,
          "competition-law": 1,
          "administrative-constitutional-law": 1,
        },
      },
      {
        label: "An individual or private party",
        description: "Personal dispute with another private party — contract breach, damages claim, debt recovery, or other civil matter.",
        icon: UserRound,
        weights: { "civil-litigation-adr": 2, "employment-law": 1 },
      },
    ],
  },
  {
    id: "urgency",
    prompt: "How time-sensitive is the situation?",
    helper:
      "Statutory deadlines in labour, competition, and procurement law are critical. Your timeline affects our approach, resource allocation, and strategy.",
    options: [
      {
        label: "Immediate — a statutory deadline approaches",
        description: "Critical deadlines like CCMA referral within 30 days, tender award challenges, or appeal deadlines within tight windows.",
        icon: Clock,
        weights: {
          "employment-law": 2,
          "administrative-constitutional-law": 2,
          "civil-litigation-adr": 1,
        },
      },
      {
        label: "Developing — we want to act early",
        description: "Early-stage negotiation, proactive structuring, preventative advice before a dispute crystallises.",
        icon: ArrowRight,
        weights: {
          "competition-law": 2,
          "employment-law": 1,
          "civil-litigation-adr": 1,
        },
      },
      {
        label: "Ongoing — an active process to manage",
        description: "Active disciplinary enquiry, multi-phase investigation, ongoing compliance programme, or phased implementation.",
        icon: RefreshCw,
        weights: {
          "forensic-investigations": 2,
          "employment-law": 1,
          "administrative-constitutional-law": 1,
        },
      },
      {
        label: "Strategic — planning ahead",
        description: "Proactive policy drafting, transaction structuring, governance reviews, or risk mitigation before a crisis emerges.",
        icon: Sparkles,
        weights: {
          "competition-law": 1,
          "administrative-constitutional-law": 1,
          "employment-law": 1,
        },
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Icon resolver for recommended practice area                       */
/* ------------------------------------------------------------------ */
const PRACTICE_ICON: Record<PracticeAreaSlug, LucideIcon> = {
  "employment-law": Scale,
  "competition-law": Briefcase,
  "civil-litigation-adr": Gavel,
  "administrative-constitutional-law": Landmark,
  "forensic-investigations": FileSearch,
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */
export function WelcomeTriage() {
  const reduce = useReducedMotion();
  const headingId = useId();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentStep = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;
  const progress = ((stepIndex + (submitted ? 1 : 0)) / STEPS.length) * 100;

  /* ---- scoring ---- */
  const recommendation = useMemo(() => {
    const scores = new Map<PracticeAreaSlug, number>();
    for (const step of STEPS) {
      const optionIdx = answers[step.id];
      if (optionIdx === undefined) continue;
      const option = step.options[optionIdx];
      if (!option) continue;
      for (const [slug, weight] of Object.entries(option.weights)) {
        const key = slug as PracticeAreaSlug;
        scores.set(key, (scores.get(key) ?? 0) + (weight ?? 0));
      }
    }

    const sorted = [...scores.entries()].sort((a, b) => b[1] - a[1]);
    const top = sorted[0];
    const runnerUp = sorted[1];

    if (!top) return null;
    const topArea = practiceAreas.find((p) => p.slug === top[0]);
    const runnerUpArea = runnerUp
      ? practiceAreas.find((p) => p.slug === runnerUp[0])
      : null;
    if (!topArea) return null;
    return { topArea, runnerUpArea };
  }, [answers]);

  /* ---- handlers ---- */
  function handleSelect(optionIdx: number) {
    setAnswers((prev) => ({ ...prev, [currentStep.id]: optionIdx }));
    // small delay so the user sees the selection highlight
    if (isLastStep) {
      setTimeout(() => setSubmitted(true), reduce ? 0 : 380);
    } else {
      setTimeout(() => setStepIndex((i) => i + 1), reduce ? 0 : 320);
    }
  }

  function handleBack() {
    if (stepIndex === 0) return;
    setStepIndex((i) => i - 1);
  }

  function handleRestart() {
    setAnswers({});
    setStepIndex(0);
    setSubmitted(false);
  }

  /* ---- render ---- */
  return (
    <section
      aria-labelledby={headingId}
      className="relative overflow-hidden bg-gradient-ivory"
    >
      {/* Vibrant multi-stop mesh gradient — atmospheric depth */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-mesh-vibrant opacity-90"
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
      {/* Animated floating orbs — BOLD saturated atmospheric depth */}
      {!reduce && (
        <>
          <div
            aria-hidden
            className="absolute top-[8%] left-[5%] w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(168,138,87,0.35) 0%, rgba(168,138,87,0.15) 40%, transparent 70%)",
              filter: "blur(35px)",
              animation: "orbFloat 22s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden
            className="absolute bottom-[10%] right-[8%] w-[450px] h-[450px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(176,117,86,0.32) 0%, rgba(176,117,86,0.12) 45%, transparent 70%)",
              filter: "blur(40px)",
              animation: "orbFloatSlow 28s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden
            className="absolute top-[40%] left-[45%] w-[320px] h-[320px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(92,114,100,0.28) 0%, rgba(61,81,66,0.10) 50%, transparent 75%)",
              filter: "blur(38px)",
              animation: "orbFloat 32s ease-in-out infinite reverse",
            }}
          />
          <div
            aria-hidden
            className="absolute top-[60%] left-[15%] w-[260px] h-[260px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(194,166,121,0.25) 0%, transparent 65%)",
              filter: "blur(30px)",
              animation: "orbFloatSlow 26s ease-in-out infinite",
            }}
          />
        </>
      )}
      {/* Geometric crosshatch pattern — editorial drafting texture */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none pattern-crosshatch opacity-50"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)",
        }}
      />
      {/* Concentric rings pattern — radial focal accent */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none pattern-rings opacity-40"
        style={{
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 50%, black 0%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 50%, black 0%, transparent 80%)",
        }}
      />
      {/* Top brass hairline with shimmer */}
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(168,138,87,0.6), rgba(176,117,86,0.4), rgba(168,138,87,0.6), transparent)",
        }}
      />
      {/* Bottom brass hairline */}
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-1/2"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(168,138,87,0.35), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8 py-20 md:py-28">
        {/* ---- Header ---- */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-ivory shadow-premium-sm mb-5"
          >
            <Sparkles
              className="h-3.5 w-3.5"
              aria-hidden
              style={{ color: "#A88A57" }}
            />
            <span
              className="text-[10px] font-medium uppercase tracking-[0.22em]"
              style={{
                fontFamily: FONT_MONO,
                background:
                  "linear-gradient(90deg, #7A6238, #A88A57, #B07556)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Onboarding · Find your practice team
            </span>
          </motion.div>

          <motion.h2
            id={headingId}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] tracking-[-0.02em] text-charcoal"
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}
          >
            Three questions.{" "}
            <span
              style={{
                background:
                  "linear-gradient(120deg, #7A6238 0%, #A88A57 30%, #C2A679 50%, #B07556 70%, #8A553E 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200% auto",
                animation: reduce
                  ? undefined
                  : "gradientShift 8s ease infinite",
              }}
            >
              A clear direction.
            </span>
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base md:text-lg text-stone leading-relaxed max-w-2xl mx-auto"
            style={{ fontFamily: FONT_UI }}
          >
            Answer three quick questions about your situation and we&apos;ll identify the right practice team for your matter. No legal jargon. No pressure. No commitment. Just clear guidance on next steps and a confidential consultation with the specialists you need.
          </motion.p>
        </div>

        {/* ---- Wizard card ---- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-3xl"
        >
          <div className="relative rounded-2xl overflow-hidden border border-brass/20 bg-gradient-ivory shadow-premium-xl">
            {/* Inner gradient mesh — vibrant atmospheric depth inside card */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none bg-mesh-brass-glow opacity-60"
            />
            {/* Diagonal pattern overlay */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none pattern-diagonal opacity-40"
            />
            {/* Inner gradient ring (top edge) — multi-stop vibrant */}
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{
                background:
                  "linear-gradient(to right, transparent, rgba(194,166,121,0.8), rgba(176,117,86,0.6), rgba(168,138,87,0.8), transparent)",
              }}
            />
            {/* Corner accent — brass glow */}
            <div
              aria-hidden
              className="absolute -top-20 -right-20 w-60 h-60 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(168,138,87,0.18) 0%, transparent 60%)",
                filter: "blur(30px)",
              }}
            />
            <div
              aria-hidden
              className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(176,117,86,0.14) 0%, transparent 60%)",
                filter: "blur(30px)",
              }}
            />

            {/* Progress bar */}
            <div className="relative px-6 md:px-10 pt-6">
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-[10px] uppercase tracking-[0.22em] text-stone"
                  style={{ fontFamily: FONT_MONO }}
                >
                  Step{" "}
                  <span className="text-charcoal">
                    {Math.min(stepIndex + 1, STEPS.length)}
                  </span>{" "}
                  of {STEPS.length}
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.22em] text-stone"
                  style={{ fontFamily: FONT_MONO }}
                >
                  {Math.round(progress)}% complete
                </span>
              </div>
              <div className="relative h-1 w-full rounded-full bg-ivory-deep overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background:
                      "linear-gradient(to right, #C2A679, #A88A57, #B07556)",
                  }}
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{
                    duration: reduce ? 0 : 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>
              {/* Step dots */}
              <div className="mt-3 flex items-center justify-center gap-2">
                {STEPS.map((s, i) => {
                  const isDone = submitted || i < stepIndex;
                  const isCurrent = !submitted && i === stepIndex;
                  return (
                    <div
                      key={s.id}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-500",
                        isDone && "w-6 bg-brass",
                        isCurrent && "w-10 bg-gradient-to-r from-brass to-copper",
                        !isDone && !isCurrent && "w-1.5 bg-ivory-deep",
                      )}
                    />
                  );
                })}
              </div>
            </div>

            {/* Body — animated step transitions */}
            <div className="relative px-6 md:px-10 py-8 md:py-10 min-h-[440px]">
              <AnimatePresence mode="wait" initial={false}>
                {!submitted ? (
                  <motion.div
                    key={`step-${stepIndex}`}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? false : { opacity: 0, x: -24 }}
                    transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3
                      className="text-2xl md:text-[1.75rem] leading-tight text-charcoal mb-2"
                      style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}
                    >
                      {currentStep.prompt}
                    </h3>
                    <p
                      className="text-sm text-stone mb-6 max-w-xl"
                      style={{ fontFamily: FONT_UI }}
                    >
                      {currentStep.helper}
                    </p>

                    <div className="space-y-3">
                      {currentStep.options.map((option, i) => {
                        const isSelected = answers[currentStep.id] === i;
                        const Icon = option.icon;
                        return (
                          <button
                            key={option.label}
                            type="button"
                            onClick={() => handleSelect(i)}
                            className={cn(
                              "group relative w-full text-left rounded-xl border-2 transition-all duration-300 overflow-hidden",
                              "px-5 py-4 flex items-start gap-4",
                              isSelected
                                ? "border-brass shadow-lg"
                                : "border-ivory-deep/40 hover:border-brass/60 hover:shadow-premium-lg",
                            )}
                            style={{
                              background: isSelected
                                ? "linear-gradient(135deg, rgba(168,138,87,0.15) 0%, rgba(176,117,86,0.10) 50%, rgba(232,217,184,0.12) 100%)"
                                : "linear-gradient(180deg, rgba(253,251,247,0.85) 0%, rgba(246,242,234,0.6) 100%)",
                            }}
                          >
                            {/* Enhanced hover spotlight with stronger effect */}
                            <span
                              aria-hidden
                              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                              style={{
                                background:
                                  "radial-gradient(circle 280px at var(--mx, 50%) var(--my, 50%), rgba(168,138,87,0.20), rgba(176,117,86,0.10) 40%, transparent 70%)",
                              }}
                            />
                            {/* Left accent bar on hover/selected */}
                            <span
                              aria-hidden
                              className={cn(
                                "absolute left-0 top-3 bottom-3 w-[3px] rounded-full transition-all duration-300",
                                isSelected
                                  ? "opacity-100"
                                  : "opacity-0 group-hover:opacity-70",
                              )}
                              style={{
                                background:
                                  "linear-gradient(180deg, #C2A679, #A88A57, #B07556)",
                              }}
                            />
                            <span
                              className={cn(
                                "relative shrink-0 mt-0.5 h-10 w-10 rounded-lg flex items-center justify-center border transition-all duration-300",
                                isSelected
                                  ? "border-transparent text-ivory shadow-brass"
                                  : "bg-ivory-warm border-ivory-deep text-charcoal group-hover:border-brass/40 group-hover:text-brass",
                              )}
                              style={
                                isSelected
                                  ? {
                                      background:
                                        "linear-gradient(135deg, #C2A679 0%, #A88A57 50%, #B07556 100%)",
                                    }
                                  : undefined
                              }
                            >
                              <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                            </span>
                            <span className="relative flex-1 min-w-0">
                              <span
                                className="block text-[15.5px] font-semibold text-charcoal leading-snug"
                                style={{ fontFamily: FONT_UI }}
                              >
                                {option.label}
                              </span>
                              <span
                                className="block text-[13.5px] text-stone mt-1.5 leading-relaxed"
                                style={{ fontFamily: FONT_UI }}
                              >
                                {option.description}
                              </span>
                            </span>
                            <span
                              className={cn(
                                "relative shrink-0 mt-1 transition-all duration-300",
                                isSelected
                                  ? "text-brass opacity-100 scale-100"
                                  : "text-stone opacity-0 group-hover:opacity-60 group-hover:translate-x-0.5 -translate-x-1",
                              )}
                            >
                              {isSelected ? (
                                <CheckCircle2 className="h-4.5 w-4.5" />
                              ) : (
                                <ArrowRight className="h-4 w-4" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Footer nav */}
                    <div className="mt-7 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={handleBack}
                        disabled={stepIndex === 0}
                        className={cn(
                          "inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] transition-colors",
                          stepIndex === 0
                            ? "text-stone/40 cursor-not-allowed"
                            : "text-charcoal hover:text-brass",
                        )}
                        style={{ fontFamily: FONT_MONO }}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back
                      </button>
                      <span
                        className="text-[10px] uppercase tracking-[0.18em] text-stone"
                        style={{ fontFamily: FONT_MONO }}
                      >
                        {Object.keys(answers).length} / {STEPS.length} answered
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  /* ---- Recommendation result ---- */
                  <motion.div
                    key="result"
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {recommendation && (
                      <RecommendationCard
                        top={recommendation.topArea}
                        runnerUp={recommendation.runnerUpArea}
                        onRestart={handleRestart}
                      />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Card footer caption */}
          <p
            className="mt-5 text-center text-[11px] uppercase tracking-[0.18em] text-stone"
            style={{ fontFamily: FONT_MONO }}
          >
            No data is stored · No attorney-client relationship is created by this
            tool
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Recommendation card                                               */
/* ------------------------------------------------------------------ */
function RecommendationCard({
  top,
  runnerUp,
  onRestart,
}: {
  top: (typeof practiceAreas)[number];
  runnerUp: (typeof practiceAreas)[number] | null;
  onRestart: () => void;
}) {
  const reduce = useReducedMotion();
  const Icon = PRACTICE_ICON[top.slug] ?? Scale;

  return (
    <div className="text-center">
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-forest/15 border border-forest/30 mb-6"
      >
        <Sparkles className="h-4 w-4 text-forest" aria-hidden />
        <span
          className="text-[10px] font-semibold uppercase tracking-[0.22em] text-forest"
          style={{ fontFamily: FONT_MONO }}
        >
          Your recommended practice team
        </span>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0 : 0.55,
          delay: reduce ? 0 : 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="inline-flex items-center justify-center h-20 w-20 rounded-3xl bg-gradient-brass shadow-brass mb-7"
      >
        <Icon className="h-8 w-8 text-ivory" strokeWidth={1.4} />
      </motion.div>

      <h3
        className="text-[clamp(1.9rem,4vw,2.75rem)] leading-tight text-charcoal mb-4 font-semibold"
        style={{ fontFamily: FONT_DISPLAY, fontWeight: 600 }}
      >
        {top.title}
      </h3>
      <p
        className="text-sm md:text-base text-stone max-w-2xl mx-auto leading-relaxed mb-8"
        style={{ fontFamily: FONT_UI }}
      >
        {top.summary}
      </p>

      {/* Action row */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
        <Link
          href={`/practice-areas/${top.slug}`}
          className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-ivory text-sm font-semibold transition-all duration-300 hover:bg-charcoal hover:shadow-lg overflow-hidden"
          style={{ fontFamily: FONT_UI }}
        >
          <span
            aria-hidden
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "linear-gradient(110deg, transparent 30%, rgba(232,217,184,0.25) 50%, transparent 70%)",
              backgroundSize: "200% 100%",
              animation: reduce ? undefined : "shineSweep 1.6s ease",
            }}
          />
          <span className="relative">Learn more about {top.shortTitle}</span>
          <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1.5" />
        </Link>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-brass bg-ivory text-charcoal text-sm font-semibold transition-all duration-300 hover:bg-brass hover:text-ivory hover:shadow-lg"
          style={{ fontFamily: FONT_UI }}
        >
          <span className="relative">Book consultation</span>
          <Clock className="relative h-4 w-4 transition-transform group-hover:scale-110" />
        </Link>
      </div>

      {/* Runner-up suggestion */}
      {runnerUp && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.5,
            delay: reduce ? 0 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto max-w-lg rounded-xl border border-ivory-deep/60 bg-ivory/60 p-4 text-left"
        >
          <span
            className="block text-[10px] uppercase tracking-[0.22em] text-stone mb-1.5"
            style={{ fontFamily: FONT_MONO }}
          >
            You may also want to consider
          </span>
          <Link
            href={`/practice-areas/${runnerUp.slug}`}
            className="group inline-flex items-center gap-2 text-[15px] text-charcoal hover:text-brass transition-colors"
            style={{ fontFamily: FONT_UI }}
          >
            <span className="font-medium">{runnerUp.title}</span>
            <ArrowRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
          </Link>
        </motion.div>
      )}

      {/* Restart */}
      <button
        type="button"
        onClick={onRestart}
        className="mt-7 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-stone hover:text-brass transition-colors"
        style={{ fontFamily: FONT_MONO }}
      >
        <RefreshCw className="h-3 w-3" />
        Start over
      </button>
    </div>
  );
}
