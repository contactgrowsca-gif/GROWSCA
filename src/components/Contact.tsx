import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { CONTACT_INFO, INDUSTRY_SEGMENTS } from '../data/siteData';
import { buildWhatsAppUrl, formatContactWhatsAppMessage } from '../utils/whatsapp';

interface ContactProps {
  preselectedCategory: string;
}

const CATEGORY_OPTIONS = [
  ...INDUSTRY_SEGMENTS.map((s) => s.categoryLabel),
  'Other Business',
];

export const Contact: React.FC<ContactProps> = ({ preselectedCategory }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState(preselectedCategory || CATEGORY_OPTIONS[0]);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedCategory) {
      setCategory(preselectedCategory);
    }
  }, [preselectedCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s\-()+]/g, '');

    if (!name.trim() || !businessName.trim()) {
      setError('Please enter your name and business or organization name.');
      return;
    }
    if (!/^\d{10,15}$/.test(cleanedPhone)) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    const formatted = formatContactWhatsAppMessage({
      name,
      phone,
      businessName,
      category,
      email,
      message,
    });
    const url = buildWhatsAppUrl(formatted);
    setSentUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-14"
        >
          <span className="inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-700">
            Contact Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950">
            Start a Conversation About <span className="text-gradient">Your Growth.</span>
          </h2>
          <p className="text-base text-slate-600">
            Reach out via our enquiry form, WhatsApp, phone, or email. Tell us your category and
            objectives, and we&apos;ll take it from there.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-panel rounded-3xl p-6 space-y-5">
              <h3 className="font-display text-xl font-bold text-slate-950">Direct Contact Channels</h3>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 border border-sky-200 text-sky-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Call or WhatsApp
                  </p>
                  <div className="flex flex-col gap-1 text-sm font-semibold">
                    <a
                      href={`tel:+91${CONTACT_INFO.primaryPhoneRaw}`}
                      className="text-slate-900 hover:text-brand-blue transition-colors"
                    >
                      {CONTACT_INFO.primaryPhoneDisplay}
                    </a>
                    <a
                      href={`tel:+91${CONTACT_INFO.secondaryPhoneRaw}`}
                      className="text-slate-900 hover:text-brand-blue transition-colors"
                    >
                      {CONTACT_INFO.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-blue-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-sm font-semibold text-slate-900 hover:text-brand-blue transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Bengaluru Office
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600">{CONTACT_INFO.address}</p>
                  <a
                    href={CONTACT_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-brand-violet transition-colors"
                  >
                    Get Directions on Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-emerald-700 font-semibold text-sm">
                <MessageCircle className="h-5 w-5" />
                Prefer a Quick WhatsApp Chat?
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Message our growth team directly for immediate answers on timelines, deliverables,
                and how we can support your business segment.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={buildWhatsAppUrl(
                    'Hello GROWSCA Team, I would like to discuss growth strategy for my business.',
                    CONTACT_INFO.primaryWhatsApp
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  WhatsApp {CONTACT_INFO.primaryPhoneRaw}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello GROWSCA Team, I would like to discuss growth strategy for my business.',
                    CONTACT_INFO.secondaryWhatsApp
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-emerald-200 px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100/60 transition-colors"
                >
                  WhatsApp {CONTACT_INFO.secondaryPhoneRaw}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="gradient-border-card rounded-3xl p-6 sm:p-8 space-y-5 shadow-card"
            >
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-bold text-slate-950">Send an Enquiry</h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Submits directly to our official WhatsApp consultation desk with zero waiting.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-700"
                >
                  {error}
                </div>
              )}

              {sentUrl && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm text-emerald-800">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    Enquiry prepared for WhatsApp.
                  </span>
                  <a
                    href={sentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline hover:text-emerald-950"
                  >
                    Open WhatsApp Again
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name <span className="text-brand-blue">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number <span className="text-brand-blue">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-business" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Business / Organization Name <span className="text-brand-blue">*</span>
                  </label>
                  <input
                    id="contact-business"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Your business, clinic, PG, real estate, or office"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-category" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Business Category <span className="text-brand-blue">*</span>
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-white text-slate-900">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Tell Us About Your Goals
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you want to build or improve—website, branding, local SEO, lead generation, or full growth strategy..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-gradient px-8 py-4 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.02]"
                >
                  <Send className="h-4 w-4" />
                  Send Enquiry via WhatsApp
                </button>

                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                    `Growth Enquiry — ${category}`
                  )}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  Email Instead
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
