import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Building2,
  Cpu,
  Layers,
  ShieldCheck,
  TrendingUp,
  Zap,
  Check,
  X,
} from 'lucide-react';
import { DIFFERENTIATORS, Differentiator } from '../data/siteData';

const ICON_MAP: Record<Differentiator['iconName'], React.FC<{ className?: string }>> = {
  Building2,
  Layers,
  Zap,
  BarChart3,
  Cpu,
  TrendingUp,
  ShieldCheck,
};

export const WhyGrowsca: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-7"
          >
            <div className="space-y-4">
              <span className="inline-block rounded-full border border-fuchsia-200 bg-fuchsia-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-fuchsia-700">
                Why Growsca?
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 leading-tight">
                Not Just Another Agency.{' '}
                <span className="text-gradient">Your Growth Partner.</span>
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Businesses rarely fail from a lack of effort—they stall when strategy, brand
                credibility, and execution are disconnected. Growsca unifies all three.
              </p>
            </div>

            <div className="rounded-3xl p-[1.5px] bg-gradient-to-br from-brand-cyan/45 via-brand-violet/35 to-brand-purple/45 shadow-card">
              <div className="rounded-3xl bg-white p-6 space-y-5">
                <h3 className="font-display text-xl font-bold text-slate-950 leading-snug">
                  We Don&apos;t Believe in One-Size-Fits-All Growth.
                </h3>

                <div className="space-y-3">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Generic Agency Templates
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-500">
                      {[
                        'Identical packages pushed to every industry',
                        'Random posts without a conversion system',
                        'Disconnected website, maps & ad channels',
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <X className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-blue-200 bg-brand-gradient-soft p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                      The GROWSCA Partner Model
                    </p>
                    <ul className="space-y-1.5 text-xs font-medium text-slate-800">
                      {[
                        'Industry-specific playbooks for all 4 segments',
                        'Strategy, branding, web & lead systems aligned',
                        'Direct enquiry pathways built for real growth',
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-brand-blue shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {DIFFERENTIATORS.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 space-y-3 ${
                    idx === DIFFERENTIATORS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient-soft border border-blue-100 text-brand-blue">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-950">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
