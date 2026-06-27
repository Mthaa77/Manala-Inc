"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import {
  AlertCircle,
  Search,
  ShieldCheck,
  Compass,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import { useRef } from "react";
import {
  AnimatedSectionHeading,
  SubtleReveal,
} from "@/components/site/reveal";
import { cn } from "@/lib/utils";

const steps: {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    step: "01",
    title: "Initial Enquiry",
    description:
      "You submit an enquiry through our contact form or call our office. We acknowledge receipt and begin a preliminary conflict check.",
    icon: Search,
  },
  {
    step: "02",
    title: "Conflict Review & Matter Assessment",
    description:
      "We complete a conflict check and assess the nature of your matter. If there is no conflict and we can assist, we arrange an initial consultation.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Strategy & Scope",
    description:
      "We discuss your objectives, agree a scope of work, confirm the fee arrangement in writing, and establish a clear communication plan.",
    icon: Compass,
  },
  {
    step: "04",
    title: "Clear Communication & Delivery",
    description:
      "We pursue your matter strategically, communicate progress plainly, and deliver advice and representation aligned to your commercial reality.",
    icon: MessageSquare,
  },
];

/* ── Animated vertical line ── */
function AnimatedLine({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
  const reduce = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const gradient = "bg-gradient-to-b from-brass/60 via-forest/40 to-brass/60";

  return (
    <div className="absolute top-0 bottom-0 w-px overflow-hidden">
      <div className={`absolute inset-0 ${gradient} opacity-30`} />
      {!reduce && (
        <motion.div
          className={`absolute top-0 left-0 right-0 ${gradient}`}
          initial={{ height: "0%" }}
          animate={isInView ? { height: "100%" } : { height: "0%" }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
      {reduce && (
        <div className={`absolute inset-0 ${gradient}`} />
      )}
    </div>
  );
}

/* ── Brass dot ── */
function BrassDot({ delay = 0 }: { delay?: number }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className="h-4 w-4 rounded-full bg-brass ring-4 ring-ivory-warm/50 z-10 flex-shrink-0" />
    );
  }

  return (
    <motion.div
      className="h-4 w-4 rounded-full bg-brass ring-4 ring-ivory-warm/50 z-10 flex-shrink-0"
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.34, 1.56, 0.64, 1],
      }}
    />
  );
}

/* ── Horizontal connector from timeline to card ── */
function Connector({ direction }: { direction: "left" | "right" }) {
  const from = direction === "right" ? "from-brass/50" : "from-brass/20";
  const to = direction === "right" ? "to-brass/20" : "to-brass/50";

  return (
    <div className="hidden md:block w-10 h-px flex-shrink-0">
      <div className={`w-full h-full bg-gradient-to-r ${from} ${to}`} />
    </div>
  );
}

/* ── Step card ── */
type StepAccent = "teal" | "amber" | "burgundy";

const STEP_ACCENTS: StepAccent[] = ["teal", "amber", "burgundy", "teal"];

const ACCENT_SHADOW: Record<StepAccent, string> = {
  teal: "shadow-teal",
  amber: "shadow-amber",
  burgundy: "shadow-burgundy",
};

const ACCENT_ICON: Record<StepAccent, string> = {
  teal: "bg-teal/5 text-teal group-hover:bg-teal/10",
  amber: "bg-amber/5 text-amber-deep group-hover:bg-amber/10",
  burgundy: "bg-burgundy/5 text-burgundy group-hover:bg-burgundy/10",
};

const ACCENT_HEADING: Record<StepAccent, string> = {
  teal: "group-hover:text-teal",
  amber: "group-hover:text-amber-deep",
  burgundy: "group-hover:text-burgundy",
};

const ACCENT_WATERMARK: Record<StepAccent, string> = {
  teal: "text-teal/[0.06]",
  amber: "text-amber/[0.08]",
  burgundy: "text-burgundy/[0.06]",
};

