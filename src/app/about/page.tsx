import type { Metadata } from "next";
import {
  ShieldCheck,
  Target,
  Scale,
  TrendingUp,
  Lock,
  Clock,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaButton } from "@/components/site/cta-button";
import { CTASection } from "@/components/site/cta-section";
import {
  AnimatedSectionHeading,
  SubtleReveal,
} from "@/components/site/reveal";
import { EditorialPullquote } from "@/components/site/editorial-pullquote";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Manala & Co Incorporated is a majority black-owned multidisciplinary law firm in Menlyn Maine, Pretoria, combining legal and financial expertise across employment, competition, litigation, public law and forensic investigations.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Manala & Co Incorporated",
    description:
      "A majority black-owned multidisciplinary law firm combining legal and financial expertise, based in Menlyn Maine, Pretoria.",
    url: "/about",
  },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We act honestly, even when no one is watching. Advice is grounded in law and fact, not in what is convenient to hear.",
  },
  {
    icon: Target,
    title: "Precision",
    description:
      "Legal work is detail work. We prepare carefully, draft precisely, and pursue matters with structured focus.",
  },
  {
    icon: Scale,
    title: "Accountability",
    description:
      "We hold ourselves to the standards we set and the undertakings we make. Communication is plain and progress is reported.",
  },
  {
    icon: TrendingUp,
    title: "Commercial Clarity",
    description:
      "Legal advice is most useful when it is commercially legible. We translate risk, exposure and remedy into decisions clients can act on.",
  },
  {
    icon: Lock,
    title: "Client Confidentiality",
    description:
      "Confidentiality is foundational. Sensitive information is handled through secure channels once a mandate is in place.",
  },
  {
    icon: Clock,
    title: "Responsive Service",
    description:
      "Matters move and clients need timely answers. We respond promptly and communicate progress as a matter of course.",
  },
];

