'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { notableMatters } from '@/data/notableMaters';

export function NotableMatterSection() {
  const featured = notableMatters.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const cardHoverVariants = {
    rest: { y: 0, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' },
    hover: { y: -8, boxShadow: '0 20px 50px rgba(168,138,87,0.15)' },
  };

  const categoryColors: Record<string, string> = {
    government: 'bg-blue-500/10 text-blue-600 border-blue-200/50',
    corporate: 'bg-purple-500/10 text-purple-600 border-purple-200/50',
    commercial: 'bg-green-500/10 text-green-600 border-green-200/50',
    regulatory: 'bg-amber-500/10 text-amber-600 border-amber-200/50',
  };

  const outcomeColors: Record<string, string> = {
    settled: 'text-green-600',
    pending: 'text-amber-600',
    successful: 'text-green-600',
    appellate: 'text-blue-600',
  };

  const formatValue = (amount?: number) => {
    if (!amount) return 'N/A';
    if (amount >= 1000000000) {
      return `R${(amount / 1000000000).toFixed(1)}B`;
    }
    if (amount >= 1000000) {
      return `R${(amount / 1000000).toFixed(1)}M`;
    }
    return `R${amount.toLocaleString()}`;
  };

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <motion.div variants={itemVariants} className="mb-4 flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-brass" />
            <span
              className="text-sm font-semibold text-brass tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
            >
              Notable Matters
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-light text-charcoal mb-6"
            style={{
              fontFamily: 'var(--font-fraunces), Georgia, serif',
              fontVariationSettings: '"opsz" 144, "wght" 300',
            }}
          >
            Landmark Cases & Strategic Outcomes
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-charcoal/70 max-w-2xl leading-relaxed"
            style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
          >
            Our track record spans high-stakes government disputes, billion-rand corporate matters, and landmark regulatory cases across South Africa's most complex sectors.
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {featured.map((matter, index) => (
            <motion.div
              key={matter.id}
              variants={itemVariants}
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="group"
            >
              <motion.div
                variants={cardHoverVariants}
                className="bg-white rounded-xl border border-charcoal/10 p-6 h-full flex flex-col backdrop-blur-sm transition-all duration-300 hover:border-brass/30"
              >
                {/* Top Badge */}
                <div className="flex items-start justify-between mb-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${categoryColors[matter.category]}`}
                    style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
                  >
                    {matter.category.charAt(0).toUpperCase() + matter.category.slice(1)}
                  </span>
                  <span className={`text-xs font-semibold ${outcomeColors[matter.outcome]}`}>
                    {matter.outcome.toUpperCase()}
                  </span>
                </div>

                {/* Title & Parties */}
                <h3 className="text-lg font-semibold text-charcoal mb-2 line-clamp-2 group-hover:text-brass transition-colors">
                  {matter.title}
                </h3>
                <p className="text-sm text-charcoal/60 mb-4 line-clamp-1">{matter.parties}</p>

                {/* Value Highlight */}
                <div className="mb-4 p-3 bg-brass/5 rounded-lg border border-brass/20">
                  <span className="text-xs text-brass/70 uppercase tracking-wide" style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}>
                    Matter Value
                  </span>
                  <p className="text-xl font-bold text-brass">{matter.value}</p>
                </div>

                {/* Description */}
                <p className="text-sm text-charcoal/70 leading-relaxed mb-4 flex-grow">
                  {matter.description.substring(0, 150)}...
                </p>

                {/* Highlights */}
                <div className="mb-6 space-y-1">
                  {matter.highlights.slice(0, 2).map((highlight, i) => (
                    <p key={i} className="text-xs text-charcoal/60 flex items-start gap-2">
                      <span className="text-brass mt-1">•</span>
                      <span>{highlight}</span>
                    </p>
                  ))}
                </div>

                {/* Footer Link */}
                <Link
                  href={`/notable-matters#${matter.id}`}
                  className="flex items-center gap-2 text-sm font-semibold text-brass hover:gap-3 transition-all group/link"
                >
                  View Details
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/notable-matters"
            className="px-8 py-4 bg-brass text-charcoal font-semibold rounded-full hover:bg-brass-light transition-colors flex items-center gap-2 group"
          >
            View All Notable Matters
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 border border-charcoal/20 text-charcoal font-semibold rounded-full hover:border-brass hover:text-brass transition-all"
          >
            Discuss Your Matter
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
