'use client';

import React from 'react';
import Link from 'next/link';
import { Star, Quote, ArrowUpRight, CheckCircle2, Building2 } from 'lucide-react';
import { useSiteContent } from '@/context/SiteContext';

/**
 * Renders verified client testimonials added via the Admin Panel.
 * When no client quotes have been added yet, cleanly showcases 3 real
 * featured project outcomes from the Case Studies (no fake names or quotes,
 * and no dashed placeholder boxes).
 */
export default function Testimonials() {
  const { testimonials, portfolio } = useSiteContent();

  const hasTestimonials = testimonials && testimonials.length > 0;
  const featuredOutcomes = portfolio.slice(0, 3);

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 bg-bg border-b border-line relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-volt font-display font-bold text-xs uppercase tracking-widest mb-3">
              <span>{hasTestimonials ? 'Client Voices' : 'Delivered Outcomes'}</span>
              <div className="w-12 h-0.5 bg-volt/50" />
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-text leading-tight mb-3">
              {hasTestimonials ? 'What Clients Say' : 'Results From Recent Builds'}
            </h2>
            <p className="text-base text-text-muted">
              {hasTestimonials
                ? 'Feedback from real business owners running Autoniex systems every day.'
                : 'A quick snapshot of measurable outcomes from our published case studies.'}
            </p>
          </div>

          <Link
            href="/case-studies/"
            className="inline-flex items-center gap-1.5 text-xs font-bold font-display uppercase tracking-wider text-volt hover:text-text transition-colors whitespace-nowrap"
          >
            <span>Read Full Case Studies</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {hasTestimonials ? (
          /* Real client testimonials added via Admin CMS */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item) => {
              const starCount = Math.max(1, Math.min(5, Math.round(item.rating || 5)));
              const initials = item.name
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((p) => p[0]?.toUpperCase() || '')
                .join('');

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-surface border border-line hover:border-volt/50 p-6 sm:p-7 flex flex-col justify-between shadow-card transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-1" aria-label={`${starCount} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`w-4 h-4 ${
                              n <= starCount
                                ? 'text-volt fill-volt'
                                : 'text-line'
                            }`}
                          />
                        ))}
                      </div>
                      <Quote className="w-5 h-5 text-volt/35" />
                    </div>

                    <p className="text-sm text-text leading-relaxed mb-6">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-line/60 flex items-center gap-3.5">
                    {item.avatar ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-11 h-11 rounded-full object-cover border border-line flex-shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-volt/15 border border-volt/30 flex items-center justify-center text-volt font-display font-bold text-xs flex-shrink-0">
                        {initials || <Building2 className="w-5 h-5" />}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-text truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-text-muted truncate">
                        {[item.business, item.location].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Clean, finished outcomes derived directly from published portfolio projects */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredOutcomes.map((proj) => (
              <Link
                key={proj.id}
                href="/case-studies/"
                className="group rounded-2xl bg-surface border border-line hover:border-volt/50 p-6 sm:p-7 flex flex-col justify-between shadow-card transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-volt/10 text-volt text-[10px] font-bold uppercase tracking-wider border border-volt/25">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{proj.cat}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-text-faint group-hover:text-volt group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  {proj.metrics && (
                    <p className="font-display font-bold text-base sm:text-lg text-text group-hover:text-volt transition-colors mb-3 leading-snug">
                      {proj.metrics}
                    </p>
                  )}

                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-6 line-clamp-3">
                    {proj.result || proj.blurb}
                  </p>
                </div>

                <div className="pt-4 border-t border-line/60 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-surface-2 border border-line flex items-center justify-center text-volt flex-shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-xs sm:text-sm text-text truncate">
                      {proj.client || proj.title}
                    </p>
                    <p className="text-[11px] text-text-muted truncate">
                      {proj.title}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
