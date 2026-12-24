import React from 'react';

export default function Ticker() {
  const items = [
    'HOME-SERVICE AI AUTOMATION',
    'AI VOICE RECEPTIONISTS (24/7)',
    'HOT / WARM / COLD LEAD SCORING',
    '80%+ SUPPORT DEFLECTION',
    'FIXED PRICE · 2–4 WEEKS',
    'USA · UK · CANADA',
    'APPOINTMENT BOOKING AGENTS',
    'AUTOMATED FOLLOW-UP SEQUENCES',
  ];

  return (
    <div className="relative w-full overflow-hidden border-y border-line bg-bg-soft/80 py-3.5 backdrop-blur-md z-20">
      <div className="flex w-max animate-marquee" style={{ animationDuration: '48s' }}>
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center whitespace-nowrap px-5">
            <span className="font-display font-semibold text-[11px] sm:text-xs tracking-wider uppercase text-text-muted">
              {item}
            </span>
            <span className="mx-5 w-1.5 h-1.5 rounded-full bg-volt/70 flex-shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