const stats = [
  { stat: "Majority", label: "Black-Owned", sub: "Transformation-led identity" },
  { stat: "2", label: "Integrated Disciplines", sub: "Legal + financial perspective" },
  { stat: "Menlyn Maine", label: "Pretoria", sub: "Park Lane West, Waterkloof" },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      <PageHero
        eyebrow="About the Firm"
        title="A multidisciplinary law firm built for modern complexity."
        description="Manala & Co Incorporated is a majority black-owned multidisciplinary practice combining legal counsel with financial and accounting perspective, based in Menlyn Maine, Pretoria."
        breadcrumbs={[{ label: "About", href: "/about" }]}
        accent="forest"
        decorative="ring"
      >
        {/* Abstract architectural SVG visual — geometric forms, not literal */}
        <div className="relative mt-10 w-full max-w-3xl">
          <svg
            viewBox="0 0 600 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            aria-hidden="true"
          >
            {/* Background grid */}
            <g opacity="0.25">
              {[...Array(13)].map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={i * 50}
                  y1="0"
                  x2={i * 50}
                  y2="220"
                  stroke="#8C8579"
                  strokeWidth="0.4"
                />
              ))}
              {[...Array(5)].map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1="0"
                  y1={i * 50}
                  x2="600"
                  y2={i * 50}
                  stroke="#8C8579"
                  strokeWidth="0.4"
                />
              ))}
            </g>
            {/* Charcoal monolith */}
            <rect x="60" y="40" width="120" height="160" fill="#1C1B19" opacity="0.92" />
            <rect x="60" y="40" width="120" height="4" fill="#A88A57" opacity="0.85" />
            {/* Forest glass slab */}
            <rect
              x="170"
              y="80"
              width="160"
              height="120"
              fill="#2A3A2E"
              opacity="0.88"
            />
            <line
              x1="170"
              y1="80"
              x2="330"
              y2="80"
              stroke="#A88A57"
              strokeWidth="1.2"
              opacity="0.7"
            />
            {/* Ivory stone */}
            <rect
              x="320"
              y="120"
              width="100"
              height="80"
              fill="#EFE9DD"
              stroke="#DCD4C4"
              strokeWidth="1"
            />
            {/* Brass plate */}
            <rect x="420" y="60" width="80" height="140" fill="#A88A57" opacity="0.92" />
            {/* Stone sphere */}
            <circle cx="540" cy="160" r="40" fill="#8C8579" opacity="0.5" />
            <circle cx="540" cy="160" r="40" fill="none" stroke="#A88A57" strokeWidth="0.8" />
            {/* Connecting brass lines */}
            <line x1="180" y1="110" x2="320" y2="110" stroke="#A88A57" strokeWidth="0.6" opacity="0.5" />
            <line x1="330" y1="160" x2="420" y2="160" stroke="#A88A57" strokeWidth="0.6" opacity="0.5" />
            {/* Tag */}
            <text
              x="60"
              y="32"
              fontFamily="var(--font-sans)"
              fontSize="9"
              letterSpacing="0.22em"
              fill="#A88A57"
            >
              PRACTICE / DISCIPLINE / STRUCTURE
            </text>
          </svg>
        </div>
      </PageHero>

      {/* Firm Overview */}
      <section className="py-20 md:py-28 bg-gradient-ivory">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SubtleReveal>
                <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-5 block">
                  Firm Overview
                </span>
              </SubtleReveal>
              <SubtleReveal delay={0.08}>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-charcoal text-balance">
                  A firm shaped by the matters clients actually face.
                </h2>
              </SubtleReveal>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <SubtleReveal delay={0.12}>
                <p className="text-base md:text-lg text-stone leading-relaxed text-pretty">
                  Manala & Co Incorporated is a majority black-owned,
                  multidisciplinary law firm based in Menlyn Maine, Pretoria. The
                  firm was founded on the understanding that the matters
                  clients face rarely fit neatly within a single professional
                  discipline — a workplace dispute may carry accounting
                  implications, a procurement challenge may turn on financial
                  thresholds, and a forensic investigation frequently requires
                  both legal analysis and structured financial review.
                </p>
              </SubtleReveal>
              <SubtleReveal delay={0.18}>
                <p className="text-base md:text-lg text-stone leading-relaxed text-pretty">
                  We are structured to respond to that reality. By integrating
                  legal counsel with financial and accounting perspective, we
                  are able to assess a matter&rsquo;s legal merits, financial
                  dimensions and commercial implications together, rather than
                  fragmenting advice across separate professional advisers. The
                  result is more coherent strategy, more honest assessment, and
                  better-aligned execution.
                </p>
              </SubtleReveal>
              <SubtleReveal delay={0.24}>
                <p className="text-base md:text-lg text-stone leading-relaxed text-pretty">
                  We are equally deliberate about the firm&rsquo;s role in the
                  transformation of the South African legal profession. As a
                  majority black-owned practice, our positioning is not a
                  marketing convenience — it is a structural commitment to
                  building a firm in which talented black lawyers can build
                  careers of consequence, and to occupying a meaningful place
                  in the next generation of South African law firms.
                </p>
              </SubtleReveal>

              {/* Pull-quote */}
              <SubtleReveal delay={0.3}>
                <figure className="mt-10 border-l-2 border-brass pl-6 md:pl-8">
                  <blockquote className="font-serif italic text-xl md:text-2xl lg:text-3xl text-forest leading-snug text-balance">
                    &ldquo;We seek to achieve and put together talented black
                    lawyers and occupy a position in the top 10 largest law
                    firms in South Africa.&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-xs uppercase tracking-luxury text-stone">
                    From the firm&rsquo;s founding mission
                  </figcaption>
                </figure>
              </SubtleReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 bg-ivory-warm/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Mission & Vision"
            title="What we are building, and why."
            description="Two statements that anchor how the firm operates and where it intends to stand."
            align="center"
            className="mb-14 md:mb-16"
          />
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission */}
            <SubtleReveal delay={0.1}>
              <div className="h-full p-8 md:p-10 rounded-2xl bg-card border border-border">
                <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-5 block">
                  Mission
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal mb-5 leading-tight">
                  Cost-effective, integrated legal and financial counsel.
                </h3>
                <p className="text-sm md:text-base text-stone leading-relaxed mb-4">
                  To provide cost-effective, integrated legal and financial
                  services that respond to the real complexity of the matters
                  clients face — and to do so within a firm that takes
                  seriously its role in the transformation of the South African
                  legal profession.
                </p>
                <p className="text-sm md:text-base text-stone leading-relaxed">
                  That commitment shapes how we scope mandates, how we
                  structure fees, how we communicate, and how we develop the
                  people who do the work.
                </p>
              </div>
            </SubtleReveal>

            {/* Vision */}
            <SubtleReveal delay={0.18}>
              <div className="h-full p-8 md:p-10 rounded-2xl bg-card border border-border">
                <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-5 block">
                  Vision
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal mb-5 leading-tight">
                  To be counted among South Africa&rsquo;s larger law firms.
                </h3>
                <p className="text-sm md:text-base text-stone leading-relaxed mb-4">
                  Our aspiration is to grow into a firm counted among the
                  larger law firms in South Africa — measured not only by size,
                  but by the quality of the work, the depth of the team, and
                  the firm&rsquo;s contribution to a more inclusive profession.
                </p>
                <p className="text-sm md:text-base text-stone leading-relaxed">
                  The reference to a top-10 position in our founding mission is
                  a stated aspiration. It is not a claim of current standing,
                  and the firm has not yet achieved it.
                </p>
              </div>
            </SubtleReveal>
          </div>
        </div>
      </section>

      {/* Transformation-Led Positioning */}
      <section className="relative py-20 md:py-28 bg-forest text-ivory overflow-hidden grain-overlay">
        {/* Architectural lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 1200 500"
          fill="none"
          aria-hidden="true"
        >
          <line x1="150" y1="0" x2="150" y2="500" stroke="#F6F2EA" strokeWidth="1" />
          <line x1="400" y1="0" x2="400" y2="500" stroke="#F6F2EA" strokeWidth="1" />
          <line x1="650" y1="0" x2="650" y2="500" stroke="#F6F2EA" strokeWidth="1" />
          <line x1="900" y1="0" x2="900" y2="500" stroke="#F6F2EA" strokeWidth="1" />
          <line x1="1100" y1="0" x2="1100" y2="500" stroke="#F6F2EA" strokeWidth="1" />
        </svg>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-brass/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-forest-light/30 blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <SubtleReveal>
                <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-5 block">
                  Transformation-Led Positioning
                </span>
              </SubtleReveal>
              <SubtleReveal delay={0.08}>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-ivory text-balance">
                  A firm structured around inclusion, not as an add-on.
                </h2>
              </SubtleReveal>
              <SubtleReveal delay={0.16}>
                <p className="mt-6 text-base md:text-lg text-ivory/80 leading-relaxed text-pretty">
                  As a majority black-owned firm, transformation is not a
                  programme we run alongside the practice — it is the structure
                  of the practice itself. We are an equal opportunity employer,
                  and we work deliberately to build a team in which diversity,
                  inclusivity and professional excellence are mutually
                  reinforcing rather than competing commitments.
                </p>
              </SubtleReveal>
              <SubtleReveal delay={0.24}>
                <p className="mt-5 text-base md:text-lg text-ivory/80 leading-relaxed text-pretty">
                  We take seriously the responsibility that comes with that
                  positioning: to do good work, to develop talented black
                  lawyers, and to contribute to a legal profession that more
                  closely reflects the country it serves.
                </p>
              </SubtleReveal>
            </div>

            <div className="lg:col-span-5">
              <div className="space-y-4">
                {stats.map((item, i) => (
                  <SubtleReveal key={item.label} delay={0.2 + i * 0.1}>
                    <div className="flex items-baseline justify-between gap-4 p-6 rounded-2xl border border-ivory/15 bg-ivory/[0.04] backdrop-blur-sm">
                      <div>
                        <div className="font-serif text-2xl md:text-3xl font-semibold text-brass leading-tight">
                          {item.stat}
                        </div>
                        <div className="text-sm font-medium text-ivory mt-1">
                          {item.label}
                        </div>
                        <div className="text-xs text-ivory/60 mt-1">
                          {item.sub}
                        </div>
                      </div>
                      <div className="h-10 w-px bg-ivory/15" />
                    </div>
                  </SubtleReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrated Legal & Financial Service Model */}
      <section className="relative py-20 md:py-28 bg-ivory overflow-hidden">
        {/* Subtle brass gradient sweep at top */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-brass/[0.04] to-transparent pointer-events-none"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SubtleReveal>
                <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-5 block">
                  Integrated Legal &amp; Financial Service Model
                </span>
              </SubtleReveal>
              <SubtleReveal delay={0.08}>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-charcoal text-balance">
                  Two disciplines, one coordinated team.
                </h2>
              </SubtleReveal>
              <SubtleReveal delay={0.16}>
                <p className="mt-6 text-base md:text-lg text-stone leading-relaxed text-pretty">
                  Most law firms operate as law firms. Manala &amp; Co
                  Incorporated operates as a multidisciplinary practice —
                  combining legal counsel with financial and accounting
                  perspective under a single mandate.
                </p>
              </SubtleReveal>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {[
                {
                  title: "Misconduct spans both dimensions",
                  body: "Allegations of fraud, corruption, or financial misconduct rarely respect the boundary between law and accounting. They are simultaneously legal questions (liability, exposure, remedy) and financial questions (flow of funds, accounting treatment, quantification). A team that can read both is a team that can advise properly.",
                },
                {
                  title: "Commercial decisions require both lenses",
                  body: "A restructuring, a transaction, or a contested dispute is rarely a pure legal question. The legal answer and the financial answer need to be considered together, or the advice is incomplete. Integration allows that to happen inside a single team rather than across separate advisers.",
                },
                {
                  title: "Coherence reduces cost and friction",
                  body: "Where legal and financial advice are coordinated, clients avoid the duplication, delay and contradiction that arise when separate professional advisers operate in parallel. The mandate is cleaner, the communication is cleaner, and the work is more directly useful.",
                },
              ].map((item, i) => (
                <SubtleReveal key={item.title} delay={0.16 + i * 0.08}>
                  <div className="group relative overflow-hidden flex gap-5 p-6 md:p-7 rounded-2xl border border-border bg-card/80 glass-panel transition-all duration-500 hover:border-forest/30 hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.15)] hover:-translate-y-0.5">
                    {/* Brass left accent on hover */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-transparent via-brass to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest/8 border border-forest/20 transition-all duration-500 group-hover:bg-forest group-hover:border-forest group-hover:scale-110">
                        <span className="font-serif text-sm font-semibold text-forest transition-colors duration-500 group-hover:text-ivory">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif text-lg md:text-xl font-semibold text-charcoal mb-2 leading-tight group-hover:text-forest transition-colors duration-500">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-stone leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </SubtleReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial pullquote — contemplative pause between the analytical
          "integrated service model" section and the values grid. The voice
          is methodological (not promotional): law as disciplined craft. */}
      <EditorialPullquote
        quote="Law practiced well is not theatre. It is the quiet, disciplined work of framing the right question, marshalling the facts, and stating the position with clarity — and then standing behind it."
        attribution="Manala & Co Incorporated"
        location="Pretoria · South Africa"
        tagline="A multidisciplinary practice."
      />

      {/* Our Values */}
      <section className="relative py-20 md:py-28 bg-ivory-warm/50 overflow-hidden grain-overlay">
        {/* Atmospheric orbs */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-forest/[0.04] blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-brass/[0.05] blur-3xl pointer-events-none"
        />
        {/* Architectural vertical lines */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-[0.025] pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 1200 600"
          fill="none"
        >
          {[200, 450, 700, 950].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="600" stroke="#2A3A2E" strokeWidth="1" />
          ))}
        </svg>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSectionHeading
            eyebrow="Our Values"
            title="The standards that shape how we work."
            description="Six commitments that frame every mandate we accept and every matter we handle."
            align="center"
            gradient
            gradientVariant="aurora"
            className="mb-14 md:mb-16"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {values.map((value, i) => (
              <SubtleReveal key={value.title} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden p-7 md:p-8 rounded-2xl border border-border bg-card/80 glass-panel transition-all duration-500 hover:border-forest/40 hover:bg-forest/[0.03] hover:shadow-[0_20px_50px_-20px_rgba(42,58,46,0.18)] hover:-translate-y-1">
                  {/* Brass top accent — slides in on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-px brass-line opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  {/* Corner glow — appears on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-brass/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  />
                  {/* Watermark number */}
                  <span
                    aria-hidden="true"
                    className="absolute top-5 right-6 font-serif text-7xl font-bold text-forest/[0.05] select-none pointer-events-none"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-forest/8 border border-forest/15 text-forest mb-5 group-hover:bg-forest group-hover:text-ivory group-hover:scale-105 transition-all duration-500">
                    <value.icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="relative font-serif text-xl font-semibold text-charcoal mb-3 leading-tight group-hover:text-forest transition-colors duration-500">
                    {value.title}
                  </h3>
                  <p className="relative text-sm text-stone leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </SubtleReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Office / Location */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SubtleReveal>
                <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-5 block">
                  Office &amp; Location
                </span>
              </SubtleReveal>
              <SubtleReveal delay={0.08}>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-charcoal text-balance">
                  Based in Menlyn Maine, Pretoria.
                </h2>
              </SubtleReveal>
              <SubtleReveal delay={0.16}>
                <p className="mt-6 text-base md:text-lg text-stone leading-relaxed text-pretty">
                  Our office is situated in the Menlyn Maine precinct — a
                  designed urban node in Waterkloof, Pretoria, that brings
                  together corporate, professional and retail uses in a walkable
                  environment. The precinct is easily accessible from the N1
                  and the wider Pretoria road network, with on-site and
                  precinct parking for visiting clients.
                </p>
              </SubtleReveal>
              <SubtleReveal delay={0.24}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <CtaButton href="/contact" variant="outline" withArrow>
                    Get Directions
                  </CtaButton>
                  <CtaButton href="/contact" variant="ghost">
                    Book a Consultation
                  </CtaButton>
                </div>
              </SubtleReveal>
            </div>

            <div className="lg:col-span-7">
              <SubtleReveal delay={0.16}>
                <div className="rounded-2xl border border-border bg-card overflow-hidden">
                  {/* Address row */}
                  <div className="p-7 md:p-8 border-b border-border">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/8 border border-forest/15 text-forest flex-shrink-0">
                        <MapPin className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">
                          Visiting Address
                        </h3>
                        <p className="text-sm text-stone leading-relaxed">
                          {siteConfig.address.line1}
                          <br />
                          {siteConfig.address.line2}
                          <br />
                          {siteConfig.address.city}, {siteConfig.address.province},{" "}
                          {siteConfig.address.postalCode}
                          <br />
                          {siteConfig.address.country}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contact rows */}
                  <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                    <div className="p-7 md:p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/8 border border-forest/15 text-forest flex-shrink-0">
                          <Phone className="h-5 w-5" strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="font-serif text-base font-semibold text-charcoal mb-1">
                            Telephone
                          </h3>
                          <a
                            href={`tel:${siteConfig.phone.primary}`}
                            className="text-sm text-stone hover:text-forest transition-colors block"
                          >
                            {siteConfig.phone.primaryDisplay}
                          </a>
                          <a
                            href={`tel:${siteConfig.phone.secondary}`}
                            className="text-sm text-stone hover:text-forest transition-colors block mt-1"
                          >
                            {siteConfig.phone.secondaryDisplay}
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="p-7 md:p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/8 border border-forest/15 text-forest flex-shrink-0">
                          <Mail className="h-5 w-5" strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="font-serif text-base font-semibold text-charcoal mb-1">
                            Email
                          </h3>
                          <a
                            href={`mailto:${siteConfig.email.general}`}
                            className="text-sm text-stone hover:text-forest transition-colors break-all"
                          >
                            {siteConfig.email.general}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Office hours */}
                  <div className="p-7 md:p-8 border-t border-border bg-ivory-warm/40">
                    <h3 className="font-serif text-base font-semibold text-charcoal mb-4">
                      Office Hours
                    </h3>
                    <ul className="space-y-2">
                      {siteConfig.officeHours.map((entry) => (
                        <li
                          key={entry.day}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="text-stone">{entry.day}</span>
                          <span className="text-charcoal font-medium">
                            {entry.hours}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SubtleReveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        heading="Considering a matter? Start with a confidential conversation."
        description="Whether you are navigating a dispute, a regulatory question, or a complex commercial challenge, the first step is a confidential consultation following a conflict check."
      />
    </>
  );
}
