import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
} from 'lucide-react';
import { INDUSTRY_SEGMENTS, IndustrySegment } from '../data/siteData';
import { IndustryVisual } from './IndustryVisual';

interface IndustryCardsProps {
  onSelectCategory: (categoryLabel: string) => void;
}

export const IndustryCards: React.FC<IndustryCardsProps> = ({ onSelectCategory }) => {
  const [expandedCardKey, setExpandedCardKey] = useState<string | null>(null);
  const [manualPaused, setManualPaused] = useState(false);

  const handleToggle = (key: string) => {
    setExpandedCardKey((prev) => (prev === key ? null : key));
  };

  const handleCardCTA = (segment: IndustrySegment) => {
    onSelectCategory(segment.categoryLabel);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isTrackPaused = manualPaused || expandedCardKey !== null;

  const renderCardSet = (setIndex: number) => (
    <div
      key={`segment-set-${setIndex}`}
      aria-hidden={setIndex === 1}
      className="flex shrink-0 items-stretch gap-6 pr-6"
    >
      {INDUSTRY_SEGMENTS.map((segment) => {
        const cardKey = `${setIndex}-${segment.id}`;
        const isExpanded = expandedCardKey === cardKey;
        const visibleServices = isExpanded ? segment.services : segment.services.slice(0, 4);

        return (
          <article
            key={cardKey}
            className="gradient-border-card group flex w-[310px] sm:w-[370px] lg:w-[410px] shrink-0 flex-col justify-between rounded-3xl p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
          >
            <div className="space-y-5">
              <div className="h-32 sm:h-36 w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                <IndustryVisual segmentId={segment.id} />
              </div>

              <div className="space-y-2">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide border ${segment.badgeClass}`}
                >
                  {segment.shortTitle}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
                  {segment.headline}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {segment.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs leading-relaxed">
                <div>
                  <p className="font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Core Challenge
                  </p>
                  <p className="text-slate-700">{segment.challengeSummary}</p>
                </div>
                <div className="sm:border-l sm:border-slate-200 sm:pl-3">
                  <p className="font-semibold uppercase tracking-wider text-brand-blue mb-1">
                    How Growsca Solves It
                  </p>
                  <p className="text-slate-700">{segment.approachSummary}</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Dedicated Solutions ({segment.services.length})
                  </p>
                  <button
                    type="button"
                    tabIndex={setIndex === 1 ? -1 : 0}
                    onClick={() => handleToggle(cardKey)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-brand-violet transition-colors"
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

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {visibleServices.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-brand-blue" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100">
              <button
                type="button"
                tabIndex={setIndex === 1 ? -1 : 0}
                onClick={() => handleCardCTA(segment)}
                className="group/btn flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-transparent hover:bg-brand-gradient hover:shadow-glow-sm"
              >
                <span>{segment.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <section
      id="who-we-help"
      className="relative py-20 sm:py-28 bg-slate-50/70 border-y border-slate-100 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-10 sm:mb-12"
        >
          <span className="inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-700">
            Who We Help
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 leading-tight">
            Different Businesses. Different Challenges.{' '}
            <span className="text-gradient">One Growth Partner.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every business has a different growth journey. We create solutions according to your
            business needs, industry and objectives.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setManualPaused((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-brand-blue/40 hover:text-brand-blue transition-colors"
            >
              {manualPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Resume Row
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause Row
                </>
              )}
            </button>
            <span className="text-xs text-slate-500">
              Hover any card to pause and explore services
            </span>
          </div>
        </motion.div>
      </div>

      {/* Single-Row Continuous Marquee Strip */}
      <div className="industry-marquee-wrapper relative w-full overflow-hidden py-3">
        {/* Soft Left/Right Fade Overlays on larger viewports */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent"
        />

        <div className={`industry-marquee-track ${isTrackPaused ? 'is-paused' : ''}`}>
          {renderCardSet(0)}
          {renderCardSet(1)}
        </div>
      </div>
    </section>
  );
};
