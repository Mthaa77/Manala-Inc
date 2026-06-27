"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { MapPin, Clock, Phone, Mail, ExternalLink, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

/* ------------------------------------------------------------------ */
/*  Premium font constants (Tailwind 4 safe)                          */
/* ------------------------------------------------------------------ */
const FONT_DISPLAY = 'var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = 'var(--font-jakarta), system-ui, -apple-system, sans-serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

/* ------------------------------------------------------------------ */
/*  Google Maps directions URL                                         */
/* ------------------------------------------------------------------ */
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  siteConfig.address.full,
)}`;

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */
export function OfficePresence() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="office-presence-heading"
      className="relative overflow-hidden bg-gradient-ivory band-jewel-top"
    >
      {/* Vibrant jewel-tone mesh overlay — adds multi-color depth */}
      <div
        aria-hidden
        className="absolute inset-0 bg-mesh-jewel-light opacity-40 pointer-events-none"
      />
      {/* Vibrant mesh gradient — atmospheric depth */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-mesh-dusk opacity-90"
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
      {/* Animated floating orbs — BOLD saturated */}
      {!reduce && (
        <>
          <div
            aria-hidden
            className="absolute top-[10%] left-[5%] w-[380px] h-[380px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(168,138,87,0.30) 0%, transparent 65%)",
              filter: "blur(38px)",
              animation: "orbFloat 24s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden
            className="absolute bottom-[20%] right-[10%] w-[340px] h-[340px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(176,117,86,0.28) 0%, transparent 65%)",
              filter: "blur(38px)",
              animation: "orbFloatSlow 28s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden
            className="absolute top-[50%] left-[45%] w-[280px] h-[280px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(92,114,100,0.24) 0%, transparent 70%)",
              filter: "blur(35px)",
              animation: "orbFloat 32s ease-in-out infinite reverse",
            }}
          />
          <div
            aria-hidden
            className="absolute bottom-[40%] right-[30%] w-[220px] h-[220px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(194,166,121,0.22) 0%, transparent 65%)",
              filter: "blur(28px)",
              animation: "orbFloatSlow 26s ease-in-out infinite",
            }}
          />
        </>
      )}
      {/* Geometric crosshatch pattern */}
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
      {/* Concentric rings */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none pattern-rings opacity-40"
        style={{
          maskImage:
            "radial-gradient(ellipse 65% 55% at 50% 50%, black 0%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 55% at 50% 50%, black 0%, transparent 80%)",
        }}
      />
      {/* Top brass hairline — vibrant */}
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

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* ---- Left column: content ---- */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span
              className="block text-[10px] uppercase tracking-[0.22em] mb-3"
              style={{
                fontFamily: FONT_MONO,
                background:
                  "linear-gradient(90deg, #7A6238, #A88A57, #B07556)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Visit our Pretoria office
            </span>

            <h2
              id="office-presence-heading"
              className="text-[clamp(2rem,3.5vw,2.75rem)] leading-[1.05] tracking-[-0.02em] text-charcoal mb-5"
              style={{
                fontFamily:
                  'var(--font-fraunces), var(--font-cormorant), Georgia, serif',
                fontWeight: 500,
                fontOpticalSizing: 'auto',
                fontVariationSettings: '"opsz" 60, "SOFT" 0, "WONK" 0',
              }}
            >
              Where to find us.{" "}
              <span className="text-gradient-teal-amber">
                Visit us.
              </span>
            </h2>

            <div
              className="space-y-4 text-[15px] text-stone leading-relaxed mb-8 max-w-xl"
              style={{ fontFamily: FONT_UI }}
            >
              <p>
                Our offices are in Menlyn Maine, Pretoria — a node chosen for
                accessibility to the High Court, the Labour Court, and major
                commercial clients. Walk-ins are by appointment only; please
                reach out first so we can prepare for your matter.
              </p>
              <p>
                Free on-site parking is available. Sessions can also be conducted
                virtually by Zoom or Microsoft Teams for clients outside Gauteng.
              </p>
            </div>

            {/* Info cards stack */}
            <div className="space-y-3">
              {/* Address card */}
              <InfoCard
                icon={MapPin}
                label="Street address"
                href={DIRECTIONS_URL}
                external
                cta="Get directions"
              >
                <p style={{ fontFamily: FONT_UI }}>
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}, {siteConfig.city},{" "}
                  {siteConfig.address.province},{" "}
                  {siteConfig.address.postalCode}
                </p>
              </InfoCard>

              {/* Hours card */}
              <InfoCard icon={Clock} label="Office hours">
                <ul
                  className="space-y-1"
                  style={{ fontFamily: FONT_UI }}
                >
                  {siteConfig.officeHours.map((entry) => (
                    <li
                      key={entry.day}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <span className="text-charcoal text-[14px]">
                        {entry.day}
                      </span>
                      <span className="text-stone text-[13px] text-right">
                        {entry.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </InfoCard>

              {/* Contact card */}
              <InfoCard icon={Phone} label="Phone & email">
                <div
                  className="space-y-1.5"
                  style={{ fontFamily: FONT_UI }}
                >
                  <a
                    href={`tel:${siteConfig.phone.primary.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 text-[14px] text-charcoal hover:text-brass transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} />
                    {siteConfig.phone.primaryDisplay}
                  </a>
                  <a
                    href={`mailto:${siteConfig.email.general}`}
                    className="flex items-center gap-2 text-[14px] text-charcoal hover:text-brass transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} />
                    {siteConfig.email.general}
                  </a>
                </div>
              </InfoCard>
            </div>
          </motion.div>

          {/* ---- Right column: premium visual card ---- */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.8,
              delay: reduce ? 0 : 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="relative rounded-2xl overflow-hidden bg-gradient-forest-radial text-ivory shadow-forest-lg grain-overlay border-glow-teal">
              {/* Inner gradient hairline */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(168,138,87,0.55), transparent)",
                }}
              />
              {/* Atmospheric corner glow */}
              <div
                aria-hidden
                className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-brass/10 blur-3xl pointer-events-none"
              />

              <div className="relative p-8 md:p-10">
                {/* Stylized map — teal glow border for jewel-tone accent */}
                <div className="relative aspect-[5/4] rounded-xl overflow-hidden bg-forest-deep/40 border border-teal/25 mb-6">
                  {/* Abstract Pretoria grid */}
                  <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 500 400"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden
                  >
                    {/* Major roads (horizontal) */}
                    <line x1="0" y1="120" x2="500" y2="120" stroke="#A88A57" strokeWidth="1.2" opacity="0.35" />
                    <line x1="0" y1="220" x2="500" y2="220" stroke="#A88A57" strokeWidth="1.5" opacity="0.5" />
                    <line x1="0" y1="300" x2="500" y2="300" stroke="#A88A57" strokeWidth="1" opacity="0.25" />
                    {/* Major roads (vertical) */}
                    <line x1="130" y1="0" x2="130" y2="400" stroke="#A88A57" strokeWidth="1" opacity="0.25" />
                    <line x1="250" y1="0" x2="250" y2="400" stroke="#A88A57" strokeWidth="1.5" opacity="0.5" />
                    <line x1="370" y1="0" x2="370" y2="400" stroke="#A88A57" strokeWidth="1" opacity="0.25" />
                    {/* Diagonal artery */}
                    <line x1="0" y1="400" x2="500" y2="0" stroke="#A88A57" strokeWidth="1" opacity="0.18" />
                    <line x1="0" y1="0" x2="500" y2="400" stroke="#A88A57" strokeWidth="0.8" opacity="0.15" />
                    {/* Subtle blocks */}
                    <rect x="150" y="140" width="80" height="60" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.06" />
                    <rect x="280" y="240" width="70" height="50" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.06" />
                    <rect x="60" y="240" width="60" height="50" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.06" />
                    <rect x="380" y="140" width="80" height="60" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.06" />

                    {/* Pulsing location marker at center */}
                    <g>
                      {/* Outer pulse rings */}
                      <circle
                        cx="250"
                        cy="200"
                        r="30"
                        stroke="#C2A679"
                        strokeWidth="1"
                        opacity="0.4"
                      >
                        {!reduce && (
                          <animate
                            attributeName="r"
                            from="20"
                            to="45"
                            dur="2.6s"
                            repeatCount="indefinite"
                          />
                        )}
                        {!reduce && (
                          <animate
                            attributeName="opacity"
                            from="0.6"
                            to="0"
                            dur="2.6s"
                            repeatCount="indefinite"
                          />
                        )}
                      </circle>
                      <circle
                        cx="250"
                        cy="200"
                        r="20"
                        stroke="#C2A679"
                        strokeWidth="1.2"
                        opacity="0.6"
                      >
                        {!reduce && (
                          <animate
                            attributeName="r"
                            from="14"
                            to="30"
                            dur="2.6s"
                            begin="0.8s"
                            repeatCount="indefinite"
                          />
                        )}
                        {!reduce && (
                          <animate
                            attributeName="opacity"
                            from="0.7"
                            to="0"
                            dur="2.6s"
                            begin="0.8s"
                            repeatCount="indefinite"
                          />
                        )}
                      </circle>
                      {/* Center pin */}
                      <circle cx="250" cy="200" r="8" fill="#A88A57" />
                      <circle cx="250" cy="200" r="3" fill="#F6F2EA" />
                    </g>
                  </svg>

                  {/* Label overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                    <div>
                      <div
                        className="text-[9px] uppercase tracking-[0.22em] text-amber/90 mb-0.5"
                        style={{ fontFamily: FONT_MONO }}
                      >
                        Located in
                      </div>
                      <div
                        className="text-[1.1rem] leading-tight text-ivory"
                        style={{
                          fontFamily:
                            'var(--font-fraunces), var(--font-cormorant), Georgia, serif',
                          fontStyle: "italic",
                          fontWeight: 500,
                          fontOpticalSizing: 'auto',
                          fontVariationSettings: '"opsz" 36',
                        }}
                      >
                        Menlyn Maine · Pretoria
                      </div>
                    </div>
                    <a
                      href={DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-ivory/10 border border-teal/30 backdrop-blur-sm text-[10px] uppercase tracking-[0.16em] text-amber hover:bg-teal/20 hover:border-teal/50 transition-colors"
                      style={{ fontFamily: FONT_MONO }}
                      aria-label="Open in Google Maps"
                    >
                      Map
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Office stats row */}
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {[
                    { label: "Established", value: "2021" },
                    { label: "Province", value: "Gauteng" },
                    { label: "Time zone", value: "SAST · UTC+2" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-teal/15 bg-charcoal-soft/30 p-3"
                    >
                      <div
                        className="text-[9px] uppercase tracking-[0.18em] text-teal-light/80 mb-1"
                        style={{ fontFamily: FONT_MONO }}
                      >
                        {stat.label}
                      </div>
                      <div
                        className="text-[14px] text-ivory"
                        style={{
                          fontFamily:
                            'var(--font-fraunces), var(--font-cormorant), Georgia, serif',
                          fontWeight: 500,
                          fontOpticalSizing: 'auto',
                          fontVariationSettings: '"opsz" 36',
                        }}
                      >
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  href="/contact"
                  className="group relative flex w-full items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-brass text-ivory text-sm font-medium shadow-amber transition-all duration-300 hover:shadow-amber overflow-hidden"
                  style={{ fontFamily: FONT_UI }}
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "linear-gradient(110deg, transparent 30%, rgba(246,242,234,0.22) 50%, transparent 70%)",
                      backgroundSize: "200% 100%",
                      animation: reduce ? undefined : "shineSweep 1.6s ease",
                    }}
                  />
                  <span className="relative">Schedule a consultation</span>
                  <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Info card                                                         */
/* ------------------------------------------------------------------ */
function InfoCard({
  icon: Icon,
  label,
  href,
  external,
  cta,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  href?: string;
  external?: boolean;
  cta?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative rounded-xl border border-ivory-deep/60 bg-ivory p-4 transition-all duration-300 hover:border-teal/40 hover:shadow-teal">
      <div className="flex items-start gap-3.5">
        <div className="shrink-0 inline-flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-forest shadow-forest">
          <Icon className="h-4.5 w-4.5 text-ivory" strokeWidth={1.5} />
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="text-[10px] uppercase tracking-[0.22em] text-stone mb-1.5"
            style={{ fontFamily: FONT_MONO }}
          >
            {label}
          </div>
          <div className="text-[14px] text-charcoal leading-relaxed">
            {children}
          </div>
          {href && cta && (
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="mt-2 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-teal hover:text-teal-deep transition-colors"
              style={{ fontFamily: FONT_MONO }}
            >
              {cta}
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
