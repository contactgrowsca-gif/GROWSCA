import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

export const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Privacy Policy — GROWSCA';
    return () => {
      document.title =
        'GROWSCA — Your Growth. Our Strategy. | Business Growth & Digital Strategy Agency';
    };
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-32 pb-24">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-brand-cyan hover:text-white transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="glass-panel rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="space-y-3 border-b border-white/10 pb-6">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Privacy Policy
          </h1>
          <p className="text-xs text-zinc-400">Effective Date: December 14, 2026 &bull; Domain: growsca.in</p>
        </div>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-zinc-300">
          <h2 className="font-display text-xl font-bold text-white">1. Information You Provide</h2>
          <p>
            When you use the Interactive Growth Assessment or Contact form on{' '}
            <strong className="text-white">growsca.in</strong>, you voluntarily provide details such
            as your name, phone number, business or organization name, email address (optional), and
            business growth objectives.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-zinc-300">
          <h2 className="font-display text-xl font-bold text-white">2. How Submissions Work</h2>
          <p>
            This website is hosted as a static web application. Form and assessment selections are
            formatted directly in your browser to initiate a conversation via WhatsApp or email.
            GROWSCA does not sell, rent, or trade your contact details to third parties.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-zinc-300">
          <h2 className="font-display text-xl font-bold text-white">3. Purpose of Communication</h2>
          <p>
            Information shared with us via WhatsApp, phone, or email is used solely to understand
            your business requirements, prepare proposals or growth strategies, and deliver
            requested consulting, branding, marketing, or web development services.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-zinc-300">
          <h2 className="font-display text-xl font-bold text-white">4. Third-Party Platforms</h2>
          <p>
            External links—including WhatsApp and Google Maps—are governed by their respective
            privacy policies once you leave growsca.in.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-zinc-300">
          <h2 className="font-display text-xl font-bold text-white">5. Contact for Privacy Requests</h2>
          <p>
            To request updates or deletion of correspondence shared with GROWSCA, contact us at{' '}
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-brand-cyan underline">
              {CONTACT_INFO.email}
            </a>{' '}
            or call {CONTACT_INFO.primaryPhoneDisplay}.
          </p>
        </section>
      </div>
    </main>
  );
};
