import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { practiceAreas } from "@/data/practiceAreas";
import { LegalNoticeBlock } from "./legal-notice-block";

export function Footer() {
  return (
    <footer className="mt-auto bg-charcoal text-ivory/80 grain-overlay">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Firm */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-forest text-ivory font-serif text-xl font-semibold">
                  M
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-brass" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-lg font-semibold text-ivory tracking-tight">
                  Manala & Co
                </span>
                <span className="text-[10px] uppercase tracking-luxury font-medium text-ivory/60">
                  Incorporated
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-ivory/70 max-w-sm mb-6">
              A majority black-owned multidisciplinary law firm in Menlyn Maine,
              Pretoria, providing integrated legal and financial support.
            </p>
            <div className="flex items-center gap-2 text-xs text-ivory/50">
              <ShieldCheck className="h-4 w-4 text-brass" />
              Majority Black-Owned · Multidisciplinary Practice
            </div>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-luxury font-medium text-brass mb-5">
              Practice Areas
            </h3>
            <ul className="space-y-3">
              {practiceAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="text-sm text-ivory/70 hover:text-brass transition-colors"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/practice-areas"
                  className="text-sm text-brass hover:text-brass-light transition-colors inline-flex items-center gap-1 mt-1"
                >
                  View all
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Firm links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-luxury font-medium text-brass mb-5">
              Firm
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-ivory/70 hover:text-brass transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-sm text-ivory/70 hover:text-brass transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-sm text-ivory/70 hover:text-brass transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/fees-and-process" className="text-sm text-ivory/70 hover:text-brass transition-colors">
                  Fees & Process
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-ivory/70 hover:text-brass transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-luxury font-medium text-brass mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-brass mt-0.5 flex-shrink-0" />
                <span className="text-sm text-ivory/70 leading-relaxed">
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.postalCode}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="flex items-center gap-3 text-sm text-ivory/70 hover:text-brass transition-colors"
                >
                  <Phone className="h-4 w-4 text-brass flex-shrink-0" />
                  {siteConfig.phone.primaryDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email.general}`}
                  className="flex items-center gap-3 text-sm text-ivory/70 hover:text-brass transition-colors"
                >
                  <Mail className="h-4 w-4 text-brass flex-shrink-0" />
                  {siteConfig.email.general}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-brass mt-0.5 flex-shrink-0" />
                <span className="text-sm text-ivory/70 leading-relaxed">
                  Mon–Fri 08:00–17:00
                  <br />
                  Sat by appointment
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal notice block */}
        <div className="mt-12">
          <LegalNoticeBlock />
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-ivory/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory/50 text-center md:text-left max-w-3xl">
            {siteConfig.disclaimer}
          </p>
          <div className="flex items-center gap-4 text-xs text-ivory/50">
            {siteConfig.legalLinks.map((link, i) => (
              <span key={link.href} className="flex items-center gap-4">
                {i > 0 && <span className="text-ivory/20">·</span>}
                <Link
                  href={link.href}
                  className="hover:text-brass transition-colors"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-ivory/40">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
            Attorneys operating in South Africa, subject to the Legal Practice Council.
          </p>
        </div>
      </div>
    </footer>
  );
}
