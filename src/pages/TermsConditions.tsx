import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

export const TermsConditions: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Terms & Conditions — GROWSCA';
    return () => {
      document.title =
        'GROWSCA — Your Growth. Our Strategy. | Business Growth & Digital Strategy Agency';
    };
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-32 pb-24">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-brand-violet transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="glass-panel rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="space-y-3 border-b border-slate-200 pb-6">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-slate-500">Effective Date: December 14, 2026 &bull; GROWSCA</p>
        </div>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
          <h2 className="font-display text-xl font-bold text-slate-950">1. Website Usage</h2>
          <p>
            By accessing <strong className="text-slate-900">growsca.in</strong>, you agree to use this
            website solely for lawful informational and business enquiry purposes.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
          <h2 className="font-display text-xl font-bold text-slate-950">2. Scope of Services</h2>
          <p>
            Descriptions of services on this website are informational. Specific project
            deliverables, timelines, pricing, and payment terms are governed exclusively by written
            proposals or service agreements mutually approved by the client and GROWSCA.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
          <h2 className="font-display text-xl font-bold text-slate-950">3. Intellectual Property</h2>
          <p>
            The GROWSCA brand name, logo, visual design, and original website content are the
            intellectual property of GROWSCA and may not be copied or redistributed without prior
            written consent.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
          <h2 className="font-display text-xl font-bold text-slate-950">4. No Guaranteed Outcomes</h2>
          <p>
            While GROWSCA applies industry-specific strategies and best practices across branding,
            websites, SEO, and marketing, business outcomes depend on market dynamics, budgets,
            execution consistency, and external platform algorithms.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
          <h2 className="font-display text-xl font-bold text-slate-950">5. Jurisdiction &amp; Contact</h2>
          <p>
            These terms are governed by the laws of India, with jurisdiction in Bengaluru,
            Karnataka. Questions may be directed to{' '}
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-brand-blue underline">
              {CONTACT_INFO.email}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
};
