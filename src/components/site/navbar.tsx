"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Phone,
  Mail,
  MapPin,
  X,
  ArrowUpRight,
  Search,
  ChevronDown,
  Scale,
  Landmark,
  Gavel,
  FileSearch,
  ShieldCheck,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { practiceAreas } from "@/data/practiceAreas";
import { useCallBack } from "@/lib/callback-store";
import { useCommandPalette } from "@/lib/command-palette-store";
import { cn } from "@/lib/utils";
import { CtaButton } from "./cta-button";

/* ------------------------------------------------------------------ */
/* Navbar — premium glass morphism + mega-menu + scroll-aware shrink   */
/* ------------------------------------------------------------------ */
/* Upgraded with:                                                      */
/*  - Scroll-aware shrink (top bar collapses, main bar compresses)    */
/*  - Glass morphism backdrop blur with brass hairline                */
/*  - Mega-menu for Practice Areas (5 cards with icons + taglines)    */
/*  - Animated underline indicator on hover (spring physics)          */
/*  - Premium logo with brass accent dot + Cormorant Garamond wordmark*/
/*  - Top utility bar with contact info (collapses on scroll)         */
/*  - Mobile: full-screen overlay with staggered link reveals         */
/* ------------------------------------------------------------------ */

const PRACTICE_ICONS: Record<string, LucideIcon> = {
  scale: Scale,
  gavel: Gavel,
  landmark: Landmark,
  fileSearch: FileSearch,
  shieldCheck: ShieldCheck,
  building: Landmark,
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaHovered, setMegaHovered] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const megaTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change — intentional setState on navigation
  const prevPath = useRef(pathname);
  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMobileOpen(false);
      setMegaOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Mega-menu hover handling with delay to prevent flicker
  const openMega = () => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setMegaOpen(true);
    setMegaHovered(true);
  };
  const closeMega = () => {
    setMegaHovered(false);
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    megaTimeout.current = setTimeout(() => setMegaOpen(false), 180);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isPracticeActive = pathname.startsWith("/practice-areas");

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Top utility bar — collapses on scroll */}
        <div
          className={cn(
            "hidden lg:block transition-all duration-500 overflow-hidden bg-charcoal text-ivory/80 border-b border-brass/10",
            scrolled ? "h-0 opacity-0" : "h-9 opacity-100"
          )}
        >
          <div className="mx-auto max-w-7xl px-8 h-full flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-brass" strokeWidth={1.75} />
                <span style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}>
                  Menlyn Maine, Pretoria
                </span>
              </span>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="inline-flex items-center gap-1.5 hover:text-brass transition-colors"
              >
                <Phone className="h-3 w-3 text-brass" strokeWidth={1.75} />
                {siteConfig.phone.primaryDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.email.general}`}
                className="inline-flex items-center gap-1.5 hover:text-brass transition-colors"
              >
                <Mail className="h-3 w-3 text-brass" strokeWidth={1.75} />
                {siteConfig.email.general}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3 text-brass" strokeWidth={1.75} />
                <span style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}>
                  Mon–Fri 08:00–17:00
                </span>
              </span>
            </div>
            <button
              onClick={() => useCallBack.getState().setOpen(true)}
              className="inline-flex items-center gap-1 hover:text-brass transition-colors font-medium"
              style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
            >
              Request a Call Back
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Main nav — glass morphism */}
        <div
          className={cn(
            "transition-all duration-500 relative",
            scrolled
              ? "bg-ivory/85 backdrop-blur-xl border-b border-brass/15 shadow-premium-md"
              : "bg-ivory/40 backdrop-blur-md border-b border-transparent"
          )}
        >
          {/* Brass hairline at top when scrolled */}
          {scrolled && (
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent" />
          )}

          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div
              className={cn(
                "flex items-center justify-between transition-all duration-500",
                scrolled ? "h-16" : "h-20"
              )}
            >
              {/* Logo — premium with brass accent */}
              <Link
                href="/"
                className="group flex items-center gap-3"
                aria-label="Manala & Co Incorporated home"
              >
                <div className="relative">
                  <div
                    className={cn(
                      "flex items-center justify-center rounded-md bg-gradient-forest text-ivory font-semibold shadow-forest transition-all duration-500 group-hover:scale-105 group-hover:shadow-forest-lg",
                      scrolled ? "h-9 w-9 text-lg" : "h-11 w-11 text-xl"
                    )}
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    M
                  </div>
                  {/* Brass accent dot */}
                  <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-brass shadow-brass transition-all duration-500 group-hover:scale-125 group-hover:bg-brass-light" />
                  {/* Brass ring on hover */}
                  <div className="absolute inset-0 rounded-md border border-brass/0 group-hover:border-brass/40 transition-all duration-500" />
                </div>
                <div className="flex flex-col leading-none">
                  <span
                    className={cn(
                      "font-semibold tracking-tight transition-all duration-500 text-charcoal",
                      scrolled ? "text-base" : "text-lg"
                    )}
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    Manala & Co
                  </span>
                  <span
                    className={cn(
                      "text-[10px] uppercase tracking-luxury font-medium transition-colors text-stone",
                      scrolled ? "text-[9px]" : "text-[10px]"
                    )}
                    style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
                  >
                    Incorporated
                  </span>
                </div>
              </Link>

              {/* Desktop nav */}
              <nav className="hidden lg:flex items-center gap-1">
                {siteConfig.nav.map((item) => {
                  const isPractice = item.href === "/practice-areas";
                  const active = isActive(item.href);
                  return (
                    <div
                      key={item.href}
                      onMouseEnter={isPractice ? openMega : undefined}
                      onMouseLeave={isPractice ? closeMega : undefined}
                      className="relative"
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "relative px-4 py-2 text-sm font-medium transition-colors rounded-full inline-flex items-center gap-1.5",
                          active
                            ? "text-forest"
                            : "text-charcoal/70 hover:text-forest"
                        )}
                        style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
                      >
                        {item.label}
                        {isPractice && (
                          <ChevronDown
                            className={cn(
                              "h-3 w-3 transition-transform duration-300",
                              megaOpen && "rotate-180"
                            )}
                            strokeWidth={2}
                          />
                        )}
                        {/* Active indicator pill */}
                        {active && !isPractice && (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute inset-0 -z-10 rounded-full bg-forest/8"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                        {/* Animated underline on hover */}
                        <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-px w-0 bg-gradient-to-r from-transparent via-brass to-transparent transition-all duration-400 group-hover:w-full" />
                      </Link>
                    </div>
                  );
                })}
              </nav>

              {/* CTA + mobile toggle */}
              <div className="flex items-center gap-3">
                {/* Command palette trigger — desktop only (lg+) */}
                <button
                  type="button"
                  onClick={() => useCommandPalette.getState().setOpen(true)}
                  className="hidden lg:inline-flex h-10 items-center gap-2 rounded-full border border-border bg-ivory/40 pl-3 pr-2 text-sm text-stone transition-all hover:border-brass/40 hover:bg-ivory-warm/60 hover:text-charcoal hover:shadow-premium-sm"
                  aria-label="Open site search (Cmd+K)"
                  aria-keyshortcuts="Meta+K Control+K"
                >
                  <Search className="h-4 w-4" strokeWidth={1.75} />
                  <span
                    className="hidden xl:inline"
                    style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
                  >
                    Search
                  </span>
                  <kbd
                    className="inline-flex h-6 items-center gap-0.5 rounded-full border border-border bg-ivory-warm/80 px-1.5 text-[10px] font-medium tabular-nums text-stone/80"
                    style={{ fontFamily: "var(--font-plex-mono), monospace" }}
                  >
                    <span className="text-[10px]">⌘</span>K
                  </kbd>
                </button>
                <CtaButton
                  href="/contact"
                  size={scrolled ? "sm" : "sm"}
                  className="hidden sm:inline-flex"
                >
                  Book a Consultation
                </CtaButton>
                <button
                  onClick={() => setMobileOpen(true)}
                  className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-charcoal hover:bg-ivory-warm transition-colors"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>

          {/* Mega menu — Practice Areas */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 top-full hidden lg:block"
                onMouseEnter={openMega}
                onMouseLeave={closeMega}
              >
                {/* Invisible bridge to prevent flicker */}
                <div className="h-3" />
                <div className="mx-auto max-w-7xl px-8">
                  <div className="bg-card/95 backdrop-blur-xl border border-brass/20 rounded-2xl shadow-premium-xl overflow-hidden">
                    {/* Header strip */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-border/60 bg-gradient-to-r from-forest/[0.04] to-transparent">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-1 rounded-full bg-gradient-to-b from-brass to-brass-deep" />
                        <div>
                          <h3
                            className="text-sm font-semibold text-charcoal"
                            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                          >
                            Practice Areas
                          </h3>
                          <p
                            className="text-[11px] text-stone"
                            style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
                          >
                            Five integrated disciplines · One coordinated team
                          </p>
                        </div>
                      </div>
                      <Link
                        href="/practice-areas"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:text-forest-light transition-colors"
                        style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
                      >
                        View all
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </Link>
                    </div>
                    {/* Practice area cards */}
                    <div className="grid grid-cols-5 gap-1 p-3">
                      {practiceAreas.map((area, i) => {
                        const Icon = PRACTICE_ICONS[area.icon] || Scale;
                        return (
                          <motion.div
                            key={area.slug}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : i * 0.05 }}
                          >
                            <Link
                              href={`/practice-areas/${area.slug}`}
                              className="group block p-4 rounded-xl hover:bg-ivory-warm/60 transition-all duration-300"
                            >
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest/8 text-forest mb-3 transition-all duration-300 group-hover:bg-forest group-hover:text-ivory group-hover:scale-110 group-hover:shadow-forest">
                                <Icon className="h-5 w-5" strokeWidth={1.5} />
                              </div>
                              <h4
                                className="text-sm font-semibold text-charcoal mb-1 transition-colors group-hover:text-forest"
                                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                              >
                                {area.shortTitle}
                              </h4>
                              <p
                                className="text-[11px] text-stone leading-snug line-clamp-2"
                                style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
                              >
                                {area.tagline}
                              </p>
                              {/* Brass underline on hover */}
                              <span className="mt-2 block h-px w-0 bg-gradient-to-r from-brass to-transparent transition-all duration-400 group-hover:w-full" />
                            </Link>
                          </motion.div>
                        );
                      })}
                    </div>
                    {/* Footer strip — CTA */}
                    <div className="px-6 py-3 border-t border-border/60 bg-ivory-warm/40 flex items-center justify-between">
                      <p
                        className="text-[11px] text-stone"
                        style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
                      >
                        Not sure which area fits?{" "}
                        <span className="text-forest font-medium">We can help you clarify.</span>
                      </p>
                      <Link
                        href="/practice-triage"
                        className="text-[11px] font-medium text-brass hover:text-brass-deep transition-colors inline-flex items-center gap-1"
                        style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
                      >
                        Practice triage wizard
                        <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[70] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
          >
            <div
              className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 h-full w-full max-w-sm bg-gradient-to-b from-ivory to-ivory-warm shadow-2xl flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Mobile header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-md bg-gradient-forest text-ivory flex items-center justify-center text-sm font-semibold shadow-forest" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
                    M
                  </div>
                  <span className="font-serif text-lg font-semibold text-charcoal" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
                    Menu
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-charcoal hover:bg-ivory-warm transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 py-8">
                <div className="flex flex-col gap-1">
                  {siteConfig.nav.map((item, i) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduce ? 0 : 0.08 + i * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center justify-between py-4 text-2xl font-medium border-b border-border/50 transition-colors",
                          isActive(item.href) ? "text-forest" : "text-charcoal hover:text-forest"
                        )}
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      >
                        {item.label}
                        <ArrowUpRight className="h-5 w-5 text-stone" strokeWidth={1.75} />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Mobile: quick practice area list */}
                <div className="mt-8 pt-6 border-t border-forest/10">
                  <p
                    className="text-[10px] uppercase tracking-luxury text-stone mb-4 font-semibold"
                    style={{ fontFamily: "var(--font-plex-mono), monospace" }}
                  >
                    Practice Areas
                  </p>
                  <div className="flex flex-col gap-2">
                    {practiceAreas.map((area) => (
                      <Link
                        key={area.slug}
                        href={`/practice-areas/${area.slug}`}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-ivory-warm/60 transition-colors group"
                      >
                        <div className="h-8 w-8 rounded-md bg-forest/8 text-forest flex items-center justify-center group-hover:bg-forest group-hover:text-ivory transition-colors">
                          {(() => {
                            const Icon = PRACTICE_ICONS[area.icon] || Scale;
                            return <Icon className="h-4 w-4" strokeWidth={1.5} />;
                          })()}
                        </div>
                        <span
                          className="text-sm font-medium text-charcoal group-hover:text-forest transition-colors"
                          style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
                        >
                          {area.shortTitle}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>

              <div className="p-6 border-t border-border space-y-4 bg-gradient-to-br from-ivory-warm/60 to-ivory-warm/30">
                <CtaButton href="/contact" className="w-full" size="lg">
                  Book a Consultation
                </CtaButton>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setTimeout(() => useCallBack.getState().setOpen(true), 250);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border border-forest/30 text-forest text-sm font-medium hover:bg-forest hover:text-ivory hover:border-forest transition-colors"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.75} />
                  Request a Call Back
                </button>
                <div className="grid grid-cols-1 gap-2 pt-2">
                  <a
                    href={`tel:${siteConfig.phone.primary}`}
                    className="flex items-center gap-3 text-sm text-charcoal hover:text-forest transition-colors"
                  >
                    <Phone className="h-4 w-4 text-brass" strokeWidth={1.75} />
                    {siteConfig.phone.primaryDisplay}
                  </a>
                  <a
                    href={`mailto:${siteConfig.email.general}`}
                    className="flex items-center gap-3 text-sm text-charcoal hover:text-forest transition-colors"
                  >
                    <Mail className="h-4 w-4 text-brass" strokeWidth={1.75} />
                    {siteConfig.email.general}
                  </a>
                  <div className="flex items-center gap-3 text-sm text-stone">
                    <MapPin className="h-4 w-4 text-brass" strokeWidth={1.75} />
                    Menlyn Maine, Pretoria
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