function StepCard({
  step,
  index,
  accent,
}: {
  step: (typeof steps)[number];
  index: number;
  accent: StepAccent;
}) {
  const reduce = useReducedMotion();
  const Icon = step.icon;
  const isRight = index % 2 === 1; // index 1,3 → card on right side

  const card = (
    <div className={cn(
      "group relative p-6 md:p-8 rounded-2xl border border-border bg-card glass-panel transition-all duration-500 hover:border-teal/30 hover:-translate-y-1",
      ACCENT_SHADOW[accent],
      "hover:shadow-teal-lg"
    )}>
      {/* Brass accent line at top — slides in on hover */}
      <div className="absolute top-0 left-0 right-0 h-px overflow-hidden rounded-t-2xl">
        <div className="absolute inset-0 brass-line scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
      </div>

      {/* Step number watermark */}
      <span
        className={cn(
          "font-serif text-8xl font-bold absolute top-4 right-6 select-none pointer-events-none",
          ACCENT_WATERMARK[accent]
        )}
        aria-hidden="true"
      >
        {step.step}
      </span>

      {/* Icon + Title */}
      <div className="flex items-center gap-3 mb-4">
        <div className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-300",
          ACCENT_ICON[accent]
        )}>
          <Icon className="h-5 w-5" />
        </div>
        <h3 className={cn(
          "font-serif text-xl md:text-2xl font-semibold text-charcoal transition-colors",
          ACCENT_HEADING[accent]
        )}>
          {step.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-sm md:text-base text-stone leading-relaxed">
        {step.description}
      </p>
    </div>
  );

  if (reduce) {
    return card;
  }

  return (
    <motion.div
      initial={isRight ? { x: 60, opacity: 0 } : { x: -60, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: 0.15 + index * 0.18,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {card}
    </motion.div>
  );
}

/* ── Main component ── */
export function HowWeWork() {
  const timelineRef = useRef<HTMLElement>(null);

  return (
    <section className="relative py-20 md:py-28 bg-ivory-warm/50 overflow-hidden band-jewel-top">
      {/* ── Background decorations ── */}

      {/* Vibrant jewel mesh overlay — atmospheric depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mesh-jewel-light opacity-40 pointer-events-none"
      />

      {/* Decorative brass hairline at very top */}
      <div className="absolute top-0 left-0 right-0 h-px brass-line" />

      {/* Faint brass gradient sweep at the top */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-brass/[0.06] to-transparent pointer-events-none" />

      {/* Subtle architectural SVG guide lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03]"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Vertical guide lines */}
        <line x1="10%" y1="0" x2="10%" y2="100%" stroke="#A88A57" strokeWidth="0.5" />
        <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#A88A57" strokeWidth="0.5" />
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#A88A57" strokeWidth="0.5" />
        <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#A88A57" strokeWidth="0.5" />
        <line x1="90%" y1="0" x2="90%" y2="100%" stroke="#A88A57" strokeWidth="0.5" />
        {/* Horizontal guide lines */}
        <line x1="0" y1="20%" x2="100%" y2="20%" stroke="#A88A57" strokeWidth="0.5" />
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#A88A57" strokeWidth="0.5" />
        <line x1="0" y1="80%" x2="100%" y2="80%" stroke="#A88A57" strokeWidth="0.5" />
      </svg>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSectionHeading
          eyebrow="How We Work"
          title="A clear, structured path from enquiry to resolution."
          description="We believe clients should understand how their matter will be handled from the outset. Here is what to expect when you engage us."
          align="center"
          gradient
          gradientVariant="teal-amber"
          className="mb-14 md:mb-16 relative"
        />

        {/* ── Timeline ── */}
        <div ref={timelineRef} className="relative">
          {/* ─── Desktop layout: alternating left/right ─── */}
          <div className="hidden md:block">
            {/* Central vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px">
              <AnimatedLine containerRef={timelineRef} />
            </div>

            <div className="space-y-12 lg:space-y-16">
              {steps.map((step, i) => {
                const isRight = i % 2 === 1;

                return (
                  <div key={step.step} className="relative flex items-center">
                    {isRight ? (
                      /* Card on RIGHT side */
                      <>
                        <div className="w-[calc(50%-2rem)]" />
                        <div className="flex items-center justify-center px-0 flex-shrink-0">
                          <Connector direction="left" />
                          <BrassDot delay={0.3 + i * 0.2} />
                          <Connector direction="right" />
                        </div>
                        <div className="w-[calc(50%-2rem)]">
                          <StepCard step={step} index={i} accent={STEP_ACCENTS[i % STEP_ACCENTS.length]} />
                        </div>
                      </>
                    ) : (
                      /* Card on LEFT side */
                      <>
                        <div className="w-[calc(50%-2rem)]">
                          <StepCard step={step} index={i} accent={STEP_ACCENTS[i % STEP_ACCENTS.length]} />
                        </div>
                        <div className="flex items-center justify-center px-0 flex-shrink-0">
                          <Connector direction="left" />
                          <BrassDot delay={0.3 + i * 0.2} />
                          <Connector direction="right" />
                        </div>
                        <div className="w-[calc(50%-2rem)]" />
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ─── Mobile layout: all steps on right, line on left ─── */}
          <div className="md:hidden">
            {/* Left-aligned vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px">
              <AnimatedLine containerRef={timelineRef} />
            </div>

            <div className="space-y-10">
              {steps.map((step, i) => (
                <div key={step.step} className="relative flex items-start">
                  {/* Brass dot on the line */}
                  <div className="absolute left-8 -translate-x-1/2 top-8">
                    <BrassDot delay={0.3 + i * 0.2} />
                  </div>

                  {/* Card with left padding to clear the timeline */}
                  <div className="ml-16 w-[calc(100%-4rem)]">
                    <StepCard step={step} index={i} accent={STEP_ACCENTS[i % STEP_ACCENTS.length]} />
                  </div>
                </div>
              ))}
            </div>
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
