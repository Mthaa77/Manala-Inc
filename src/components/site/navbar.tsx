"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, Mail, MapPin, X, ArrowUpRight, Search } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useCallBack } from "@/lib/callback-store";
import { useCommandPalette } from "@/lib/command-palette-store";
import { cn } from "@/lib/utils";
import { CtaButton } from "./cta-button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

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

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Top bar */}
        <div
          className={cn(
            "hidden lg:block transition-all duration-500 border-b border-ivory-warm/60",
            scrolled
              ? "h-0 opacity-0 overflow-hidden"
              : "h-9 opacity-100 bg-charcoal text-ivory/80"
          )}
        >
          <div className="mx-auto max-w-7xl px-8 h-full flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-brass" />
                Menlyn Maine, Pretoria
              </span>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="inline-flex items-center gap-1.5 hover:text-brass transition-colors"
              >
                <Phone className="h-3 w-3 text-brass" />
                {siteConfig.phone.primaryDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.email.general}`}
                className="inline-flex items-center gap-1.5 hover:text-brass transition-colors"
              >
                <Mail className="h-3 w-3 text-brass" />
                {siteConfig.email.general}
              </a>
            </div>
            <button
              onClick={() => useCallBack.getState().setOpen(true)}
              className="inline-flex items-center gap-1 hover:text-brass transition-colors font-medium"
            >
              Request a Call Back
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Main nav */}
        <div
          className={cn(
            "transition-all duration-500",
            scrolled
              ? "bg-ivory/90 backdrop-blur-xl border-b border-border/60 shadow-[0_8px_30px_-12px_rgba(28,27,25,0.08)]"
              : "bg-transparent"
          )}
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <Link href="/" className="group flex items-center gap-3" aria-label="Manala & Co Incorporated home">
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-forest text-ivory font-serif text-xl font-semibold shadow-sm transition-transform duration-300 group-hover:scale-105">
                    M
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-brass" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className={cn(
                    "font-serif text-lg font-semibold tracking-tight transition-colors",
                    scrolled ? "text-charcoal" : "text-charcoal"
                  )}>
                    Manala & Co
                  </span>
                  <span className={cn(
                    "text-[10px] uppercase tracking-luxury font-medium transition-colors",
                    scrolled ? "text-stone" : "text-stone"
                  )}>
                    Incorporated
                  </span>
                </div>
              </Link>

              {/* Desktop nav */}
              <nav className="hidden lg:flex items-center gap-1">
                {siteConfig.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium transition-colors rounded-full",
                      isActive(item.href)
                        ? "text-forest"
                        : "text-charcoal/70 hover:text-forest"
                    )}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-forest/8"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                ))}
              </nav>

              {/* CTA + mobile toggle */}
              <div className="flex items-center gap-3">
                {/* Command palette trigger — desktop only (lg+) */}
                <button
                  type="button"
                  onClick={() => useCommandPalette.getState().setOpen(true)}
                  className="hidden lg:inline-flex h-10 items-center gap-2 rounded-full border border-border bg-ivory/40 pl-3 pr-2 text-sm text-stone transition-colors hover:border-forest/30 hover:bg-ivory-warm/60 hover:text-charcoal"
                  aria-label="Open site search (Cmd+K)"
                  aria-keyshortcuts="Meta+K Control+K"
                >
                  <Search className="h-4 w-4" strokeWidth={1.75} />
                  <span className="hidden xl:inline">Search</span>
                  <kbd className="inline-flex h-6 items-center gap-0.5 rounded-full border border-border bg-ivory-warm/80 px-1.5 text-[10px] font-medium tabular-nums text-stone/80">
                    <span className="text-[10px]">⌘</span>K
                  </kbd>
                </button>
                <CtaButton
                  href="/contact"
                  size="sm"
                  className="hidden sm:inline-flex"
                >
                  Book a Consultation
                </CtaButton>
                <button
                  onClick={() => setMobileOpen(true)}
                  className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-charcoal hover:bg-ivory-warm transition-colors"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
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
              className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 h-full w-full max-w-md bg-ivory shadow-2xl flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <span className="font-serif text-lg font-semibold text-charcoal">
                  Menu
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-charcoal hover:bg-ivory-warm transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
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
                          "flex items-center justify-between py-4 text-2xl font-serif font-medium border-b border-border/50 transition-colors",
                          isActive(item.href)
                            ? "text-forest"
                            : "text-charcoal hover:text-forest"
                        )}
                      >
                        {item.label}
                        <ArrowUpRight className="h-5 w-5 text-stone" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </nav>

              <div className="p-6 border-t border-border space-y-4 bg-ivory-warm/50">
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
                  <Phone className="h-4 w-4" />
                  Request a Call Back
                </button>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="flex items-center gap-3 text-sm text-charcoal hover:text-forest transition-colors"
                >
                  <Phone className="h-4 w-4 text-brass" />
                  {siteConfig.phone.primaryDisplay}
                </a>
                <a
                  href={`mailto:${siteConfig.email.general}`}
                  className="flex items-center gap-3 text-sm text-charcoal hover:text-forest transition-colors"
                >
                  <Mail className="h-4 w-4 text-brass" />
                  {siteConfig.email.general}
                </a>
                <div className="flex items-center gap-3 text-sm text-stone">
                  <MapPin className="h-4 w-4 text-brass" />
                  Menlyn Maine, Pretoria
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
