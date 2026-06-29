'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Scale, TrendingUp, Building2, AlertCircle, Filter } from 'lucide-react';
import { notableMatters, NotableMatter } from '@/data/notableMaters';

export function NotableMattersPageContent() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedOutcome, setSelectedOutcome] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = ['government', 'corporate', 'commercial', 'regulatory'];
  const outcomes = ['settled', 'pending', 'successful', 'appellate'];

  const filtered = notableMatters.filter((m) => {
    const categoryMatch = !selectedCategory || m.category === selectedCategory;
    const outcomeMatch = !selectedOutcome || m.outcome === selectedOutcome;
    return categoryMatch && outcomeMatch;
  });

  const categoryColors: Record<string, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
    government: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      icon: <Building2 className="w-5 h-5" />,
    },
    corporate: {
      bg: 'bg-purple-50',
      text: 'text-purple-700',
      border: 'border-purple-200',
      icon: <Scale className="w-5 h-5" />,
    },
    commercial: {
      bg: 'bg-green-50',
      text: 'text-green-700',
      border: 'border-green-200',
      icon: <TrendingUp className="w-5 h-5" />,
    },
    regulatory: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      icon: <AlertCircle className="w-5 h-5" />,
    },
  };

  const outcomeIcons: Record<string, React.ReactNode> = {
    settled: '✓ Settled',
    pending: '⏳ Pending',
    successful: '✓ Successful',
    appellate: '→ Appellate',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <main className="bg-background">
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4 md:px-8 bg-gradient-to-b from-charcoal/5 to-background border-b border-charcoal/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <Scale className="w-6 h-6 text-brass" />
              <span
                className="text-sm font-semibold text-brass tracking-widest uppercase"
                style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
              >
                Our Track Record
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-light text-charcoal"
              style={{
                fontFamily: 'var(--font-fraunces), Georgia, serif',
                fontVariationSettings: '"opsz" 144, "wght" 300',
              }}
            >
              Notable Matters
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl text-charcoal/70 max-w-3xl leading-relaxed"
              style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
            >
              Strategic counsel on South Africa's most complex and high-stakes matters. Our experience spans government procurement disputes, multi-billion rand corporate transactions, and landmark regulatory cases that have shaped industry precedent.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8"
            >
              {[
                { label: 'Total Matters', value: notableMatters.length },
                {
                  label: 'Combined Value',
                  value: `R${(notableMatters.reduce((sum, m) => sum + (m.valueAmount || 0), 0) / 1000000000).toFixed(1)}B+`,
                },
                {
                  label: 'Successful Outcomes',
                  value: notableMatters.filter((m) => m.outcome === 'successful').length,
                },
                {
                  label: 'Sectors Served',
                  value: new Set(notableMatters.map((m) => m.category)).size,
                },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="p-4 bg-white rounded-lg border border-charcoal/10"
                >
                  <p className="text-xs text-charcoal/60 uppercase tracking-wide mb-1">
                    {stat.label}
                  </p>
                  <p className="text-2xl md:text-3xl font-bold text-brass">{stat.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 px-4 md:px-8 border-b border-charcoal/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-brass" />
              <h2
                className="text-lg font-semibold text-charcoal"
                style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
              >
                Filter by Category
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  !selectedCategory
                    ? 'bg-brass text-charcoal'
                    : 'bg-charcoal/5 text-charcoal hover:bg-charcoal/10'
                }`}
              >
                All Matters
              </button>
              {categories.map((cat) => {
                const color = categoryColors[cat];
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                    className={`px-4 py-2 rounded-full font-semibold flex items-center gap-2 transition-all ${
                      selectedCategory === cat
                        ? `${color.bg} ${color.text} border ${color.border}`
                        : 'bg-charcoal/5 text-charcoal hover:bg-charcoal/10'
                    }`}
                  >
                    {color.icon}
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-charcoal/10">
              <h3
                className="text-sm font-semibold text-charcoal mb-3"
                style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}
              >
                Filter by Outcome
              </h3>
              <div className="flex flex-wrap gap-2">
                {outcomes.map((outcome) => (
                  <button
                    key={outcome}
                    onClick={() => setSelectedOutcome(selectedOutcome === outcome ? null : outcome)}
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      selectedOutcome === outcome
                        ? 'bg-brass text-charcoal'
                        : 'bg-charcoal/5 text-charcoal hover:bg-charcoal/10'
                    }`}
                  >
                    {outcomeIcons[outcome]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Matters List */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {filtered.length === 0 ? (
              <motion.div
                variants={itemVariants}
                className="text-center py-12 text-charcoal/60"
              >
                <p>No matters found matching your filters.</p>
              </motion.div>
            ) : (
              filtered.map((matter) => {
                const color = categoryColors[matter.category];
                const isExpanded = expandedId === matter.id;

                return (
                  <motion.div
                    key={matter.id}
                    id={matter.id}
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <motion.button
                      onClick={() => setExpandedId(isExpanded ? null : matter.id)}
                      className="w-full text-left bg-white border border-charcoal/10 rounded-lg p-6 hover:border-brass/30 transition-all group"
                      whileHover={{ y: -2 }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3 flex-wrap">
                            <span
                              className={`text-xs font-semibold px-3 py-1.5 rounded-full border flex items-center gap-2 ${color.bg} ${color.text} ${color.border}`}
                            >
                              {color.icon}
                              {matter.category.charAt(0).toUpperCase() + matter.category.slice(1)}
                            </span>
                            <span className="text-xs font-semibold text-brass bg-brass/10 px-3 py-1.5 rounded-full">
                              {outcomeIcons[matter.outcome]}
                            </span>
                            {matter.year && (
                              <span className="text-xs text-charcoal/60">{matter.year}</span>
                            )}
                          </div>

                          <h3 className="text-xl font-semibold text-charcoal mb-2 group-hover:text-brass transition-colors">
                            {matter.title}
                          </h3>
                          <p className="text-charcoal/70 mb-3">{matter.parties}</p>

                          <div className="flex flex-wrap items-center gap-6">
                            <div>
                              <p className="text-xs text-charcoal/60 uppercase tracking-wide mb-1">
                                Matter Value
                              </p>
                              <p className="text-2xl font-bold text-brass">{matter.value}</p>
                            </div>
                          </div>
                        </div>

                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex-shrink-0 mt-1"
                        >
                          <ChevronDown className="w-6 h-6 text-charcoal/40 group-hover:text-brass transition-colors" />
                        </motion.div>
                      </div>
                    </motion.button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="bg-charcoal/2 border border-t-0 border-charcoal/10 rounded-b-lg p-6 space-y-6">
                            <div>
                              <h4 className="font-semibold text-charcoal mb-3">Overview</h4>
                              <p className="text-charcoal/70 leading-relaxed">{matter.description}</p>
                            </div>

                            <div>
                              <h4 className="font-semibold text-charcoal mb-3">Key Highlights</h4>
                              <ul className="space-y-2">
                                {matter.highlights.map((highlight, i) => (
                                  <li key={i} className="flex items-start gap-3 text-charcoal/70">
                                    <span className="text-brass font-bold mt-0.5">→</span>
                                    <span>{highlight}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            )}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
