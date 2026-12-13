import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { ASSESSMENT_OPTIONS } from '../data/siteData';
import { buildWhatsAppUrl, formatAssessmentWhatsAppMessage } from '../utils/whatsapp';

interface FormErrors {
  name?: string;
  phone?: string;
  businessName?: string;
  email?: string;
}

export const GrowthAssessment: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [businessType, setBusinessType] = useState<string>('');
  const [challenge, setChallenge] = useState<string>('');
  const [goal, setGoal] = useState<string>('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const totalSteps = 4;
  const progressPercent = (step / totalSteps) * 100;

  const canProceed =
    (step === 1 && Boolean(businessType)) ||
    (step === 2 && Boolean(challenge)) ||
    (step === 3 && Boolean(goal));

  const validateContactFields = (): boolean => {
    const newErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.';
    }
    const cleanedPhone = phone.replace(/[\s\-()+]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 10 || !/^\d{10,15}$/.test(cleanedPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!businessName.trim()) {
      newErrors.businessName = 'Please enter your business, clinic, PG, or organization name.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address or leave this field blank.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContactFields()) return;

    const message = formatAssessmentWhatsAppMessage({
      businessType,
      challenge,
      goal,
      name,
      phone,
      businessName,
      email,
    });
    const url = buildWhatsAppUrl(message);
    setSubmittedText(message);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleReset = () => {
    setStep(1);
    setBusinessType('');
    setChallenge('');
    setGoal('');
    setName('');
    setPhone('');
    setBusinessName('');
    setEmail('');
    setErrors({});
    setSubmittedUrl(null);
    setSubmittedText('');
  };

  return (
    <section id="assessment" className="relative py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4 mb-10 sm:mb-12"
        >
          <span className="inline-block rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-cyan">
            Interactive Growth Assessment
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            What&apos;s Holding Your <span className="text-gradient">Business Back?</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-400">
            Answer 3 quick questions about your business. We&apos;ll pre-fill your tailored brief
            directly into WhatsApp so our strategy team can guide you on the right next steps.
          </p>
        </motion.div>

        <div className="rounded-3xl p-[1px] bg-gradient-to-br from-brand-cyan/45 via-brand-blue/30 to-brand-purple/45 shadow-card">
          <div className="rounded-3xl bg-charcoal/95 backdrop-blur-2xl p-6 sm:p-10">
            {!submittedUrl ? (
              <>
                <div className="mb-8 space-y-3">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-medium">
                    <span className="text-zinc-300">
                      Step <strong className="text-white">{step}</strong> of {totalSteps}
                    </span>
                    <span className="text-brand-cyan">{Math.round(progressPercent)}% Complete</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-brand-gradient"
                      initial={false}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        What type of business do you run?
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {ASSESSMENT_OPTIONS.businessTypes.map((option) => {
                          const selected = businessType === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => {
                                setBusinessType(option);
                                setTimeout(() => setStep(2), 180);
                              }}
                              className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm sm:text-base font-medium transition-all duration-200 ${
                                selected
                                  ? 'border-brand-cyan bg-brand-cyan/15 text-white shadow-glow-sm'
                                  : 'border-white/10 bg-white/[0.03] text-zinc-200 hover:border-white/25 hover:bg-white/[0.06]'
                              }`}
                            >
                              <span>{option}</span>
                              {selected && <Check className="h-4 w-4 text-brand-cyan shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        What is your biggest challenge?
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {ASSESSMENT_OPTIONS.challenges.map((option) => {
                          const selected = challenge === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => {
                                setChallenge(option);
                                setTimeout(() => setStep(3), 180);
                              }}
                              className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm sm:text-base font-medium transition-all duration-200 ${
                                selected
                                  ? 'border-brand-violet bg-brand-violet/15 text-white shadow-glow-sm'
                                  : 'border-white/10 bg-white/[0.03] text-zinc-200 hover:border-white/25 hover:bg-white/[0.06]'
                              }`}
                            >
                              <span>{option}</span>
                              {selected && <Check className="h-4 w-4 text-brand-cyan shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        What are you looking to achieve?
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {ASSESSMENT_OPTIONS.goals.map((option) => {
                          const selected = goal === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => {
                                setGoal(option);
                                setTimeout(() => setStep(4), 180);
                              }}
                              className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm sm:text-base font-medium transition-all duration-200 ${
                                selected
                                  ? 'border-brand-purple bg-brand-purple/15 text-white shadow-glow-sm'
                                  : 'border-white/10 bg-white/[0.03] text-zinc-200 hover:border-white/25 hover:bg-white/[0.06]'
                              }`}
                            >
                              <span>{option}</span>
                              {selected && <Check className="h-4 w-4 text-brand-cyan shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.form
                      key="step-4"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.25 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                          Where should our strategy team reach you?
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-400">
                          Selected: <span className="text-zinc-200">{businessType}</span> &bull;{' '}
                          <span className="text-zinc-200">{challenge}</span> &bull;{' '}
                          <span className="text-zinc-200">{goal}</span>
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="assess-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                            Your Name <span className="text-brand-cyan">*</span>
                          </label>
                          <input
                            id="assess-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }}
                            placeholder="Enter your full name"
                            className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                          />
                          {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                        </div>

                        <div>
                          <label htmlFor="assess-phone" className="block text-xs font-medium text-zinc-300 mb-1.5">
                            Phone / WhatsApp Number <span className="text-brand-cyan">*</span>
                          </label>
                          <input
                            id="assess-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }}
                            placeholder="+91 98765 43210"
                            className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                          />
                          {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
                        </div>

                        <div>
                          <label htmlFor="assess-business" className="block text-xs font-medium text-zinc-300 mb-1.5">
                            Business / Organization Name <span className="text-brand-cyan">*</span>
                          </label>
                          <input
                            id="assess-business"
                            type="text"
                            required
                            value={businessName}
                            onChange={(e) => {
                              setBusinessName(e.target.value);
                              setErrors((prev) => ({ ...prev, businessName: undefined }));
                            }}
                            placeholder="Clinic, PG, Shop, or Public Office name"
                            className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                          />
                          {errors.businessName && (
                            <p className="mt-1 text-xs text-rose-400">{errors.businessName}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="assess-email" className="block text-xs font-medium text-zinc-300 mb-1.5">
                            Email Address <span className="text-zinc-500">(Optional)</span>
                          </label>
                          <input
                            id="assess-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }}
                            placeholder="you@business.com"
                            className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                          />
                          {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          Back
                        </button>

                        <button
                          type="submit"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-gradient px-8 py-4 text-sm sm:text-base font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.02]"
                        >
                          <MessageCircle className="h-5 w-5" />
                          Get My Growth Strategy
                        </button>
                      </div>

                      <p className="text-[11px] text-zinc-500 text-center sm:text-right">
                        Clicking submit opens WhatsApp with your selected answers pre-filled for a
                        personal consultation with the Growsca team.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>

                {step < 4 && (
                  <div className="mt-8 flex items-center justify-between pt-5 border-t border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      disabled={step === 1}
                      className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Previous
                    </button>

                    <button
                      type="button"
                      disabled={!canProceed}
                      onClick={() => setStep((s) => Math.min(4, s + 1))}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-gradient disabled:opacity-35 disabled:hover:bg-white/10 disabled:cursor-not-allowed"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center space-y-6 py-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient-soft border border-brand-cyan/40 text-brand-cyan">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Your Growth Brief Is Ready on WhatsApp
                  </h3>
                  <p className="max-w-lg mx-auto text-sm text-zinc-300">
                    If WhatsApp did not open automatically in a new tab, use the button below to
                    send your responses directly to our team.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-glow"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open WhatsApp Enquiry
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    <Copy className="h-4 w-4" />
                    {copied ? 'Copied Brief' : 'Copy Summary'}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Start Over
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
