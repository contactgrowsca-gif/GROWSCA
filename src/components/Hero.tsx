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
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-white bg-grid-subtle"
    >
      {/* Subtle Ambient Light-Mode Gradient Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-24 -left-24 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-sky-200/40 blur-[110px]" />
        <div className="animate-float-delayed absolute top-1/4 -right-24 h-80 w-80 sm:h-[30rem] sm:w-[30rem] rounded-full bg-fuchsia-200/35 blur-[120px]" />
        <div className="animate-pulse-soft absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-blue-100/50 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-1.5 text-xs sm:text-sm font-medium text-slate-700 shadow-sm backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_8px_rgba(0,180,230,0.65)]" />
              Your Growth. Our Strategy.
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.55rem] font-extrabold leading-[1.08] text-slate-950"
            >
              Your Business Has Potential.{' '}
              <span className="text-gradient">Let&apos;s Turn It Into Growth.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600"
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
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-gradient px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              >
                Start Growing Today
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-sm sm:text-base font-semibold text-slate-800 shadow-sm transition-all duration-300 hover:border-brand-violet/60 hover:bg-slate-50"
              >
                Explore Our Services
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-slate-500 font-medium"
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

          {/* Right Column: Clean Light-Mode Abstract Growth Dashboard Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-brand-cyan/45 via-brand-blue/30 to-brand-purple/45 shadow-card-hover">
              <div className="rounded-3xl bg-white/95 backdrop-blur-2xl p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-cyan" />
                    <span className="ml-2 text-xs font-semibold text-slate-500 tracking-wide">
                      GROWSCA • Growth Architecture System
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Strategy Active
                  </span>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider font-medium text-slate-500">
                        Digital Growth Blueprint
                      </p>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">
                        Discovery &rarr; Visibility &rarr; Enquiries
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-brand-blue font-semibold">
                      <Sparkles className="h-3.5 w-3.5" />
                      Compounding Momentum
                    </div>
                  </div>

                  <div className="relative h-44 w-full overflow-hidden">
                    <svg
                      viewBox="0 0 420 148"
                      preserveAspectRatio="xMidYMid meet"
                      className="h-full w-full block overflow-hidden"
                      role="img"
                      aria-label="Abstract upward business growth trajectory illustration"
                    >
                      <defs>
                        <linearGradient id="heroCurveGradLight" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#00B4E6" />
                          <stop offset="45%" stopColor="#2563EB" />
                          <stop offset="75%" stopColor="#7C3AED" />
                          <stop offset="100%" stopColor="#C026D3" />
                        </linearGradient>
                        <linearGradient id="heroAreaGradLight" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.14" />
                          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {[28, 64, 100, 136].map((y) => (
                        <line
                          key={y}
                          x1="8"
                          y1={y}
                          x2="412"
                          y2={y}
                          stroke="rgba(15,23,42,0.08)"
                          strokeDasharray="4 4"
                        />
                      ))}

                      <path
                        d="M 16 110 C 95 102, 155 82, 215 64 C 275 46, 330 32, 396 16 L 396 136 L 16 136 Z"
                        fill="url(#heroAreaGradLight)"
                      />

                      {[
                        { x: 34, h: 18, fill: '#00B4E6', op: 0.45 },
                        { x: 84, h: 28, fill: '#00B4E6', op: 0.55 },
                        { x: 134, h: 38, fill: '#2563EB', op: 0.62 },
                        { x: 184, h: 52, fill: '#2563EB', op: 0.68 },
                        { x: 234, h: 66, fill: '#7C3AED', op: 0.74 },
                        { x: 284, h: 80, fill: '#7C3AED', op: 0.8 },
                        { x: 334, h: 94, fill: '#C026D3', op: 0.86 },
                      ].map((bar, idx) => (
                        <g key={bar.x} transform={`translate(${bar.x}, 136)`}>
                          <motion.rect
                            x={0}
                            y={-bar.h}
                            width="22"
                            height={bar.h}
                            rx="5"
                            fill={bar.fill}
                            fillOpacity={bar.op}
                            style={{ transformOrigin: '0px 0px' }}
                            initial={{ scaleY: 0, opacity: 0 }}
                            animate={{ scaleY: 1, opacity: 1 }}
                            transition={{ duration: 0.55, delay: 0.2 + idx * 0.07, ease: 'easeOut' }}
                          />
                        </g>
                      ))}

                      <motion.path
                        d="M 16 110 C 95 102, 155 82, 215 64 C 275 46, 330 32, 396 16"
                        fill="none"
                        stroke="url(#heroCurveGradLight)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="398"
                        initial={{ strokeDashoffset: 398 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 1.15, ease: 'easeOut' }}
                      />

                      <motion.path
                        d="M 382 12 L 400 15 L 391 31"
                        fill="none"
                        stroke="#C026D3"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.95 }}
                      />
                    </svg>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Globe className="h-4 w-4 text-brand-cyan" />
                        Web Experience
                      </span>
                      <span className="text-[10px] uppercase tracking-wider font-medium text-slate-500">
                        Conversion Ready
                      </span>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2 shadow-sm">
                      <div className="h-2 w-16 rounded-full bg-brand-gradient" />
                      <div className="h-2 w-full rounded-full bg-slate-200" />
                      <div className="h-2 w-4/5 rounded-full bg-slate-100" />
                      <div className="flex gap-2 pt-1">
                        <div className="h-5 w-16 rounded-md bg-blue-50 border border-blue-200" />
                        <div className="h-5 w-12 rounded-md bg-slate-50 border border-slate-200" />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Layers className="h-4 w-4 text-brand-purple" />
                        Growth Stack
                      </span>
                      <span className="text-[10px] uppercase tracking-wider font-medium text-slate-500">
                        Integrated
                      </span>
                    </div>
                    {[
                      { icon: Compass, label: 'Industry-Specific Strategy', color: 'text-sky-600' },
                      { icon: Search, label: 'Local SEO & Maps Visibility', color: 'text-blue-600' },
                      { icon: Megaphone, label: 'Campaigns & WhatsApp Leads', color: 'text-fuchsia-600' },
                    ].map(({ icon: Icon, label, color }) => (
                      <div
                        key={label}
                        className="flex items-center gap-2.5 rounded-lg bg-white border border-slate-200/70 px-2.5 py-1.5 text-xs font-medium text-slate-700"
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
          className="mt-16 sm:mt-20 rounded-2xl border border-slate-200 bg-gradient-to-r from-sky-50/90 via-blue-50/70 to-fuchsia-50/90 px-6 py-5 text-center shadow-sm"
        >
          <p className="font-display text-sm sm:text-lg font-bold tracking-wide text-slate-900">
            One Growth Partner.{' '}
            <span className="text-gradient">Five Business Segments.</span> Endless Possibilities.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
