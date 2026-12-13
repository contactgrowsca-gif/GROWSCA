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
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-14"
        >
          <span className="inline-block rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-cyan">
            Contact Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Start a Conversation About <span className="text-gradient">Your Growth.</span>
          </h2>
          <p className="text-base text-zinc-400">
            Reach out via our enquiry form, WhatsApp, phone, or email. Tell us your category and
            objectives, and we&apos;ll take it from there.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-panel rounded-3xl p-6 space-y-5">
              <h3 className="font-display text-xl font-bold text-white">Direct Contact Channels</h3>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Call or WhatsApp
                  </p>
                  <div className="flex flex-col gap-1 text-sm font-medium">
                    <a
                      href={`tel:+91${CONTACT_INFO.primaryPhoneRaw}`}
                      className="text-white hover:text-brand-cyan transition-colors"
                    >
                      {CONTACT_INFO.primaryPhoneDisplay}
                    </a>
                    <a
                      href={`tel:+91${CONTACT_INFO.secondaryPhoneRaw}`}
                      className="text-white hover:text-brand-cyan transition-colors"
                    >
                      {CONTACT_INFO.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 border border-brand-blue/30 text-brand-blue">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-sm font-medium text-white hover:text-brand-cyan transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-purple/10 border border-brand-purple/30 text-brand-purple">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Bengaluru Office
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">{CONTACT_INFO.address}</p>
                  <a
                    href={CONTACT_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan hover:text-white transition-colors"
                  >
                    Get Directions on Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-emerald-500/25 bg-emerald-500/[0.06] p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-emerald-400 font-semibold text-sm">
                <MessageCircle className="h-5 w-5" />
                Prefer a Quick WhatsApp Chat?
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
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
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30 transition-colors"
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
                  className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10 transition-colors"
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
                <h3 className="font-display text-2xl font-bold text-white">Send an Enquiry</h3>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Submits directly to our official WhatsApp consultation desk with zero waiting.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs sm:text-sm text-rose-300"
                >
                  {error}
                </div>
              )}

              {sentUrl && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm text-emerald-200">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    Enquiry prepared for WhatsApp.
                  </span>
                  <a
                    href={sentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline hover:text-white"
                  >
                    Open WhatsApp Again
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Full Name <span className="text-brand-cyan">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Phone Number <span className="text-brand-cyan">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                  />
                </div>

                <div>
                  <label htmlFor="contact-business" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Business / Organization Name <span className="text-brand-cyan">*</span>
                  </label>
                  <input
                    id="contact-business"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Your business, clinic, PG, or office"
                    className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                  />
                </div>

                <div>
                  <label htmlFor="contact-category" className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Business Category <span className="text-brand-cyan">*</span>
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3 text-sm text-white focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-obsidian text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Email Address <span className="text-zinc-500">(Optional)</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Tell Us About Your Goals
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you want to build or improve—website, branding, local SEO, lead generation, or full growth strategy..."
                  className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan resize-y"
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
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-4 text-sm font-semibold text-zinc-200 hover:bg-white/10 transition-colors"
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
