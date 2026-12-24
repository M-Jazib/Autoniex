import React from 'react';
import {
  Thermometer,
  Droplets,
  Zap,
  Home,
  Sparkles,
  Trees,
  HelpCircle,
} from 'lucide-react';

const TRADES = [
  {
    name: 'HVAC',
    icon: Thermometer,
    problem: 'Missed calls after hours = lost AC & furnace repair jobs.',
    solution:
      'AI voice agent answers 24/7, books the visit, and alerts your on-call tech for emergencies.',
    tag: 'ServiceTitan / Google Calendar',
  },
  {
    name: 'Plumbing',
    icon: Droplets,
    problem: 'Callers with urgent leaks hang up if they reach voicemail.',
    solution:
      'Answers every emergency call immediately, captures address & issue, and dispatches fast.',
    tag: 'Jobber / Google Calendar',
  },
  {
    name: 'Electrical',
    icon: Zap,
    problem: 'Slow callbacks on panel upgrades and quote requests cost big tickets.',
    solution:
      'Scores every lead as HOT / WARM / COLD and sends instant replies so you call first.',
    tag: 'Housecall Pro / Jobber',
  },
  {
    name: 'Roofing',
    icon: Home,
    problem: 'Dozens of sent estimates go quiet because nobody has time to chase them.',
    solution:
      'Automated follow-up texts and emails keep checking in until homeowners book an inspection.',
    tag: 'Jobber / HubSpot',
  },
  {
    name: 'Cleaning',
    icon: Sparkles,
    problem: 'Spending evenings replying to price questions and moving slots around.',
    solution:
      'AI booking agent answers FAQs, quotes approved tiers, and schedules repeat cleanings.',
    tag: 'Housecall Pro / Google Calendar',
  },
  {
    name: 'Landscaping / Pest Control',
    icon: Trees,
    problem: 'Seasonal demand spikes leave messages unanswered and renewals forgotten.',
    solution:
      'Handles incoming requests automatically and sends seasonal reminder offers to past clients.',
    tag: 'QuickBooks / Jobber',
  },
];

const EXPLAINERS = [
  {
    term: 'What is n8n?',
    def: 'Think of it as the wiring behind your business — it connects your apps (like Gmail, HubSpot, Google Sheets, and your calendar) so routine work happens automatically without copy-pasting.',
  },
  {
    term: 'What is an AI agent?',
    def: 'A smart digital helper that follows your rules to do real tasks — like answering calls after hours, asking job questions, scoring leads, and booking appointments directly onto your calendar.',
  },
  {
    term: 'What is RAG?',
    def: 'A simple way to let an AI look up answers strictly inside your own business documents, FAQs, and price guides before replying — so it gives accurate answers instead of guessing.',
  },
];

export default function HomeServicesSection() {
  return (
    <section
      id="home-services"
      className="py-20 sm:py-24 bg-bg-soft/70 border-t border-line relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-volt font-display font-bold text-xs uppercase tracking-widest mb-3">
            <span>Built for the Trades</span>
            <div className="w-12 h-0.5 bg-volt/50" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-text leading-tight mb-4">
            Built for Home-Service Businesses
          </h2>
          <p className="text-base sm:text-lg text-text-muted leading-relaxed">
            Whether you run two trucks or twenty across the USA, UK, or Canada, we set up systems around the jobs you actually take — no confusing software for your crew to learn.
          </p>
        </div>

        {/* 6 Trade Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {TRADES.map((trade) => {
            const Icon = trade.icon;
            return (
              <div
                key={trade.name}
                className="rounded-2xl bg-surface border border-line hover:border-volt/50 p-6 flex flex-col justify-between shadow-card transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-bg border border-line flex items-center justify-center text-volt flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-bg border border-line text-[10px] font-bold text-text-muted text-right">
                      {trade.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-text mb-3">
                    {trade.name}
                  </h3>

                  <div className="space-y-2.5 text-sm leading-relaxed">
                    <p className="text-text-muted">
                      <span className="font-bold text-cyber-orange uppercase text-[10px] tracking-wider block mb-0.5">
                        The Problem
                      </span>
                      {trade.problem}
                    </p>
                    <p className="text-text">
                      <span className="font-bold text-volt uppercase text-[10px] tracking-wider block mb-0.5">
                        Our Solution
                      </span>
                      {trade.solution}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Plain-English Explainer Box */}
        <div className="rounded-3xl bg-surface border border-volt/30 p-6 sm:p-8 shadow-card">
          <div className="flex items-center gap-2.5 mb-6">
            <HelpCircle className="w-5 h-5 text-volt flex-shrink-0" />
            <h3 className="font-display font-bold text-lg sm:text-xl text-text">
              Plain-English Guide — No Tech Jargon
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPLAINERS.map((item) => (
              <div
                key={item.term}
                className="rounded-2xl bg-bg border border-line p-5"
              >
                <p className="font-display font-bold text-sm text-volt mb-2">
                  {item.term}
                </p>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {item.def}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
