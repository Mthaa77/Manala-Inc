"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export function CEOWelcome() {
  const reduce = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative py-16 md:py-24 lg:py-32 px-6 md:px-8 lg:px-12 bg-background">
      {/* Subtle background gradient accent */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(240, 201, 119, 0.08) 0%, transparent 60%)",
        }}
      />

      <motion.div
        className="relative max-w-7xl mx-auto"
        initial={reduce ? "visible" : "hidden"}
        whileInView={reduce ? "visible" : "visible"}
        viewport={{ once: true, margin: "0px 0px -200px 0px" }}
        variants={containerVariants}
      >
        {/* Content grid: image left, text right on desktop; stacked on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* CEO Image */}
          <motion.div
            className="lg:col-span-5 relative"
            variants={itemVariants}
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-forest-lg border border-brass/20">
              <Image
                src="/images/team/thato-ceo-1600.jpg"
                alt="Thato Manala — Founder & CEO, Manala & Co Incorporated"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
                priority
              />
              
              {/* Gradient overlay for depth */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(28,27,25,0.1) 0%, transparent 50%, rgba(240,201,119,0.05) 100%)",
                }}
              />

              {/* Decorative brass frame accent */}
              <div className="absolute top-4 left-4 right-4 bottom-4 rounded-xl border border-brass/30 pointer-events-none" />
            </div>
          </motion.div>

          {/* Message Content */}
          <motion.div className="lg:col-span-7" variants={itemVariants}>
            {/* Eyebrow */}
            <div
              className="text-[10px] uppercase tracking-[0.22em] text-brass mb-3 md:mb-4"
              style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            >
              A Message from Our Founder
            </div>

            {/* Main heading */}
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 md:mb-8 text-foreground"
              style={{
                fontFamily:
                  'var(--font-fraunces), var(--font-cormorant), Georgia, serif',
                letterSpacing: "-0.025em",
                textShadow:
                  "0 1px 2px rgba(28, 27, 25, 0.06), 0 4px 12px rgba(28, 27, 25, 0.08)",
              }}
            >
              Welcome to <span className="text-brass">Manala & Co</span>
            </h2>

            {/* Message body */}
            <div className="space-y-4 md:space-y-6 mb-8 md:mb-10">
              <p className="text-base md:text-lg text-charcoal-soft leading-relaxed">
                At Manala & Co Incorporated, we believe that exceptional legal practice is built on three pillars: uncompromising expertise, unwavering integrity, and genuine partnership with our clients.
              </p>

              <p className="text-base md:text-lg text-charcoal-soft leading-relaxed">
                Our team is composed of seasoned legal professionals united by a shared commitment to excellence. We don&apos;t simply provide legal advice—we become invested partners in your success, working collaboratively to navigate complexity and deliver outcomes that matter.
              </p>

              <p className="text-base md:text-lg text-charcoal-soft leading-relaxed">
                Whether you&apos;re navigating employment disputes, managing corporate transactions, or seeking strategic litigation guidance, you&apos;ll find in us a team that combines deep sector knowledge with pragmatic problem-solving. We pride ourselves on clear communication, transparent fee structures, and a client-first approach to every engagement.
              </p>

              <p className="text-base md:text-lg text-charcoal-soft leading-relaxed">
                I invite you to explore what we do and how we work. I&apos;m confident you&apos;ll find a partner worthy of your trust.
              </p>
            </div>

            {/* Signature */}
            <motion.div className="pt-4 md:pt-6 border-t border-brass/20" variants={itemVariants}>
              <div className="space-y-1">
                <div
                  className="text-lg md:text-xl font-semibold text-foreground"
                  style={{
                    fontFamily:
                      'var(--font-fraunces), var(--font-cormorant), Georgia, serif',
                  }}
                >
                  Thato Manala
                </div>
                <div className="text-sm text-muted-foreground">
                  Founder & Chief Executive Officer
                </div>
                <div className="text-xs text-brass/70 pt-2">
                  Manala & Co Incorporated
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
