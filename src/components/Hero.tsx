import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Globe,
  Layers,
  Megaphone,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-grid-subtle"
    >
      {/* Ambient Floating Gradient Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-24 -left-24 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-brand-cyan/15 blur-[120px]" />
        <div className="animate-float-delayed absolute top-1/4 -right-24 h-80 w-80 sm:h-[30rem] sm:w-[30rem] rounded-full bg-brand-purple/15 blur-[130px]" />
        <div className="animate-pulse-soft absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-brand-blue/12 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs sm:text-sm font-medium text-zinc-200 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_10px_#00D4FF]" />
              Your Growth. Our Strategy.
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.55rem] font-extrabold leading-[1.08] text-white"
            >
              Your Business Has Potential.{' '}
              <span className="text-gradient">Let&apos;s Turn It Into Growth.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-zinc-300"
            >
              From building your brand to bringing in customers, Growsca helps businesses grow
              with the right strategy, powerful marketing and digital solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollToSection('assessment')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-gradient px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                Start Growing Today
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-brand-violet/60 hover:bg-white/[0.08]"
              >
                Explore Our Services
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-zinc-400"
            >
              {['Growth Strategy', 'Brand Identity', 'Web Development', 'Local Visibility'].map(
                (item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
                    {item}
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* Right Column: Abstract Business Growth Dashboard Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-brand-cyan/45 via-brand-blue/25 to-brand-purple/45 shadow-card">
              <div className="rounded-3xl bg-[#0A0C14]/95 backdrop-blur-2xl p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-cyan/70" />
                    <span className="ml-2 text-xs font-medium text-zinc-400 tracking-wide">
                      GROWSCA • Growth Architecture System
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-2.5 py-1 text-[11px] font-medium text-brand-cyan">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Strategy Active
                  </span>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-400">
                        Digital Growth Blueprint
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        Discovery &rarr; Visibility &rarr; Enquiries
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-brand-cyan font-medium">
                      <Sparkles className="h-3.5 w-3.5" />
                      Compounding Momentum
                    </div>
                  </div>

                  <div className="relative h-40 w-full">
                    <svg
                      viewBox="0 0 420 150"
                      className="h-full w-full overflow-visible"
                      role="img"
                      aria-label="Abstract upward business growth trajectory illustration"
                    >
                      <defs>
                        <linearGradient id="heroCurveGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#00D4FF" />
                          <stop offset="45%" stopColor="#3B82F6" />
                          <stop offset="75%" stopColor="#8B5CF6" />
                          <stop offset="100%" stopColor="#D946EF" />
                        </linearGradient>
                        <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
                          <stop offset="100%" stopColor="#050508" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {[30, 65, 100, 132].map((y) => (
                        <line
                          key={y}
                          x1="0"
                          y1={y}
                          x2="420"
                          y2={y}
                          stroke="rgba(255,255,255,0.06)"
                          strokeDasharray="4 4"
                        />
                      ))}

                      {[
                        { x: 34, h: 28, fill: '#00D4FF', op: 0.35 },
                        { x: 84, h: 42, fill: '#00D4FF', op: 0.45 },
                        { x: 134, h: 52, fill: '#3B82F6', op: 0.5 },
                        { x: 184, h: 66, fill: '#3B82F6', op: 0.58 },
                        { x: 234, h: 78, fill: '#8B5CF6', op: 0.65 },
                        { x: 284, h: 94, fill: '#8B5CF6', op: 0.72 },
                        { x: 334, h: 110, fill: '#D946EF', op: 0.8 },
                      ].map((bar, idx) => (
                        <motion.rect
                          key={bar.x}
                          x={bar.x}
                          y={132 - bar.h}
                          width="22"
                          rx="5"
                          fill={bar.fill}
                          fillOpacity={bar.op}
                          initial={{ height: 0, y: 132 }}
                          animate={{ height: bar.h, y: 132 - bar.h }}
                          transition={{ duration: 0.6, delay: 0.25 + idx * 0.07 }}
                        />
                      ))}

                      <path
                        d="M 16 122 C 95 118, 150 94, 215 74 C 280 54, 332 42, 396 18 L 396 132 L 16 132 Z"
                        fill="url(#heroAreaGrad)"
                      />

                      <motion.path
                        d="M 16 122 C 95 118, 150 94, 215 74 C 280 54, 332 42, 396 18"
                        fill="none"
                        stroke="url(#heroCurveGrad)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="400"
                        initial={{ strokeDashoffset: 400 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                      />

                      <motion.path
                        d="M 382 14 L 401 16 L 392 33"
                        fill="none"
                        stroke="#D946EF"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.0 }}
                      />
                    </svg>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                        <Globe className="h-4 w-4 text-brand-cyan" />
                        Web Experience
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-zinc-400">
                        Conversion Ready
                      </span>
                    </div>
                    <div className="rounded-xl border border-white/[0.06] bg-obsidian/80 p-3 space-y-2">
                      <div className="h-2 w-16 rounded-full bg-brand-gradient" />
                      <div className="h-2 w-full rounded-full bg-white/15" />
                      <div className="h-2 w-4/5 rounded-full bg-white/10" />
                      <div className="flex gap-2 pt-1">
                        <div className="h-5 w-16 rounded-md bg-brand-blue/30 border border-brand-blue/40" />
                        <div className="h-5 w-12 rounded-md bg-white/5 border border-white/10" />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                        <Layers className="h-4 w-4 text-brand-purple" />
                        Growth Stack
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-zinc-400">
                        Integrated
                      </span>
                    </div>
                    {[
                      { icon: Compass, label: 'Industry-Specific Strategy', color: 'text-brand-cyan' },
                      { icon: Search, label: 'Local SEO & Maps Visibility', color: 'text-brand-blue' },
                      { icon: Megaphone, label: 'Campaigns & WhatsApp Leads', color: 'text-brand-purple' },
                    ].map(({ icon: Icon, label, color }) => (
                      <div
                        key={label}
                        className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-xs text-zinc-200"
                      >
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${color}`} />
                        <span className="truncate">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Below-Hero Statement Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mt-16 sm:mt-20 rounded-2xl border border-white/[0.08] bg-gradient-to-r from-brand-cyan/[0.06] via-brand-blue/[0.07] to-brand-purple/[0.08] px-6 py-5 text-center backdrop-blur-md"
        >
          <p className="font-display text-sm sm:text-lg font-semibold tracking-wide text-white">
            One Growth Partner.{' '}
            <span className="text-gradient">Four Business Segments.</span> Endless Possibilities.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
