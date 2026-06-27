"use client";

import { useState, useMemo, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Scale,
  Gavel,
  Landmark,
  FileSearch,
  ShieldCheck,
  Building2,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { practiceAreas, type PracticeAreaSlug } from "@/data/practiceAreas";

/* ------------------------------------------------------------------ */
/*  Triage question bank                                              */
/* ------------------------------------------------------------------ */
//
// Each option carries a weight per practice area. The wizard sums the
// weights across all answers and recommends the highest-scoring area.
// Weights are small integers (1-3) — tuned so that a clear single
// signal wins, but mixed signals produce a meaningful "you may also
// want to consider" runner-up.
//
// Questions are written in plain language and avoid legal jargon so
// non-lawyers can self-orient before approaching the firm.

type QuestionOption = {
  label: string;
  description?: string;
  weights: Partial<Record<PracticeAreaSlug, number>>;
};

type Question = {
  id: string;
  prompt: string;
  helper?: string;
  options: QuestionOption[];
};

const QUESTIONS: Question[] = [
  {
    id: "context",
    prompt: "Where is the situation playing out?",
    helper:
      "Choose the setting that best describes where the issue has arisen or is most acute.",
    options: [
      {
        label: "A workplace or employment relationship",
        description: "Dismissal, discipline, restructuring, executive exits, HR policy.",
        weights: { "employment-law": 3 },
      },
      {
        label: "A commercial transaction or market conduct",
        description: "Mergers, supplier agreements, pricing, market-share concerns.",
        weights: { "competition-law": 3, "civil-litigation-adr": 1 },
      },
      {
        label: "A dispute that may go to court or arbitration",
        description: "Breach of contract, partnership fallout, debt recovery, damages.",
        weights: { "civil-litigation-adr": 3, "employment-law": 1 },
      },
      {
        label: "A decision by a government body or regulator",
        description: "Licence refusal, tender award, administrative action, PAJA review.",
        weights: {
          "administrative-constitutional-law": 3,
          "competition-law": 1,
        },
      },
      {
        label: "An allegation of misconduct, fraud or governance failure",
        description: "Internal investigation, financial irregularity, whistleblower report.",
        weights: { "forensic-investigations": 3, "civil-litigation-adr": 1 },
      },
    ],
  },
  {
    id: "party",
    prompt: "Who are you in this matter?",
    helper:
      "Your side of the matter helps us tailor the recommended approach and likely first conversation.",
    options: [
      {
        label: "An employer or business",
        weights: { "employment-law": 1, "competition-law": 1, "forensic-investigations": 1 },
      },
      {
        label: "An employee or executive",
        weights: { "employment-law": 2 },
      },
      {
        label: "A company, board or audit committee",
        weights: {
          "forensic-investigations": 2,
          "competition-law": 1,
          "administrative-constitutional-law": 1,
        },
      },
      {
        label: "A public entity or regulator",
        weights: { "administrative-constitutional-law": 2, "competition-law": 1 },
      },
      {
        label: "An individual or private party in a dispute",
        weights: { "civil-litigation-adr": 2, "employment-law": 1 },
      },
    ],
  },
  {
    id: "urgency",
    prompt: "How time-sensitive is the situation?",
    helper:
      "Strict statutory deadlines apply to many labour, competition and procurement matters — timing affects strategy.",
    options: [
      {
        label: "Immediate — a deadline is approaching or has just passed",
        description: "e.g. CCMA referral within 30 days, tender review within tight window.",
        weights: {
          "employment-law": 2,
          "administrative-constitutional-law": 2,
          "civil-litigation-adr": 1,
        },
      },
      {
        label: "Developing — we want to act before positions harden",
        description: "Early-stage negotiation, structuring, or pre-dispute advice.",
        weights: {
          "competition-law": 2,
          "employment-law": 1,
          "civil-litigation-adr": 1,
        },
      },
      {
        label: "Ongoing — a process we need to manage or investigate",
        description: "Disciplinary enquiry, internal investigation, compliance programme.",
        weights: {
          "forensic-investigations": 2,
          "employment-law": 1,
          "administrative-constitutional-law": 1,
        },
      },
      {
        label: "Strategic — planning ahead, no immediate pressure",
        description: "Policy drafting, transaction structuring, governance review.",
        weights: {
          "competition-law": 1,
          "administrative-constitutional-law": 1,
          "employment-law": 1,
        },
      },
    ],
  },
  {
    id: "dimension",
    prompt: "Does the matter also have a financial or accounting dimension?",
    helper:
      "This is where our multidisciplinary structure adds value — legal and financial perspective in one team.",
    options: [
      {
        label: "Yes — money, accounts or financial reporting is central",
        description: "Quantum disputes, fraud, procurement value, restructuring costs.",
        weights: {
          "forensic-investigations": 3,
          "civil-litigation-adr": 1,
          "competition-law": 1,
        },
      },
      {
        label: "Partly — there are financial implications but the legal question leads",
        description: "Damages claim, severance negotiation, transaction value thresholds.",
        weights: {
          "civil-litigation-adr": 2,
          "employment-law": 1,
          "competition-law": 1,
        },
      },
      {
        label: "No — this is a pure legal or regulatory question",
        description: "Administrative review, constitutional challenge, policy compliance.",
        weights: {
          "administrative-constitutional-law": 2,
          "employment-law": 1,
        },
      },
      {
        label: "Not sure",
        description: "We can help you assess this during the initial conversation.",
        weights: {},
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Icon mapping for results                                          */
/* ------------------------------------------------------------------ */
const ICON_MAP: Record<PracticeAreaSlug, LucideIcon> = {
  "employment-law": Scale,
  "competition-law": Building2,
  "civil-litigation-adr": Gavel,
  "administrative-constitutional-law": Landmark,
  "forensic-investigations": FileSearch,
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */
export function PracticeTriageWizard() {
  const [step, setStep] = useState(0); // 0..QUESTIONS.length-1 = questions, QUESTIONS.length = result
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const reduce = useReducedMotion();
  const headingId = useId();

  const isResult = step >= QUESTIONS.length;

  /* ----- scoring ----- */
  const scored = useMemo(() => {
    const totals: Record<PracticeAreaSlug, number> = {
      "employment-law": 0,
      "competition-law": 0,
      "civil-litigation-adr": 0,
      "administrative-constitutional-law": 0,
      "forensic-investigations": 0,
    };

    QUESTIONS.forEach((q) => {
      const chosen = answers[q.id];
      if (chosen === undefined) return;
      const option = q.options[chosen];
      if (!option) return;
      (Object.keys(option.weights) as PracticeAreaSlug[]).forEach((slug) => {
        totals[slug] += option.weights[slug] ?? 0;
      });
    });

    const ranked = (Object.keys(totals) as PracticeAreaSlug[])
      .map((slug) => {
        const area = practiceAreas.find((a) => a.slug === slug)!;
        return { slug, area, score: totals[slug] };
      })
      .sort((a, b) => b.score - a.score);

    return ranked;
  }, [answers]);

  const top = scored[0];
  const runnerUp = scored[1];
  const totalAnswered = Object.keys(answers).length;

  /* ----- handlers ----- */
  const pick = (qid: string, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [qid]: optionIdx }));
    // small delay so the user sees the selection highlight before transition
    window.setTimeout(() => {
      setStep((s) => Math.min(s + 1, QUESTIONS.length));
    }, 220);
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));
  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  const progress = isResult
    ? 100
    : Math.round((step / QUESTIONS.length) * 100);

  const current = QUESTIONS[step];

  return (
    <section
      id="triage"
      className="relative scroll-mt-24 overflow-hidden bg-ivory py-20 md:py-28"
      aria-labelledby={headingId}
    >
      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grain-overlay pointer-events-none opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-forest/[0.05] blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-brass/[0.06] blur-3xl pointer-events-none"
      />
      {/* Architectural vertical lines */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-[0.03] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 600"
        fill="none"
      >
        {[150, 350, 600, 850, 1050].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="600" stroke="#2A3A2E" strokeWidth="1" />
        ))}
      </svg>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-luxury text-brass">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Self-Help Triage
          </span>
          <h2
            id={headingId}
            className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-charcoal text-balance"
          >
            Not sure which practice area fits your matter?
          </h2>
          <p className="mt-4 text-base md:text-lg text-stone leading-relaxed max-w-2xl mx-auto text-pretty">
            Answer four short questions about your situation. We&rsquo;ll point
            you to the practice area best placed to help — and a fallback if
            your matter spans more than one discipline.
          </p>
        </div>

        {/* Card */}
        <div className="relative rounded-2xl border border-border bg-card/80 glass-panel p-6 md:p-10 shadow-[0_24px_60px_-30px_rgba(28,27,25,0.18)]">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="mb-2 flex items-center justify-between text-xs text-stone">
              <span className="font-medium uppercase tracking-wider">
                {isResult ? "Complete" : `Step ${step + 1} of ${QUESTIONS.length}`}
              </span>
              <span className="tabular-nums">{progress}%</span>
            </div>
            <div
              className="h-1 w-full overflow-hidden rounded-full bg-ivory-warm"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-forest via-forest to-brass"
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!isResult ? (
              <motion.div
                key={`q-${current.id}`}
                initial={reduce ? false : { opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -30 }}
                transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Question */}
                <div className="mb-6">
                  <div className="mb-2 flex items-start gap-3">
                    <HelpCircle className="mt-1 h-5 w-5 flex-shrink-0 text-brass" aria-hidden="true" />
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal leading-snug">
                      {current.prompt}
                    </h3>
                  </div>
                  {current.helper && (
                    <p className="ml-8 text-sm text-stone leading-relaxed">
                      {current.helper}
                    </p>
                  )}
                </div>

                {/* Options */}
                <ul className="space-y-3">
                  {current.options.map((opt, i) => {
                    const selected = answers[current.id] === i;
                    return (
                      <li key={opt.label}>
                        <button
                          type="button"
                          onClick={() => pick(current.id, i)}
                          aria-pressed={selected}
                          className={cn(
                            "group flex w-full items-start gap-4 rounded-xl border p-4 md:p-5 text-left transition-all duration-300",
                            selected
                              ? "border-forest bg-forest/[0.06] shadow-[0_8px_24px_-12px_rgba(42,58,46,0.25)]"
                              : "border-border bg-ivory hover:border-forest/30 hover:bg-forest/[0.03] hover:shadow-sm",
                          )}
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all",
                              selected
                                ? "border-forest bg-forest text-ivory"
                                : "border-stone/40 text-transparent group-hover:border-forest/50",
                            )}
                            aria-hidden="true"
                          >
                            {selected && <CheckCircle2 className="h-4 w-4" />}
                          </span>
                          <span className="flex-1">
                            <span className="block text-sm md:text-base font-medium text-charcoal">
                              {opt.label}
                            </span>
                            {opt.description && (
                              <span className="mt-1 block text-xs md:text-sm text-stone leading-relaxed">
                                {opt.description}
                              </span>
                            )}
                          </span>
                          <ArrowRight
                            className={cn(
                              "mt-1 h-4 w-4 flex-shrink-0 transition-all",
                              selected
                                ? "text-forest translate-x-0 opacity-100"
                                : "text-stone/40 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0",
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Nav */}
                <div className="mt-8 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={back}
                    disabled={step === 0}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
                      step === 0
                        ? "cursor-not-allowed text-stone/40"
                        : "text-stone hover:bg-ivory-warm hover:text-charcoal",
                    )}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                  <span className="text-xs text-stone/70">
                    {totalAnswered} of {QUESTIONS.length} answered
                  </span>
                </div>
              </motion.div>
            ) : (
              /* ---------------- Result ---------------- */
              <motion.div
                key="result"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-luxury text-brass">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Recommendation
                </div>

                <h3 className="font-serif text-2xl md:text-3xl font-semibold leading-tight text-charcoal text-balance">
                  Based on your answers, the closest fit is:
                </h3>

                {/* Top match */}
                <ResultCard
                  rank={1}
                  icon={ICON_MAP[top.slug]}
                  title={top.area.title}
                  tagline={top.area.tagline}
                  summary={top.area.summary}
                  href={`/practice-areas/${top.area.slug}`}
                  score={top.score}
                  best
                />

                {/* Runner up — only if it has a meaningful score */}
                {runnerUp && runnerUp.score > 0 && (
                  <>
                    <p className="mt-8 mb-4 text-sm text-stone leading-relaxed">
                      Your answers also touch on a related area you may want to
                      consider:
                    </p>
                    <ResultCard
                      rank={2}
                      icon={ICON_MAP[runnerUp.slug]}
                      title={runnerUp.area.title}
                      tagline={runnerUp.area.tagline}
                      summary={runnerUp.area.summary}
                      href={`/practice-areas/${runnerUp.area.slug}`}
                      score={runnerUp.score}
                    />
                  </>
                )}

                {/* Disclaimer + actions */}
                <div className="mt-8 rounded-xl border border-brass/30 bg-brass/[0.04] p-5">
                  <p className="text-xs leading-relaxed text-stone">
                    <strong className="text-charcoal">Important:</strong> This
                    triage tool is general guidance only and does not constitute
                    legal advice or create an attorney-client relationship. Many
                    matters span more than one practice area. The most reliable
                    next step is a brief, confidential conversation following a
                    conflict check.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-ivory transition-all hover:bg-forest-light hover:shadow-lg hover:-translate-y-0.5"
                  >
                    Discuss Your Matter
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-charcoal transition-all hover:border-forest/30 hover:bg-ivory-warm"
                  >
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    Start Over
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footnote */}
        <p className="mt-6 text-center text-xs text-stone/70 leading-relaxed">
          The triage wizard runs entirely in your browser — your answers are
          not stored or transmitted.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Result card                                                       */
/* ------------------------------------------------------------------ */
function ResultCard({
  rank,
  icon: Icon,
  title,
  tagline,
  summary,
  href,
  score,
  best = false,
}: {
  rank: number;
  icon: LucideIcon;
  title: string;
  tagline: string;
  summary: string;
  href: string;
  score: number;
  best?: boolean;
}) {
  return (
    <div
      className={cn(
        "mt-5 relative overflow-hidden rounded-2xl border p-6 md:p-7 transition-all",
        best
          ? "border-forest/30 bg-gradient-to-br from-forest/[0.04] to-brass/[0.04] shadow-[0_16px_40px_-20px_rgba(42,58,46,0.2)]"
          : "border-border bg-ivory hover:border-forest/20 hover:shadow-sm",
      )}
    >
      {best && (
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-px brass-line"
        />
      )}
      <div className="flex items-start gap-4 md:gap-5">
        <div
          className={cn(
            "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border",
            best
              ? "bg-forest text-ivory border-forest"
              : "bg-forest/8 text-forest border-forest/15",
          )}
        >
          <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[10px] font-medium uppercase tracking-wider text-brass">
              {rank === 1 ? "Best match" : `Alternative · #${rank}`}
            </span>
            {best && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-forest">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                Confidence: {score} pts
              </span>
            )}
          </div>
          <h4 className="mt-1 font-serif text-xl md:text-2xl font-semibold text-charcoal leading-tight">
            {title}
          </h4>
          <p className="mt-1 text-sm text-stone italic">{tagline}</p>
          <p className="mt-3 text-sm text-stone leading-relaxed line-clamp-3">
            {summary}
          </p>
          <Link
            href={href}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-light transition-colors"
          >
            Explore {title}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
