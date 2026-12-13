import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { INDUSTRY_SEGMENTS, IndustrySegment } from '../data/siteData';
import { IndustryVisual } from './IndustryVisual';

interface IndustryCardsProps {
  onSelectCategory: (categoryLabel: string) => void;
}

export const IndustryCards: React.FC<IndustryCardsProps> = ({ onSelectCategory }) => {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  const handleCardCTA = (segment: IndustrySegment) => {
    onSelectCategory(segment.categoryLabel);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="who-we-help" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-16"
        >
          <span className="inline-block rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-cyan">
            Who We Help
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Different Businesses. Different Challenges.{' '}
            <span className="text-gradient">One Growth Partner.</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Every business has a different growth journey. We create solutions according to your
            business needs, industry and objectives.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {INDUSTRY_SEGMENTS.map((segment, index) => {
            const isExpanded = expandedCardId === segment.id;
            const visibleServices = isExpanded ? segment.services : segment.services.slice(0, 4);

            return (
              <motion.article
                key={segment.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="gradient-border-card group flex flex-col justify-between rounded-3xl p-6 sm:p-8 shadow-card transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="space-y-6">
                  <div className="h-36 sm:h-40 w-full overflow-hidden rounded-2xl border border-white/[0.06] bg-obsidian/60">
                    <IndustryVisual segmentId={segment.id} />
                  </div>

                  <div className="space-y-2.5">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide text-white border border-white/10"
                      style={{
                        background: `linear-gradient(135deg, ${segment.accentFrom}28, ${segment.accentTo}28)`,
                      }}
                    >
                      {segment.shortTitle}
                    </span>
                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-white">
                      {segment.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {segment.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-xs leading-relaxed">
                    <div>
                      <p className="font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                        Core Challenge
                      </p>
                      <p className="text-zinc-300">{segment.challengeSummary}</p>
                    </div>
                    <div className="sm:border-l sm:border-white/[0.07] sm:pl-3">
                      <p className="font-semibold uppercase tracking-wider text-brand-cyan mb-1">
                        How Growsca Solves It
                      </p>
                      <p className="text-zinc-300">{segment.approachSummary}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Dedicated Solutions ({segment.services.length})
                      </p>
                      <button
                        type="button"
                        onClick={() => handleToggle(segment.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-cyan hover:text-white transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            Show Less <ChevronUp className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            View All Services <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {visibleServices.map((service) => (
                        <li
                          key={service}
                          className="flex items-start gap-2 text-sm text-zinc-200"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-brand-cyan" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-7 mt-7 border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => handleCardCTA(segment)}
                    className="group/btn flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-transparent hover:bg-brand-gradient hover:shadow-glow-sm"
                  >
                    <span>{segment.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
