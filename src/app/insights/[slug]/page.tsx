import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, Calendar, ChevronRight, Home, Info, ArrowUpRight, Type } from "lucide-react";
import { CTASection } from "@/components/site/cta-section";
import { InsightCard } from "@/components/site/insight-card";
import { CtaButton } from "@/components/site/cta-button";
import { BookmarkButton } from "@/components/site/bookmark-button";
import { SubtleReveal } from "@/components/site/reveal";
import { BreadcrumbJsonLd } from "@/components/site/json-ld";
import { ReadingProgress } from "@/components/site/reading-progress";
import { ShareButtons } from "@/components/site/share-buttons";
import { ArticleToc } from "@/components/site/article-toc";
import { AuthorCard } from "@/components/site/author-card";
import { GlossaryText } from "@/components/site/glossary-text";
import { ArticlePullquote } from "@/components/site/article-pullquote";
import { ArticleKeyTakeaways } from "@/components/site/article-key-takeaways";
import { ArticleFeedback } from "@/components/site/article-feedback";
import { insights, getInsight } from "@/data/insights";
import { estimateReadingTime } from "@/lib/reading-time";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return insights
    .filter((i) => i.published)
    .map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);

  if (!insight) {
    return {
      title: "Insight Not Found",
      description: "The requested insight article could not be found.",
    };
  }

  const description = insight.excerpt.slice(0, 155);

  return {
    title: insight.title,
    description,
    alternates: { canonical: `/insights/${insight.slug}` },
    openGraph: {
      title: `${insight.title} | Manala & Co Incorporated`,
      description,
      url: `/insights/${insight.slug}`,
      type: "article",
      publishedTime: insight.date,
      authors: [insight.author],
    },
    twitter: {
      card: "summary_large_image",
      title: insight.title,
      description,
    },
  };
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const insight = getInsight(slug);

  if (!insight || !insight.published) {
    notFound();
  }

  const related = insights
    .filter((i) => i.published && i.slug !== insight.slug)
    .slice(0, 3);

  const formattedDate = new Date(insight.date).toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Compute reading time dynamically so the article meta stays in sync with
  // the InsightCard (which also uses the computed value). The hardcoded
  // `insight.readingTime` field remains on the type for backward compat.
  // We use the plural-aware form ("1 min read" / "5 mins read") for
  // grammatical correctness.
  const readingEstimate = estimateReadingTime(insight.content);
  const readingTimeLabel = readingEstimate.displayStringPlural;
  const wordCountLabel = `${readingEstimate.words} ${readingEstimate.words === 1 ? "word" : "words"}`;

  return (
    <>
      <ReadingProgress containerSelector="article" />
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: insight.title, href: `/insights/${insight.slug}` },
        ]}
      />

      {/* Article hero */}
      <section className="article-hero-grain relative overflow-hidden bg-ivory pt-32 pb-16 md:pt-40 md:pb-20 grain-overlay">
        <div className="absolute inset-0 bg-radial-spotlight pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.04] blur-3xl bg-forest pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.05] blur-3xl bg-brass pointer-events-none" />

        <div className="relative mx-auto max-w-3xl px-6 lg:px-8">
          {/* Breadcrumbs */}
          <SubtleReveal className="mb-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-stone">
                <li>
                  <Link
                    href="/"
                    aria-label="Home"
                    className="group hover:text-forest transition-colors inline-flex items-center gap-1.5"
                  >
                    <Home className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
                    <span className="sr-only">Home</span>
                  </Link>
                </li>
                <li
                  className="flex items-center gap-2"
                  aria-hidden="true"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-brass/60" />
                </li>
                <li>
                  <Link
                    href="/insights"
                    className="group relative hover:text-forest transition-colors"
                  >
                    Insights
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-300 group-hover:w-full"
                    />
                  </Link>
                </li>
                <li
                  className="flex items-center gap-2"
                  aria-hidden="true"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-brass/60" />
                </li>
                <li aria-current="page">
                  <span className="inline-flex items-center gap-1.5 text-charcoal/70 line-clamp-1">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-brass/70"
                    />
                    {insight.title}
                  </span>
                </li>
              </ol>
            </nav>
          </SubtleReveal>

          {/* Category + reading-time eyebrow */}
          <SubtleReveal delay={0.06}>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/insights"
                className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-forest/8 text-forest border border-forest/15 hover:bg-forest hover:text-ivory hover:border-forest transition-all"
              >
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-brass transition-colors group-hover:bg-ivory"
                />
                {insight.category}
              </Link>
              {/* Inline eyebrow metadata — gives the hero a richer
                  "magazine cover" feel before the H1 lands. */}
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-luxury text-stone/70">
                <span className="h-px w-6 bg-brass/40" aria-hidden="true" />
                Insight · {readingEstimate.words} words
              </span>
            </div>
          </SubtleReveal>

          {/* Title */}
          <SubtleReveal delay={0.12}>
            <h1 className="mt-6 font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-charcoal text-balance">
              {insight.title}
            </h1>
          </SubtleReveal>

          {/* Brass hairline separator below the H1 — editorial
              typography pause before the excerpt lands. */}
          <SubtleReveal delay={0.15}>
            <div
              aria-hidden="true"
              className="mt-6 flex items-center gap-3"
            >
              <span className="h-px w-12 bg-brass" />
              <span className="h-1.5 w-1.5 rounded-full bg-brass/70" />
              <span className="h-px w-6 bg-brass/30" />
            </div>
          </SubtleReveal>

          {/* Excerpt */}
          <SubtleReveal delay={0.18}>
            <p className="mt-6 text-base md:text-lg text-stone leading-relaxed text-pretty">
              {insight.excerpt}
            </p>
          </SubtleReveal>

          {/* Meta */}
          <SubtleReveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-stone border-t border-border pt-6">
              <span className="font-medium text-charcoal">{insight.author}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-brass" />
                {formattedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brass" />
                {readingTimeLabel}
              </span>
              <span
                className="inline-flex items-center gap-1.5"
                aria-label={`Word count: ${readingEstimate.words}`}
              >
                <Type className="h-3.5 w-3.5 text-brass" />
                {wordCountLabel}
              </span>
            </div>
          </SubtleReveal>

          {/* Author byline card */}
          <SubtleReveal delay={0.3}>
            <div className="mt-8">
              <AuthorCard
                author={insight.author}
                moreFromCount={Math.max(
                  0,
                  insights.filter(
                    (i) => i.author === insight.author && i.slug !== insight.slug && i.published
                  ).length
                )}
              />
            </div>
          </SubtleReveal>
        </div>
      </section>

      {/* Article body */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            <article className="lg:col-span-8 article-body">
              {/* Visual lead-in */}
              <SubtleReveal>
                <figure className="relative aspect-[16/7] overflow-hidden rounded-2xl bg-gradient-to-br from-forest via-forest-light to-charcoal mb-12">
                  {/* Editorial pattern overlay — adds depth without literal imagery */}
                  <svg
                    className="absolute inset-0 w-full h-full opacity-20"
                    viewBox="0 0 800 350"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 280 Q200 180 400 220 T800 150"
                      stroke="#A88A57"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    <path
                      d="M0 320 Q220 220 440 260 T800 200"
                      stroke="#A88A57"
                      strokeWidth="0.6"
                      fill="none"
                    />
                    <path
                      d="M0 240 Q180 140 380 180 T800 110"
                      stroke="#F6F2EA"
                      strokeWidth="0.4"
                      fill="none"
                      opacity="0.5"
                    />
                    {[...Array(9)].map((_, i) => (
                      <line
                        key={i}
                        x1={i * 100}
                        y1="0"
                        x2={i * 100}
                        y2="350"
                        stroke="#F6F2EA"
                        strokeWidth="0.5"
                        opacity="0.25"
                      />
                    ))}
                  </svg>
                  {/* Vignette + brass corner accents */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-charcoal/10 to-transparent" />
                  <div
                    aria-hidden="true"
                    className="absolute top-5 left-5 h-1 w-12 brass-line"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-5 right-5 h-12 w-1 bg-gradient-to-b from-brass via-brass/70 to-transparent"
                  />
                  {/* Bottom caption bar — adds editorial context */}
                  <figcaption className="absolute bottom-0 left-0 right-0 flex flex-wrap items-center justify-between gap-3 p-5 md:p-6 bg-gradient-to-t from-charcoal/70 to-transparent">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center px-3 py-1.5 rounded-full text-[11px] font-medium bg-ivory/95 text-forest backdrop-blur-sm">
                        {insight.category}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-luxury text-ivory/80">
                        <span className="h-1 w-1 rounded-full bg-brass" aria-hidden="true" />
                        {readingEstimate.words} words · {readingTimeLabel}
                      </span>
                    </div>
                    <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-luxury text-ivory/60">
                      <span className="h-px w-6 bg-brass/40" aria-hidden="true" />
                      Editorial · {insight.category}
                    </span>
                  </figcaption>
                </figure>
              </SubtleReveal>

              {/* Key Takeaways — styled callout for scanners */}
              {insight.keyTakeaways && insight.keyTakeaways.length > 0 && (
                <ArticleKeyTakeaways takeaways={insight.keyTakeaways} />
              )}

              {/* Paragraphs (with optional inline editorial pull-quotes) */}
              <div className="space-y-6">
                {insight.content.map((paragraph, i) => {
                  const isDisclaimer = paragraph
                    .toLowerCase()
                    .includes("does not constitute legal advice");

                  if (isDisclaimer) {
                    return null; // we render a styled disclaimer box below
                  }

                  // Pull-quote(s) configured to appear after this paragraph.
                  const quotesAfter =
                    insight.pullQuotes?.filter(
                      (q) => q.afterParagraph === i,
                    ) ?? [];

                  // First paragraph as lead — gets the editorial drop-cap
                  // via the `.article-lead` class (defined in globals.css).
                  const ParagraphComponent = (
                    <SubtleReveal key={i} delay={i * 0.04}>
                      <p
                        id={`paragraph-${i}`}
                        className={
                          i === 0
                            ? "article-lead text-lg md:text-xl text-charcoal leading-relaxed font-medium text-pretty scroll-mt-28"
                            : "text-base md:text-lg text-stone leading-relaxed text-pretty scroll-mt-28"
                        }
                      >
                        <GlossaryText text={paragraph} />
                      </p>
                    </SubtleReveal>
                  );

                  if (quotesAfter.length === 0) {
                    return ParagraphComponent;
                  }

                  // Render the paragraph, then any pull-quotes configured
                  // to appear after it.
                  return (
                    <div key={i} className="space-y-6">
                      {ParagraphComponent}
                      {quotesAfter.map((q, qi) => (
                        <ArticlePullquote
                          key={`${i}-${qi}`}
                          quote={q.quote}
                          attribution={q.attribution}
                        />
                      ))}
                    </div>
                  );
                })}
              </div>

              {/* Disclaimer */}
              <SubtleReveal delay={0.1} className="mt-12">
                <div className="flex items-start gap-4 p-6 md:p-7 rounded-xl border border-brass/30 bg-brass/[0.04]">
                  <Info className="h-5 w-5 text-brass flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-charcoal mb-2">
                      Important disclaimer
                    </p>
                    <p className="text-sm text-stone leading-relaxed">
                      This article is general information only and does not
                      constitute legal advice. It does not create an
                      attorney-client relationship, and it should not be relied
                      upon as a substitute for professional advice on a specific
                      matter. Specific situations should be discussed with a
                      legal professional following a conflict check and formal
                      mandate.
                    </p>
                  </div>
                </div>
              </SubtleReveal>

              {/* Author / share row — the share/bookmark/CTA buttons are
                  hidden on print via the [data-article-share] selector in
                  globals.css; the byline ("Written by") is kept on print
                  as attribution. */}
              <SubtleReveal delay={0.16} className="mt-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-border">
                  <div>
                    <p className="text-xs uppercase tracking-luxury text-stone mb-1">
                      Written by
                    </p>
                    <p className="font-serif text-base font-semibold text-charcoal">
                      {insight.author}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6" data-article-share>
                    <ShareButtons title={insight.title} slug={insight.slug} />
                    <div className="flex flex-wrap gap-3">
                      <BookmarkButton
                        slug={insight.slug}
                        title={insight.title}
                        variant="outline"
                        size="sm"
                      />
                      <CtaButton href="/contact" variant="outline" size="sm">
                        Discuss This Matter
                      </CtaButton>
                      <CtaButton
                        href="/insights"
                        variant="ghost"
                        size="sm"
                        withArrow
                      >
                        More Insights
                      </CtaButton>
                    </div>
                  </div>
                </div>
              </SubtleReveal>

              {/* Reader feedback widget */}
              <ArticleFeedback slug={insight.slug} />
            </article>

            {/* TOC sidebar — hidden below lg breakpoint.
                Mobile users get the reading-progress bar + natural scrolling. */}
            <aside
              className="hidden lg:block lg:col-span-4"
              aria-label="Article table of contents"
            >
              <div className="sticky top-24">
                <ArticleToc
                  paragraphs={insight.content}
                  readingTime={readingTimeLabel}
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related insights */}
      {related.length > 0 && (
        <section data-article-related className="py-20 md:py-28 bg-ivory-warm/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
              <div>
                <SubtleReveal>
                  <span className="text-xs font-medium uppercase tracking-luxury text-brass mb-4 block">
                    Continue Reading
                  </span>
                </SubtleReveal>
                <SubtleReveal delay={0.08}>
                  <h2 className="font-serif text-3xl md:text-4xl font-semibold leading-[1.1] text-charcoal text-balance">
                    Related perspectives.
                  </h2>
                </SubtleReveal>
              </div>
              <SubtleReveal delay={0.16}>
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-light transition-colors"
                >
                  View All Insights
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </SubtleReveal>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {related.map((item, i) => (
                <InsightCard
                  key={item.slug}
                  insight={item}
                  index={i}
                  compact
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
