'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUp, Mail, MapPin, Phone, ShieldCheck, Zap, Sparkles, MessageCircle } from 'lucide-react';
import { useSiteContent } from '@/context/SiteContext';
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF, LOCATIONS_TEXT } from '@/lib/booking';

export default function Footer() {
  const { settings } = useSiteContent();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactEmail = settings.contactEmail || CONTACT_EMAIL;
  const phoneDisplay = settings.phone || PHONE_DISPLAY;

  return (
    <footer className="bg-bg border-t border-line pt-20 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-volt/5 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber-teal/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-line">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-2xl overflow-hidden border border-line bg-surface flex items-center justify-center shadow-neon">
                <Image
                  src="/logo.webp"
                  alt="Autoniex Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl tracking-wider text-text flex items-center gap-2">
                  AUTONIEX
                  <span className="w-2 h-2 rounded-full bg-volt" />
                </span>
                <span className="text-[10px] tracking-widest text-text-muted uppercase font-semibold">
                  AI Automation for Home Services
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-text-muted max-w-md leading-relaxed">
              We build AI receptionists, booking agents, automated follow-ups, and fast websites for home-service businesses across the USA, UK, and Canada. Fixed price, shipped in 2–4 weeks, and you own everything we build.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-line text-[11px] font-semibold text-text-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-volt" />
                <span>You Own Everything</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-line text-[11px] font-semibold text-text-muted">
                <Zap className="w-3.5 h-3.5 text-cyber-teal" />
                <span>Fixed Price · 2–4 Weeks</span>
              </div>
            </div>

            {/* Direct Contact Lines */}
            <div className="pt-2 space-y-2 text-xs text-text-muted">
              <div className="flex flex-wrap items-center gap-2">
                <Mail className="w-4 h-4 text-volt flex-shrink-0" />
                <a
                  href={`mailto:${contactEmail}`}
                  className="font-bold text-text hover:text-volt transition-colors break-all"
                >
                  {contactEmail}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 font-bold text-text hover:text-volt transition-colors"
                >
                  <Phone className="w-4 h-4 text-volt flex-shrink-0" />
                  <span>{phoneDisplay}</span>
                </a>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-cyber-teal hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyber-teal flex-shrink-0 mt-0.5" />
                <span>{LOCATIONS_TEXT}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Services (4 core) */}
          <div className="lg:col-span-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-text mb-5 flex items-center gap-2">
              <span>Services</span>
              <div className="w-6 h-0.5 bg-volt/60" />
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-text-muted font-medium">
              <li>
                <Link
                  href="/p/n8n-automation/"
                  className="hover:text-volt transition-colors flex items-center justify-between group"
                >
                  <span>Automation Systems</span>
                  <span className="text-volt opacity-0 group-hover:opacity-100 transition-opacity text-xs">
                    →
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/p/ai-agents/"
                  className="hover:text-volt transition-colors flex items-center justify-between group"
                >
                  <span>Custom AI Agents &amp; Voice</span>
                  <span className="text-volt opacity-0 group-hover:opacity-100 transition-opacity text-xs">
                    →
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/p/web-development/"
                  className="hover:text-volt transition-colors flex items-center justify-between group"
                >
                  <span>High-Performance Websites</span>
                  <span className="text-volt opacity-0 group-hover:opacity-100 transition-opacity text-xs">
                    →
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/p/growth-marketing/"
                  className="hover:text-volt transition-colors flex items-center justify-between group"
                >
                  <span>Growth &amp; Marketing Engines</span>
                  <span className="text-volt opacity-0 group-hover:opacity-100 transition-opacity text-xs">
                    →
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-text mb-5 flex items-center gap-2">
              <span>Company</span>
              <div className="w-6 h-0.5 bg-cyber-teal/60" />
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-text-muted font-medium">
              <li>
                <Link href="/p/about/" className="hover:text-volt transition-colors font-semibold text-text">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/case-studies/" className="hover:text-volt transition-colors font-semibold text-text">
                  Case Studies
                </Link>
              </li>
              <li>
                <a href="/#process" className="hover:text-volt transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/#engage" className="hover:text-volt transition-colors">
                  Pricing Models
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-volt transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <Link href="/p/privacy/" className="hover:text-volt transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: We Work With (Home Services first) */}
          <div className="lg:col-span-2">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-text mb-5 flex items-center gap-2">
              <span>We Work With</span>
              <Sparkles className="w-3.5 h-3.5 text-volt" />
            </h4>
            <ul className="space-y-2 text-xs text-text-muted font-medium">
              {[
                'Home Services',
                'HVAC',
                'Plumbing',
                'Electrical',
                'Roofing',
                'Cleaning',
                'Landscaping',
                'SaaS',
                'Real Estate',
                'E-commerce',
                'Healthcare',
              ].map((industry, idx) => (
                <li key={industry} className="flex items-center gap-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      idx % 2 === 0 ? 'bg-volt' : 'bg-cyber-teal'
                    }`}
                  />
                  <span>{industry}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-text-faint">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-center sm:text-left">
            <p>© 2026 Autoniex. All intellectual property &amp; source code reserved.</p>
            <span className="hidden sm:inline text-line">•</span>
            <Link href="/p/privacy/" className="hover:text-volt transition-colors">
              Privacy Policy
            </Link>
          </div>

          <div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-line bg-surface hover:border-volt hover:text-volt text-text font-bold transition-all shadow-sm group"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
