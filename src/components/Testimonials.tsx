import React from 'react';
import { Star, Quote, Building2 } from 'lucide-react';

const TESTIMONIAL_SLOTS = [
  {
    id: 'test-1',
    quote: 'Client results coming soon — real testimonial to be added.',
    name: '[Client Name]',
    business: '[Plumbing Company]',
    location: '[Texas, USA]',
  },
  {
    id: 'test-2',
    quote: 'Client results coming soon — real testimonial to be added.',
    name: '[Client Name]',
    business: '[HVAC Company]',
    location: '[London, UK]',
  },
  {
    id: 'test-3',
    quote: 'Client results coming soon — real testimonial to be added.',
    name: '[Client Name]',
    business: '[Roofing Company]',
    location: '[Toronto, CA]',
  },
];

/**
 * Placeholder testimonial cards — NO fake names, quotes, or invented results.
 * <!-- TODO: Replace placeholders with verified home-service client testimonials -->
 */
export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 bg-bg border-b border-line relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-volt font-display font-bold text-xs uppercase tracking-widest mb-3">
            <span>Client Voices</span>
            <div className="w-12 h-0.5 bg-volt/50" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-text leading-tight mb-3">
            What Clients Say
          </h2>
          <p className="text-base text-text-muted">
            We only publish real, verified feedback from business owners — no stock reviews or made-up quotes.
          </p>
        </div>

        {/* 3 Placeholder Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIAL_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="rounded-2xl bg-surface border border-dashed border-line hover:border-volt/40 p-6 sm:p-7 flex flex-col justify-between shadow-card transition-colors"
            >
              <div>
                {/* 5-star visual */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1" aria-label="5 star rating placeholder">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="w-4 h-4 text-volt fill-volt"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-text-faint/40" />
                </div>

                {/* Quote placeholder */}
                <p className="text-sm text-text-muted italic leading-relaxed mb-6">
                  &ldquo;{slot.quote}&rdquo;
                </p>
              </div>

              {/* Photo / Logo + Author Placeholder */}
              <div className="pt-4 border-t border-line/60 flex items-center gap-3.5">
                <div
                  className="w-11 h-11 rounded-full bg-surface-2 border border-dashed border-line flex items-center justify-center text-text-faint flex-shrink-0"
                  aria-hidden="true"
                >
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-text truncate">
                    {slot.name}
                  </p>
                  <p className="text-xs text-text-muted truncate">
                    {slot.business} · {slot.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Small Note */}
        <p className="mt-8 text-xs text-text-faint text-center">
          Testimonials from real home-service clients — updated as new results are published.
        </p>
      </div>
    </section>
  );
}
