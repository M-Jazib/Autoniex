import React from 'react';
import { Search, Compass, Cpu, TrendingUp } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Discover & Scope',
      timeline: 'Week 1',
      desc: 'We review your calls, leads, and everyday admin to spot where jobs slip through the cracks — and send you a clear fixed price in writing.',
      icon: Search,
    },
    {
      num: '02',
      title: 'Design & Scripts',
      timeline: 'Week 2',
      desc: 'We map out call scripts, HOT / WARM / COLD lead rules, booking flows, and app connections for your approval before we launch anything.',
      icon: Compass,
    },
    {
      num: '03',
      title: 'Build & Test',
      timeline: 'Weeks 3–4',
      desc: 'We build and test your system end-to-end with real edge cases like emergency calls and quiet estimates. You get a short demo video every Friday.',
      icon: Cpu,
    },
    {
      num: '04',
      title: 'Go Live & Handover',
      timeline: 'After Launch',
      desc: 'We launch your system, hand over full ownership and short training videos, and back every build with 30 days of free support.',
      icon: TrendingUp,
    },
  ];

  return (
    <section id="process" className="py-20 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-volt font-display font-bold text-xs uppercase tracking-widest mb-3">
            <span>03 · How It Works</span>
            <div className="w-12 h-0.5 bg-volt/50" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-text leading-tight mb-4">
            From First Brief to Live System in 2–4 Weeks
          </h2>
          <p className="text-base sm:text-lg text-text-muted leading-relaxed">
            A simple, predictable process. You always know what is being built, when it goes live, and exactly what it costs.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="relative rounded-2xl bg-surface border border-line hover:border-volt/50 p-6 flex flex-col justify-between shadow-card hover:-translate-y-1 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display font-extrabold text-3xl text-text-faint/40 group-hover:text-volt transition-colors">
                      {st.num}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-volt/10 text-volt text-[11px] font-bold uppercase tracking-wider border border-volt/20">
                      {st.timeline}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-text mb-2 group-hover:text-volt transition-colors">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    {st.desc}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-line/60 flex items-center gap-2 text-xs font-bold text-text-faint group-hover:text-text transition-colors">
                  <Icon className="w-4 h-4 text-volt flex-shrink-0" />
                  <span>Weekly Friday Demo</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
