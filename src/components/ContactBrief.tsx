'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Send,
  Copy,
  Check,
  Mail,
  Sparkles,
  Phone,
  Building2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Loader2,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useSiteContent } from '@/context/SiteContext';
import { event as gaEvent } from '@/lib/gtag';
import { pixelEvent } from '@/components/MetaPixel';
import {
  CONTACT_EMAIL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
  LOCATIONS_TEXT,
} from '@/lib/booking';

const SOLUTIONS = [
  { id: 'automation', label: 'Automation Systems' },
  { id: 'agents', label: 'AI Voice & Booking Agent' },
  { id: 'websites', label: 'High-Speed Website' },
  { id: 'marketing', label: 'Follow-Up & Growth' },
  { id: 'fullsuite', label: 'Multiple Systems' },
];

const BUDGETS = [
  'Under $2,000',
  '$2k – $5k',
  '$5k – $15k',
  '$15k – $30k',
  '$30k+',
  'Monthly Retainer',
];

const ENGAGEMENT_MODELS = [
  'Not sure yet',
  'Project ($2,000 – $15,000)',
  'Retainer (From $1,500/month)',
  'Partner (Custom)',
];

export default function ContactBrief() {
  const { settings } = useSiteContent();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('AI Voice & Booking Agent');
  const [model, setModel] = useState('Not sure yet');
  const [budget, setBudget] = useState('$2k – $5k');
  const [details, setDetails] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [consent, setConsent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [isError, setIsError] = useState(false);

  const contactEmail = settings.contactEmail || CONTACT_EMAIL;
  const phoneDisplay = settings.phone || PHONE_DISPLAY;

  // Listen for plan selection event from EngageModels
  useEffect(() => {
    const handleSelectPlan = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (!detail) return;
      if (detail === 'Retainer') {
        setModel('Retainer (From $1,500/month)');
        setBudget('Monthly Retainer');
      } else if (detail === 'Project') {
        setModel('Project ($2,000 – $15,000)');
        setBudget('$2k – $5k');
      } else if (detail === 'Partner') {
        setModel('Partner (Custom)');
        setBudget('$30k+');
      }
      setIsError(false);
      setStatusMsg(`Pre-selected model: ${detail}. Please complete your project details below.`);
    };
    window.addEventListener('select-plan', handleSelectPlan);
    return () => window.removeEventListener('select-plan', handleSelectPlan);
  }, []);

  const handleCopy = () => {
    const text = `AUTONIEX ENQUIRY BRIEF
-------------------------------------
Name: ${name || 'N/A'}
Business Email: ${email || 'N/A'}
Company / Trade: ${company || 'N/A'}
Phone / WhatsApp: ${phone || 'N/A'}
Selected Service: ${service}
Engagement Model: ${model}
Budget Range: ${budget}
Project Overview: ${details || 'N/A'}
-------------------------------------`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setIsError(false);
    setStatusMsg('Brief copied to clipboard. You can also paste it into an email or WhatsApp.');
    setTimeout(() => setCopied(false), 3500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!consent) {
      setIsError(true);
      setStatusMsg('Please check the privacy consent box before sending your brief.');
      return;
    }

    setLoading(true);
    setStatusMsg('');
    setIsError(false);

    const payload = {
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || 'Not Specified',
      phone: phone.trim() || 'Not Specified',
      service,
      engagement_model: model,
      budget,
      project_details: details.trim(),
      privacy_consent: consent,
      website_url: honeypot,
      submission_time: new Date().toLocaleString(),
    };

    const markSuccess = () => {
      setSubmitted(true);
      gaEvent('generate_lead', {
        event_category: 'contact_form',
        service_selected: service,
        budget_range: budget,
      });
      pixelEvent('Lead');
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#c6f52e', '#4fe0c0', '#449100'],
      });
      setStatusMsg(
        `Thank you, ${name}! Your brief has been sent directly to ${contactEmail}. We will reply within 24 hours.`
      );
    };

    try {
      // 1) Primary: Direct Hostinger PHP endpoint -> delivers straight to info@autoniex.com
      let delivered = false;
      try {
        const phpRes = await fetch('/send-brief.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        const phpContentType = phpRes.headers.get('content-type') || '';
        if (phpRes.ok && phpContentType.includes('application/json')) {
          const phpData = await phpRes.json();
          if (phpData?.success === true || phpData?.success === 'true') {
            delivered = true;
          }
        }
      } catch {
        // Ignore and try FormSubmit fallback below
      }

      // 2) Fallback: FormSubmit AJAX endpoint (strictly verify JSON success field!)
      if (!delivered) {
        const res = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Autoniex Project Enquiry from ${name} (${company || 'Home-Service Lead'})`,
            _template: 'table',
            _captcha: 'false',
            _replyto: payload.email,
            name: payload.name,
            email: payload.email,
            company: payload.company,
            phone: payload.phone,
            service: payload.service,
            engagement_model: payload.engagement_model,
            budget: payload.budget,
            project_details: payload.project_details,
            privacy_consent: 'Agreed to be contacted about enquiry',
            submission_time: payload.submission_time,
          }),
        });

        const data = await res.json().catch(() => null);
        if (res.ok && data && (data.success === true || data.success === 'true')) {
          delivered = true;
        } else {
          throw new Error(data?.message || `Delivery failed (status ${res.status})`);
        }
      }

      if (delivered) {
        markSuccess();
      }
    } catch {
      setIsError(true);
      setStatusMsg(
        `Could not send automatically right now. Please click "Copy Brief" or email ${contactEmail} directly (or message us on WhatsApp).`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-bg-soft/90 border-t border-line relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-volt/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyber-teal/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Roadmap & Direct Contact */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 text-volt font-display font-bold text-xs uppercase tracking-widest mb-3">
                <span>06 · Start Here</span>
                <div className="w-12 h-0.5 bg-volt/50" />
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-text leading-tight mb-4">
                Let&apos;s Stop Missed Calls &amp; Manual Follow-Ups
              </h2>

              <p className="text-base text-text-muted leading-relaxed mb-8">
                Tell us where your bottleneck lies — missed calls, manual follow-ups, slow quotes, or an outdated website. We reply with a clear plan and fixed quote within 24 hours.
              </p>

              {/* 3 Step Roadmap */}
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface border border-volt/30 text-volt font-display font-bold flex items-center justify-center flex-shrink-0 shadow-sm">
                    01
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-text">Send Your Brief</h4>
                    <p className="text-xs sm:text-sm text-text-muted mt-0.5">
                      Takes 2 minutes. Share your trade, required service, and target budget.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface border border-cyber-teal/30 text-cyber-teal font-display font-bold flex items-center justify-center flex-shrink-0 shadow-sm">
                    02
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-text">24-Hour Review</h4>
                    <p className="text-xs sm:text-sm text-text-muted mt-0.5">
                      We look at your tools and send plain-English recommendations — zero pressure.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface border border-volt/30 text-volt font-display font-bold flex items-center justify-center flex-shrink-0 shadow-sm">
                    03
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-text">Fixed Price Proposal</h4>
                    <p className="text-xs sm:text-sm text-text-muted mt-0.5">
                      Exact deliverables, fixed price in writing, and a 2–4 weeks launch schedule.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Phone, WhatsApp & Email Trust Box */}
            <div className="p-6 rounded-2xl bg-surface border border-line space-y-4 shadow-card">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-volt/10 text-volt border border-volt/20 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-text-muted font-bold uppercase tracking-wider">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="font-display font-bold text-sm sm:text-base text-text hover:text-volt transition-colors break-all"
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-line/60 space-y-2.5">
                <p className="text-[11px] text-text-muted font-bold uppercase tracking-wider">
                  Call or Message on WhatsApp
                </p>
                <p className="font-display font-bold text-lg text-text">{phoneDisplay}</p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg border border-line hover:border-volt text-xs font-bold text-text hover:text-volt transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-volt" />
                    <span>Click to Call</span>
                  </a>
                  <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg border border-line hover:border-cyber-teal text-xs font-bold text-text hover:text-cyber-teal transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-cyber-teal" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-line/60 space-y-2 text-xs text-text-muted">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-cyber-teal flex-shrink-0 mt-0.5" />
                  <span>{LOCATIONS_TEXT}</span>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-volt" />
                    <span>Reply within 24h</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyber-teal" />
                    <span>NDA Available</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Project Brief Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-surface border border-line p-6 sm:p-10 shadow-2xl relative">
              <div className="mb-6 pb-4 border-b border-line">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-text flex items-center gap-2">
                  <span>Send Your Project Brief</span>
                  <Sparkles className="w-5 h-5 text-volt flex-shrink-0" />
                </h3>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                  Delivered directly to <strong className="text-text">{contactEmail}</strong> with automated receipt tracking.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 px-4 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-volt/15 border-2 border-volt text-volt mx-auto flex items-center justify-center shadow-neon">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-2xl text-text">Brief Received!</h4>
                    <p className="text-sm text-text-muted max-w-md mx-auto mt-2 leading-relaxed">
                      Thank you for sharing your project details. We will review your enquiry and reply to{' '}
                      <strong className="text-text">{email}</strong> within 24 hours.
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setConsent(false);
                        setStatusMsg('');
                      }}
                      className="px-6 py-2.5 rounded-full border border-line bg-surface-2 hover:border-volt text-xs font-bold text-text-muted hover:text-text transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Anti-spam honeypot field (hidden from real visitors) */}
                  <input
                    type="text"
                    name="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                        Your Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g. John Miller"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                        Business Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="john@yourcompany.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-volt" />
                        <span>Company / Trade</span>
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="e.g. Miller HVAC Services"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-cyber-teal" />
                        <span>Phone / WhatsApp (Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt transition-colors"
                      />
                    </div>
                  </div>

                  {/* Engagement Model Selector (pre-filled from pricing buttons) */}
                  <div>
                    <label htmlFor="contact-model" className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                      Engagement Model
                    </label>
                    <select
                      id="contact-model"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt transition-colors"
                    >
                      {ENGAGEMENT_MODELS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Solution Selector Pills */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2.5">
                      What Do You Need Help With? *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {SOLUTIONS.map((s) => {
                        const isSelected = service === s.label;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setService(s.label)}
                            className={`px-3 py-2.5 rounded-xl text-xs font-bold text-left transition-all duration-200 border ${
                              isSelected
                                ? 'bg-volt text-volt-ink border-volt shadow-neon'
                                : 'bg-bg text-text-muted hover:text-text border-line hover:border-volt/40'
                            }`}
                          >
                            {s.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Pills */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2.5">
                      Target Budget Allocation (USD / GBP) *
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGETS.map((b) => {
                        const isSelected = budget === b;
                        return (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setBudget(b)}
                            className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all duration-200 border ${
                              isSelected
                                ? 'bg-volt text-volt-ink border-volt shadow-neon'
                                : 'bg-bg text-text-muted hover:text-text border-line hover:border-volt/40'
                            }`}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label htmlFor="contact-details" className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                      Tell Us What You Want to Fix *
                    </label>
                    <textarea
                      id="contact-details"
                      required
                      rows={4}
                      placeholder="What trade are you in, which apps do you use (Jobber, Housecall Pro, HubSpot, Google Calendar, etc.), and where are you losing calls or time?"
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt transition-colors resize-none"
                    />
                  </div>

                  {/* Required Privacy Consent Checkbox */}
                  <div className="pt-1">
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        id="privacy-consent"
                        type="checkbox"
                        required
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          if (e.target.checked && isError && statusMsg.includes('privacy consent')) {
                            setIsError(false);
                            setStatusMsg('');
                          }
                        }}
                        className="mt-0.5 w-4 h-4 rounded border-line accent-volt flex-shrink-0"
                      />
                      <span className="text-xs text-text-muted leading-relaxed">
                        I agree to be contacted about my enquiry. We never sell your data.{' '}
                        <Link href="/p/privacy/" className="text-volt font-semibold underline hover:text-text">
                          Privacy Policy
                        </Link>
                      </span>
                    </label>
                  </div>

                  {/* Status Banner */}
                  {statusMsg && (
                    <div
                      role="status"
                      className={`p-3.5 rounded-xl text-xs font-bold border ${
                        isError
                          ? 'bg-cyber-orange/10 text-cyber-orange border-cyber-orange/30'
                          : 'bg-volt/10 text-volt border-volt/30'
                      }`}
                    >
                      {statusMsg}
                    </div>
                  )}

                  {/* Submit Actions */}
                  <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider shadow-neon hover:bg-volt-hover active:scale-95 transition-all disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Brief...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-bg hover:bg-surface-2 border border-line text-text text-xs font-bold font-display uppercase tracking-wider transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-volt" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copied!' : 'Copy Brief'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
