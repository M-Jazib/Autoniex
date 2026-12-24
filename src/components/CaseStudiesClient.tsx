'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Play,
  ExternalLink,
  Wrench,
} from 'lucide-react';
import { useSiteContent } from '@/context/SiteContext';
import { HOME_SERVICE_TEMPLATE_CASE_STUDY } from '@/data/portfolioData';
import { hasValidBookingUrl } from '@/lib/booking';
import BrandedProjectVisual from './BrandedProjectVisual';

function isCustomImage(url?: string): boolean {
  if (!url) return false;
  if (url.startsWith('data:image/')) return true;
  const stockFiles = [
    '/images/nova-crm.',
    '/images/sage-agent.',
    '/images/ledger-bot.',
    '/images/orbit-marketing.',
    '/images/pulse-analytics.',
    '/images/bloom-storefront.',
  ];
  return !stockFiles.some((s) => url.includes(s));
}

function getYouTubeEmbedUrl(url?: string) {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?[^#\s]*v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=0` : null;
}

export default function CaseStudiesClient() {
  const { portfolio, settings } = useSiteContent();
  const [filter, setFilter] = useState<'all' | 'automation' | 'agents' | 'marketing' | 'template'>('all');

  const hasBooking = hasValidBookingUrl(settings.calendlyUrl);
  const allStudies = [...portfolio, HOME_SERVICE_TEMPLATE_CASE_STUDY];

  const visibleStudies = allStudies.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'template') return Boolean(item.isTemplate);
    return item.cat === filter && !item.isTemplate;
  });

  const tabs: { id: 'all' | 'automation' | 'agents' | 'marketing' | 'template'; label: string }[] = [
    { id: 'all', label: `All (${allStudies.length})` },
    { id: 'agents', label: 'AI Agents' },
    { id: 'automation', label: 'Automation' },
    { id: 'marketing', label: 'Follow-Up & Growth' },
    { id: 'template', label: 'Home-Service Template' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back link */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-text-muted hover:text-volt transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Page Hero */}
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-volt/10 text-volt text-[11px] font-bold uppercase tracking-wider mb-5 border border-volt/25">
          <span>Case Studies</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-text leading-tight mb-5">
          Systems Built &amp; Results Delivered
        </h1>
        <p className="text-base sm:text-lg text-text-muted leading-relaxed">
          Explore our six shipped automation and AI projects — plus a dedicated template ready for our next verified home-service client story. Every project breaks down the client problem, what Autoniex built, the tech stack, and the outcome.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-2 mb-10">
        {tabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold font-display uppercase tracking-wider transition-all ${
                active
                  ? 'bg-volt text-volt-ink shadow-neon'
                  : 'bg-surface border border-line text-text-muted hover:text-text hover:border-volt/40'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Case Study Cards */}
      <div className="space-y-8">
        {visibleStudies.map((study, index) => {
          const embedUrl = getYouTubeEmbedUrl(study.video);
          return (
            <article
              key={study.id}
              className={`rounded-3xl bg-surface border overflow-hidden shadow-card ${
                study.isTemplate ? 'border-dashed border-volt/50' : 'border-line'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Visual / Video column */}
                <div className="lg:col-span-5 min-h-[250px] border-b lg:border-b-0 lg:border-r border-line bg-surface-2 flex flex-col">
                  {embedUrl ? (
                    <div className="relative w-full h-full min-h-[250px] bg-black">
                      <iframe
                        src={embedUrl}
                        title={study.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : isCustomImage(study.image) ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={study.image}
                      alt={study.alt || study.title}
                      className="w-full h-full object-cover min-h-[250px]"
                    />
                  ) : (
                    <div className="flex-1 min-h-[250px]">
                      <BrandedProjectVisual
                        visualKey={study.visualKey}
                        title={study.title}
                        client={study.client}
                        metrics={study.metrics}
                      />
                    </div>
                  )}
                </div>

                {/* Narrative column */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-bg border border-line text-[10px] font-bold uppercase tracking-wider text-text-muted">
                      Case #{String(index + 1).padStart(2, '0')}
                    </span>
                    {study.isTemplate ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-volt/15 text-volt text-[10px] font-bold uppercase tracking-wider border border-volt/30">
                        <Wrench className="w-3 h-3" />
                        <span>Home-Service Example — Template</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-volt/10 text-volt text-[10px] font-bold uppercase tracking-wider border border-volt/25">
                        {study.cat}
                      </span>
                    )}
                    {study.video && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyber-teal/15 text-cyber-teal text-[10px] font-bold uppercase">
                        <Play className="w-2.5 h-2.5 fill-current" /> Video Demo
                      </span>
                    )}
                  </div>

                  <div>
                    {study.client && (
                      <p className="text-xs font-bold uppercase tracking-wider text-cyber-teal mb-1">
                        {study.client}
                      </p>
                    )}
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-text">
                      {study.title}
                    </h2>
                  </div>

                  {/* Problem / Solution / Result */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-bg border border-line">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-cyber-orange mb-1.5">
                        Problem
                      </h3>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {study.problem || study.blurb}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-bg border border-line">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-volt mb-1.5">
                        What Autoniex Built
                      </h3>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {study.solution || study.built.join(' ')}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-bg border border-volt/30">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-cyber-teal mb-1.5">
                        Result
                      </h3>
                      <p className="text-xs text-text font-medium leading-relaxed">
                        {study.result || study.metrics}
                      </p>
                    </div>
                  </div>

                  {/* Key Deliverables */}
                  {study.built?.length > 0 && (
                    <div>
                      <h3 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-text-faint mb-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-volt" />
                        <span>Deliverables</span>
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {study.built.map((b, i) => (
                          <li key={i} className="text-xs text-text-muted flex items-start gap-2">
                            <span className="text-volt font-bold">•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Stack */}
                  <div className="pt-4 border-t border-line/60 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-cyber-teal flex-shrink-0" />
                      {study.stack.map((tag, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-bg border border-line text-[11px] font-semibold text-text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-volt hover:underline whitespace-nowrap"
                    >
                      <span>Want this for your business?</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 rounded-3xl bg-surface border border-volt/35 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-card">
        <div className="max-w-xl">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-text mb-2">
            Ready to build a system like these?
          </h2>
          <p className="text-sm text-text-muted">
            Fixed price in writing, ships in 2–4 weeks, and you own everything we build.
          </p>
        </div>
        {hasBooking ? (
          <a
            href={settings.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-full shadow-neon hover:bg-volt-hover transition-all whitespace-nowrap"
          >
            <span>Schedule Scoping Call</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        ) : (
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-full shadow-neon hover:bg-volt-hover transition-all whitespace-nowrap"
          >
            <span>Send Your Brief</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
