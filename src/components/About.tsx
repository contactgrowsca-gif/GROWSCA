import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Cpu, Palette, TrendingUp } from 'lucide-react';

export const About: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const pillars = [
    {
      icon: Compass,
      title: 'Strategy First',
      detail: 'Clear market positioning before spending a rupee on channels.',
    },
    {
      icon: Palette,
      title: 'Distinctive Branding',
      detail: 'Credible, memorable visual identities built for real-world trust.',
    },
    {
      icon: TrendingUp,
      title: 'Targeted Marketing',
      detail: 'Focused digital outreach built to attract relevant local and category enquiries.',
    },
    {
      icon: Cpu,
      title: 'Modern Technology',
      detail: 'Fast, responsive websites and WhatsApp conversion systems that work around the clock.',
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-700">
              About Growsca
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 leading-tight">
              We Help Businesses See <span className="text-gradient">What&apos;s Possible.</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-slate-600">
              <p>
                Growsca was built around a simple belief: Every business has the potential to grow
                with the right strategy and execution.
              </p>
              <p>
                Whether you are building your public identity, growing a healthcare practice,
                managing a PG, marketing real estate projects or running a local retail business, we bring together strategy,
                marketing, branding and technology to help you move forward.
              </p>
              <p className="text-slate-900 font-semibold">
                We don&apos;t believe in generic solutions. We believe in understanding your
                business first and creating solutions that actually make sense for your goals.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToContact}
                className="group inline-flex items-center gap-2.5 rounded-full bg-brand-gradient px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-glow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-glow"
              >
                Let&apos;s Discuss Your Business
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {pillars.map(({ icon: Icon, title, detail }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="gradient-border-card rounded-3xl p-6 space-y-3 shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient-soft border border-blue-100 text-brand-blue">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-950">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
