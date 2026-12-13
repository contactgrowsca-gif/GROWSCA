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
    <section id="assessment" className="relative py-20 sm:py-28 bg-slate-50/75 border-y border-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-radial-glow" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4 mb-10 sm:mb-12"
        >
          <span className="inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-700">
            Interactive Growth Assessment
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950">
            What&apos;s Holding Your <span className="text-gradient">Business Back?</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600">
            Answer 3 quick questions about your business. We&apos;ll pre-fill your tailored brief
            directly into WhatsApp so our strategy team can guide you on the right next steps.
          </p>
        </motion.div>

        <div className="rounded-3xl p-[1.5px] bg-gradient-to-br from-brand-cyan/45 via-brand-blue/30 to-brand-purple/45 shadow-card-hover">
          <div className="rounded-3xl bg-white p-6 sm:p-10">
            {!submittedUrl ? (
              <>
                <div className="mb-8 space-y-3">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-medium">
                    <span className="text-slate-600">
                      Step <strong className="text-slate-950">{step}</strong> of {totalSteps}
                    </span>
                    <span className="font-semibold text-brand-blue">
                      {Math.round(progressPercent)}% Complete
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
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
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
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
                                  ? 'border-brand-blue bg-blue-50 text-slate-950 shadow-sm'
                                  : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-brand-blue/40 hover:bg-white'
                              }`}
                            >
                              <span>{option}</span>
                              {selected && <Check className="h-4 w-4 text-brand-blue shrink-0" />}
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
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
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
                                  ? 'border-brand-violet bg-violet-50 text-slate-950 shadow-sm'
                                  : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-brand-violet/40 hover:bg-white'
                              }`}
                            >
                              <span>{option}</span>
                              {selected && <Check className="h-4 w-4 text-brand-violet shrink-0" />}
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
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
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
                                  ? 'border-brand-purple bg-fuchsia-50 text-slate-950 shadow-sm'
                                  : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-brand-purple/40 hover:bg-white'
                              }`}
                            >
                              <span>{option}</span>
                              {selected && <Check className="h-4 w-4 text-brand-purple shrink-0" />}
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
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
                          Where should our strategy team reach you?
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500">
                          Selected: <span className="font-medium text-slate-800">{businessType}</span> &bull;{' '}
                          <span className="font-medium text-slate-800">{challenge}</span> &bull;{' '}
                          <span className="font-medium text-slate-800">{goal}</span>
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="assess-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Your Name <span className="text-brand-blue">*</span>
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
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                          />
                          {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                        </div>

                        <div>
                          <label htmlFor="assess-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Phone / WhatsApp Number <span className="text-brand-blue">*</span>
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
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                          />
                          {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
                        </div>

                        <div>
                          <label htmlFor="assess-business" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Business / Organization Name <span className="text-brand-blue">*</span>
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
                            placeholder="Clinic, PG, Real Estate, Shop, or Public Office"
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                          />
                          {errors.businessName && (
                            <p className="mt-1 text-xs text-rose-600">{errors.businessName}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="assess-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Email Address <span className="text-slate-400">(Optional)</span>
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
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                          />
                          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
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

                      <p className="text-[11px] text-slate-500 text-center sm:text-right">
                        Clicking submit opens WhatsApp with your selected answers pre-filled for a
                        personal consultation with the Growsca team.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>

                {step < 4 && (
                  <div className="mt-8 flex items-center justify-between pt-5 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      disabled={step === 1}
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Previous
                    </button>

                    <button
                      type="button"
                      disabled={!canProceed}
                      onClick={() => setStep((s) => Math.min(4, s + 1))}
                      className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-gradient disabled:opacity-35 disabled:hover:bg-slate-900 disabled:cursor-not-allowed"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center space-y-6 py-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient-soft border border-blue-200 text-brand-blue">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-slate-950">
                    Your Growth Brief Is Ready on WhatsApp
                  </h3>
                  <p className="max-w-lg mx-auto text-sm text-slate-600">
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
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                  >
                    <Copy className="h-4 w-4" />
                    {copied ? 'Copied Brief' : 'Copy Summary'}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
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
