import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Compass,
  Globe,
  Megaphone,
  Search,
  Share2,
  Sparkles,
  Target,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES_LIST, ServiceItem } from '../data/siteData';

const ICON_MAP: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  Compass,
  Megaphone,
  Sparkles,
  Globe,
  Search,
  Target,
  Share2,
  Briefcase,
};

export const Services: React.FC = () => {
  const scrollToAssessment = () => {
    const el = document.getElementById('assessment');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="services" className="relative py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-16"
        >
          <span className="inline-block rounded-full border border-violet-200 bg-violet-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-violet-700">
            Our Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950">
            Everything Your Business Needs to <span className="text-gradient">Grow.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            End-to-end strategic, creative, and digital capabilities engineered to work together as
            one unified growth engine.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`gradient-border-card group relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${service.spanClass}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient-soft border border-blue-100 text-brand-blue transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <button
                      type="button"
                      onClick={scrollToAssessment}
                      aria-label={`Enquire about ${service.title}`}
                      className="rounded-full border border-slate-200 p-2 text-slate-400 transition-all duration-300 group-hover:border-brand-blue/40 group-hover:bg-blue-50 group-hover:text-brand-blue"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-slate-950 group-hover:text-gradient transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-5 mt-5 border-t border-slate-100">
                  {service.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-50 border border-slate-200 px-3 py-1 text-[11px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
