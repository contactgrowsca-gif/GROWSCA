import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const FinalCTA: React.FC = () => {
  const scrollToAssessment = () => {
    const el = document.getElementById('assessment');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-charcoal px-6 py-16 sm:px-14 sm:py-20 text-center shadow-card"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[36rem] rounded-full bg-brand-gradient opacity-25 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-80 rounded-full bg-brand-cyan/20 blur-[100px]"
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Your Next Stage of Growth <span className="text-gradient">Starts Here.</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Tell us about your business. Let&apos;s find the right strategy to take it forward.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello GROWSCA Team, I would like to speak with your team about growing my business.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-gradient px-8 py-4 text-sm sm:text-base font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.02]"
              >
                <MessageCircle className="h-5 w-5" />
                Talk to Our Team
              </a>
              <button
                type="button"
                onClick={scrollToAssessment}
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-8 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-brand-cyan/60 hover:bg-white/10"
              >
                Get a Growth Consultation
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
