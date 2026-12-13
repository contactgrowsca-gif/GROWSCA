import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/siteData';

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="approach" className="relative py-20 sm:py-28 overflow-hidden bg-slate-50/70 border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-16"
        >
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
            How We Work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950">
            Growth Is Not Guesswork. <span className="text-gradient">It&apos;s a Strategy.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            A structured four-phase framework that aligns every brand asset, website element, and
            marketing effort with measurable business momentum.
          </p>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[8%] right-[8%] h-[2px] bg-slate-200 overflow-hidden rounded-full"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="h-full w-full origin-left bg-brand-gradient"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onMouseEnter={() => setActiveStep(index)}
                  onClick={() => setActiveStep(index)}
                  className="relative cursor-pointer"
                >
                  <div className="mb-6 flex items-center gap-4 lg:flex-col lg:items-start">
                    <div
                      className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border font-display text-2xl font-extrabold transition-all duration-300 ${
                        isActive
                          ? 'border-transparent bg-brand-gradient text-white shadow-glow scale-105'
                          : 'border-slate-200 bg-white text-slate-800 shadow-sm hover:border-brand-blue/50'
                      }`}
                    >
                      {step.number}
                    </div>
                  </div>

                  <div
                    className={`rounded-3xl border p-6 transition-all duration-300 h-[calc(100%-6.5rem)] flex flex-col justify-between ${
                      isActive
                        ? 'border-brand-violet/40 bg-white shadow-card-hover'
                        : 'border-slate-200 bg-white/85 hover:border-slate-300 shadow-card'
                    }`}
                  >
                    <div className="space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-widest text-brand-blue">
                        STEP {step.number}
                      </p>
                      <h3 className="font-display text-xl font-bold text-slate-950">{step.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <span className="text-xs font-medium text-slate-500">
                        Focus: <strong className="text-slate-800">{step.deliverable}</strong>
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
