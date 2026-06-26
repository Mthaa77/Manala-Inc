"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  Clock,
  Receipt,
  Percent,
  CalendarClock,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Premium font constants (Tailwind 4 safe)                          */
/* ------------------------------------------------------------------ */
const FONT_DISPLAY = 'var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = 'var(--font-jakarta), system-ui, -apple-system, sans-serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

/* ------------------------------------------------------------------ */
/*  Fee models data                                                    */
/* ------------------------------------------------------------------ */
type FeeModel = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
};

const FEE_MODELS: FeeModel[] = [
  {
    id: "hourly",
    title: "Hourly engagements",
    description:
      "For complex, unpredictable matters where scope evolves. Itemised billing with monthly narrative so you always know what was done and why.",
    icon: Clock,
    href: "/fees-and-process#hourly",
  },
  {
    id: "fixed-fee",
    title: "Fixed-fee engagements",
    description:
      "Defined scope, defined price. Ideal for transactions, opinions, policy drafting and other matters where the work can be clearly bounded upfront.",
    icon: Receipt,
    href: "/fees-and-process#fixed-fee",
  },
  {
    id: "contingency",
    title: "Contingency & risk-sharing",
    description:
      "For qualifying disputes, fees align with outcome. Subject to LSSA conduct rules and a conflict check — never available for criminal or family matters.",
    icon: Percent,
    href: "/fees-and-process#contingency",
  },
  {
    id: "retainer",
    title: "Retainer arrangements",
    description:
      "Monthly advisory support for employers and boards. Priority turnaround, fixed monthly fee, and a named lead attorney on standby for your team.",
    icon: CalendarClock,
    href: "/fees-and-process#retainer",
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */
export function FeeModelsPreview() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="fee-models-heading"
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
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        {/* Deep forest orb top-left — animated, BOLD */}
        {!reduce && (
          <div
            className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(26,36,29,0.8) 0%, rgba(42,58,46,0.45) 40%, transparent 70%)",
              filter: "blur(55px)",
              animation: "orbFloatSlow 26s ease-in-out infinite",
            }}
          />
        )}
        {/* Brass orb bottom-right — animated, BOLD vibrant */}
        {!reduce && (
          <div
            className="absolute -bottom-32 -right-32 w-[550px] h-[550px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(168,138,87,0.38) 0%, rgba(176,117,86,0.18) 40%, transparent 70%)",
              filter: "blur(50px)",
              animation: "orbFloat 24s ease-in-out infinite",
            }}
          />
        )}
        {/* Copper mid — animated pulse, BOLD */}
        {!reduce && (
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse, rgba(176,117,86,0.20) 0%, transparent 60%)",
              filter: "blur(55px)",
              animation: "pulseGlow 8s ease-in-out infinite",
            }}
          />
        )}
        {/* Sage accent — BOLD color variety */}
        {!reduce && (
          <div
            className="absolute top-[20%] right-[15%] w-[360px] h-[360px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(92,114,100,0.34) 0%, transparent 65%)",
              filter: "blur(40px)",
              animation: "orbFloatSlow 30s ease-in-out infinite reverse",
            }}
          />
        )}
        {/* Brass-pale highlight — additional vibrancy */}
        {!reduce && (
          <div
            className="absolute bottom-[30%] left-[20%] w-[280px] h-[280px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(232,217,184,0.20) 0%, transparent 65%)",
              filter: "blur(35px)",
              animation: "orbFloat 28s ease-in-out infinite",
            }}
          />
        )}
        {/* Geometric blueprint grid */}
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
        {/* Chevron directional accent */}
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
        {/* ---- Header (custom dark variant) ---- */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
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
              Fee transparency
            </span>
          </motion.div>

          <motion.h2
            id="fee-models-heading"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] tracking-[-0.02em] text-ivory"
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}
          >
            Four ways to engage.{" "}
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
              One clear price.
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
            Every mandate is priced against the model that best fits the work —
            not the one that best fits the firm. Full disclosure is documented
            in the engagement letter before any work is billed.
          </motion.p>
        </div>

        {/* ---- Fee model cards grid ---- */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEE_MODELS.map((model, i) => (
            <motion.div
              key={model.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: reduce ? 0 : i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <FeeModelCard model={model} index={i} reduce={reduce} />
            </motion.div>
          ))}
        </div>

        {/* ---- CTA row ---- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.7,
            delay: reduce ? 0 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-12 md:mt-16 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/fees-and-process"
            className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-ivory text-sm font-medium shadow-brass transition-all duration-300 hover:shadow-brass-lg overflow-hidden"
            style={{
              fontFamily: FONT_UI,
              background:
                "linear-gradient(120deg, #E8D9B8 0%, #C2A679 30%, #A88A57 55%, #B07556 80%, #8A553E 100%)",
              backgroundSize: "200% auto",
            }}
          >
            <span
              aria-hidden
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  "linear-gradient(110deg, transparent 30%, rgba(246,242,234,0.30) 50%, transparent 70%)",
                backgroundSize: "200% 100%",
                animation: reduce ? undefined : "shineSweep 1.6s ease",
              }}
            />
            {!reduce && (
              <span
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(120deg, #E8D9B8 0%, #C2A679 30%, #A88A57 55%, #B07556 80%, #8A553E 100%)",
                  backgroundSize: "200% auto",
                  animation: "gradientShift 6s ease infinite",
                }}
              />
            )}
            <span className="relative">View full fee disclosure</span>
            <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.18em] text-stone-light hover:text-brass transition-colors"
            style={{ fontFamily: FONT_MONO }}
          >
            Or discuss your matter first
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Fee model card                                                    */
/* ------------------------------------------------------------------ */
function FeeModelCard({
  model,
  index,
  reduce,
}: {
  model: FeeModel;
  index: number;
  reduce: boolean | null;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const Icon = model.icon;

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    if (reduce) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x}%`);
    el.style.setProperty("--my", `${y}%`);
  }

  return (
    <Link
      ref={cardRef}
      href={model.href}
      onMouseMove={handleMouseMove}
      className="group relative block h-full rounded-2xl overflow-hidden border border-brass/20 p-6 transition-all duration-500 hover:border-brass/40 hover:shadow-brass-lg hover:-translate-y-1"
      style={{
        background:
          "linear-gradient(135deg, rgba(45,43,39,0.85) 0%, rgba(28,27,25,0.75) 50%, rgba(26,36,29,0.65) 100%)",
        transition: reduce
          ? "background-color 0.3s ease, border-color 0.3s ease"
          : undefined,
      }}
      aria-label={`Read more about ${model.title}`}
    >
      {/* Inner mesh gradient overlay — atmospheric depth */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-mesh-brass-glow opacity-30"
      />
      {/* Cursor spotlight — vibrant */}
      {!reduce && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(circle 260px at var(--mx, 50%) var(--my, 50%), rgba(168,138,87,0.16), rgba(176,117,86,0.06) 40%, transparent 65%)",
          }}
        />
      )}
      {/* Diagonal pattern overlay */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none pattern-diagonal opacity-30"
      />
      {/* Top brass gradient hairline — vibrant */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"
        style={{
          background:
            "linear-gradient(to right, rgba(194,166,121,0.6), rgba(176,117,86,0.7), rgba(168,138,87,0.5), rgba(194,166,121,0.6))",
        }}
      />
      {/* Corner accent — brass glow on hover */}
      <span
        aria-hidden
        className="absolute -top-16 -right-16 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(168,138,87,0.30) 0%, transparent 60%)",
          filter: "blur(20px)",
        }}
      />

      {/* Index marker — gradient text */}
      <span
        className="relative text-[10px] uppercase tracking-[0.22em] mb-4 block"
        style={{
          fontFamily: FONT_MONO,
          background:
            "linear-gradient(90deg, #E8D9B8, #C2A679, #B07556)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        0{index + 1}
      </span>

      {/* Icon — vibrant gradient with glow */}
      <div
        className="relative mb-5 inline-flex items-center justify-center h-11 w-11 rounded-xl border border-brass/30 transition-all duration-500 group-hover:scale-110"
        style={{
          background:
            "linear-gradient(135deg, rgba(168,138,87,0.20) 0%, rgba(176,117,86,0.12) 50%, rgba(122,98,56,0.18) 100%)",
          boxShadow: "0 0 20px rgba(168,138,87,0.15)",
        }}
      >
        <Icon
          className="h-5 w-5 transition-colors"
          strokeWidth={1.5}
          style={{ color: "#C2A679" }}
        />
      </div>

      {/* Title */}
      <h3
        className="relative text-[1.25rem] leading-tight text-ivory mb-3"
        style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}
      >
        {model.title}
      </h3>

      {/* Description */}
      <p
        className="relative text-[13px] text-stone-light leading-relaxed mb-5"
        style={{ fontFamily: FONT_UI }}
      >
        {model.description}
      </p>

      {/* Footer link */}
      <div
        className="relative inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-brass group-hover:text-brass-light transition-colors"
        style={{ fontFamily: FONT_MONO }}
      >
        Learn more
        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
