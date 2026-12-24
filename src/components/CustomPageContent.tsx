'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  User,
  MapPin,
  ShieldCheck,
  ExternalLink,
  Phone,
} from 'lucide-react';
import { useSiteContent } from '@/context/SiteContext';
import { hasValidBookingUrl, PHONE_DISPLAY, PHONE_HREF, LOCATIONS_TEXT } from '@/lib/booking';

function renderInline(text: string): React.ReactNode {
  if (!text || typeof text !== 'string') return '';
  try {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, idx) =>
      idx % 2 === 1 ? (
        <strong key={idx} className="text-text font-semibold">
          {part}
        </strong>
      ) : (
        part
      )
    );
  } catch {
    return text;
  }
}

function renderContent(raw: string) {
  if (!raw || typeof raw !== 'string') return null;

  try {
    const lines = raw.split('\n');
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i] || '';

      if (line.startsWith('## ')) {
        elements.push(
          <h2
            key={i}
            className="font-display font-bold text-2xl sm:text-3xl text-text mt-10 mb-4 border-b border-line pb-3"
          >
            {line.slice(3)}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        elements.push(
          <h3 key={i} className="font-display font-bold text-xl text-text mt-8 mb-3">
            {line.slice(4)}
          </h3>
        );
      } else if (line.startsWith('**') && line.endsWith('**')) {
        elements.push(
          <p key={i} className="font-bold text-text text-base mt-5 mb-1">
            {line.slice(2, -2)}
          </p>
        );
      } else if (/^\*\*\d+\./.test(line)) {
        const cleaned = line.replace(/\*\*/g, '');
        elements.push(
          <p key={i} className="font-bold text-text text-base mt-6 mb-1">
            {cleaned}
          </p>
        );
      } else if (line.match(/^\d+\.\s\*\*/)) {
        const cleaned = line.replace(/\*\*(.*?)\*\*/g, '$1');
        const parts = cleaned.split(':');
        elements.push(
          <li
            key={i}
            className="text-text-muted text-sm sm:text-base leading-relaxed ml-4 list-decimal"
          >
            <span className="font-semibold text-text">
              {parts[0]?.replace(/^\d+\.\s/, '') || ''}
            </span>
            {parts.length > 1 ? ': ' + parts.slice(1).join(':') : ''}
          </li>
        );
      } else if (line.startsWith('- ')) {
        elements.push(
          <li
            key={i}
            className="text-text-muted text-sm sm:text-base leading-relaxed ml-4 list-disc"
          >
            {renderInline(line.slice(2))}
          </li>
        );
      } else if (line.trim() === '') {
        elements.push(<div key={i} className="h-2" />);
      } else {
        elements.push(
          <p key={i} className="text-text-muted text-sm sm:text-base leading-relaxed">
            {renderInline(line)}
          </p>
        );
      }
      i++;
    }
    return elements;
  } catch (e) {
    console.error('Error rendering markdown content:', e);
    return <p className="text-text-muted text-sm leading-relaxed whitespace-pre-line">{raw}</p>;
  }
}

export default function CustomPageContent({ slug }: { slug: string }) {
  const { customPages, settings } = useSiteContent();

  const page = customPages?.find((p) => p && p.slug === slug);
  const hasBooking = hasValidBookingUrl(settings.calendlyUrl);
  const phoneDisplay = settings.phone || PHONE_DISPLAY;

  if (!page) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
        <h1 className="font-display font-bold text-3xl text-text mb-4">Page Not Found</h1>
        <p className="text-text-muted mb-8 text-sm">
          The requested page <span className="font-mono text-volt">/p/{slug}</span> does not exist or has been unpublished.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase shadow-neon"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <div className="mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-text-muted hover:text-volt transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Autoniex</span>
        </Link>
      </div>

      {/* Header */}
      <div className="pb-10 border-b border-line mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-volt/10 text-volt text-[11px] font-bold uppercase tracking-wider mb-6 border border-volt/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Autoniex</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-text leading-tight mb-5">
          {page.title || 'About Autoniex'}
        </h1>
        {page.subtitle && (
          <p className="text-base sm:text-xl text-text-muted leading-relaxed font-medium">
            {page.subtitle}
          </p>
        )}
      </div>

      {/* Meet the Founders section — shown on the About page */}
      {slug === 'about' && (
        <section className="mb-12 rounded-3xl bg-surface border border-volt/35 p-6 sm:p-8 shadow-card">
          {/* <!-- TODO: Replace co-founder avatar placeholders with real photos --> */}
          <div className="mb-6 space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-volt/10 text-volt text-[10px] font-bold uppercase tracking-wider border border-volt/30">
              Meet the Founders
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-text">
              Built by Three Co-Founders
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              We build practical AI automation for home-service businesses across the USA, UK, and Canada — focused on the three things that cost trades real jobs every week: missed calls, slow appointment bookings, and forgotten follow-ups. Everything Autoniex ships is fixed-price, easy for your team to understand, and handed over in full when finished.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {[
              { name: 'Muhammad Jazib', role: 'Co-Founder & CEO' },
              { name: 'Muhammad Ijaz', role: 'Co-Founder & COO' },
              { name: 'Mudassir Ikram', role: 'Co-Founder & CFO' },
            ].map((founder) => (
              <div
                key={founder.name}
                className="rounded-2xl bg-bg border border-line hover:border-volt/40 p-5 flex flex-col items-center text-center transition-colors"
              >
                <div className="w-20 h-20 rounded-2xl bg-surface-2 border-2 border-dashed border-volt/40 flex flex-col items-center justify-center text-text-faint mb-4">
                  <User className="w-7 h-7 text-volt mb-1" />
                  <span className="text-[9px] font-bold uppercase tracking-wider">
                    Photo Here
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-text">
                  {founder.name}
                </h3>
                <p className="text-xs font-semibold text-text-muted mt-1">
                  {founder.role}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-line/60 flex flex-wrap items-center gap-3 text-xs font-semibold text-text">
            <span className="inline-flex items-center gap-1.5 text-volt">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>Trusted by home-service businesses across the USA, UK &amp; Canada</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-text-muted">
              <MapPin className="w-3.5 h-3.5 text-cyber-teal flex-shrink-0" />
              <span>{LOCATIONS_TEXT}</span>
            </span>
          </div>
        </section>
      )}

      {/* Content Body */}
      <div className="space-y-2">{page.content ? renderContent(page.content) : null}</div>

      {/* CTA at bottom */}
      <div className="mt-16 pt-10 border-t border-line">
        <div className="bg-surface rounded-2xl border border-line p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-lg text-text mb-1">Ready to talk?</p>
            <p className="text-sm text-text-muted mb-2">
              Tell us what you need. Fixed price, ships in 2–4 weeks, and you own everything.
            </p>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-volt hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{phoneDisplay}</span>
            </a>
          </div>
          {hasBooking ? (
            <a
              href={settings.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full shadow-neon hover:scale-105 transition-all whitespace-nowrap"
            >
              <span>Schedule Scoping Call</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full shadow-neon hover:scale-105 transition-all whitespace-nowrap"
            >
              <span>Send Your Brief</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
