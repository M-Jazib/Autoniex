'use client';

import React from 'react';
import {
  PhoneCall,
  CalendarCheck,
  Mail,
  ArrowRight,
  FileText,
  CheckCircle2,
  MessageSquare,
  Flame,
  Sparkles,
  Wrench,
  Clock,
  TrendingUp,
} from 'lucide-react';

interface BrandedProjectVisualProps {
  visualKey?: string;
  title?: string;
  client?: string;
  metrics?: string;
  compact?: boolean;
}

/**
 * Clean, theme-aware branded product mockups used in place of mismatched stock photos.
 * <!-- TODO: Replace with real n8n / voice agent screenshot when available -->
 */
export default function BrandedProjectVisual({
  visualKey,
  title,
  client,
  metrics,
  compact = false,
}: BrandedProjectVisualProps) {
  const pad = compact ? 'p-3.5' : 'p-5 sm:p-6';

  if (visualKey === 'apex' || visualKey === 'hero-crm') {
    return (
      <div className={`w-full h-full bg-surface-2 ${pad} flex flex-col justify-between text-left border-b border-line/40 select-none overflow-hidden`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-volt" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              Gmail → HubSpot Sync
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-volt/15 text-volt text-[9px] font-bold border border-volt/30">
            LIVE WORKFLOW
          </span>
        </div>

        <div className="my-auto py-2 space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-xl bg-bg border border-line p-2.5 flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-volt/15 text-volt flex items-center justify-center flex-shrink-0">
                <Mail className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-text truncate">New Gmail Enquiry</p>
                <p className="text-[9px] text-text-muted truncate">Intent scored · Extracted</p>
              </div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-volt flex-shrink-0" />
            <div className="flex-1 rounded-xl bg-bg border border-volt/40 p-2.5 flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-cyber-teal/15 text-cyber-teal flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-text truncate">HubSpot Deal</p>
                <p className="text-[9px] text-cyber-teal font-semibold truncate">Draft ready &lt; 45s</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-bg/90 border border-line px-3 py-2 flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium text-text-muted truncate">
              {client || 'Apex Growth Partners (London, UK)'}
            </span>
            <span className="text-[10px] font-bold text-volt whitespace-nowrap">
              Auto-Logged ✓
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] text-text-faint pt-1 border-t border-line/50">
          <span>n8n · Gmail · HubSpot</span>
          <span className="font-bold text-text-muted">&lt; 45s draft reply</span>
        </div>
      </div>
    );
  }

  if (visualKey === 'beacon' || visualKey === 'hero-voice') {
    return (
      <div className={`w-full h-full bg-surface-2 ${pad} flex flex-col justify-between text-left border-b border-line/40 select-none overflow-hidden`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-volt" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              AI Voice Receptionist
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-cyber-teal/15 text-cyber-teal text-[9px] font-bold border border-cyber-teal/30">
            24/7 ANSWERED
          </span>
        </div>

        <div className="my-auto py-2 space-y-2">
          <div className="rounded-xl bg-bg border border-line p-2.5 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-volt/15 text-volt flex items-center justify-center flex-shrink-0">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold text-text truncate">After-Hours Inbound Call</p>
              <p className="text-[9px] text-text-muted truncate">&ldquo;No heat upstairs — need urgent check&rdquo;</p>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-cyber-orange/15 text-cyber-orange text-[8px] font-extrabold">
              HOT
            </span>
          </div>

          <div className="rounded-xl bg-bg border border-volt/40 p-2.5 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-cyber-teal/15 text-cyber-teal flex items-center justify-center flex-shrink-0">
              <CalendarCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold text-text truncate">Slot Booked · Google Calendar</p>
              <p className="text-[9px] text-volt font-semibold truncate">Tomorrow 9:00 AM · On-call alerted</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] text-text-faint pt-1 border-t border-line/50">
          <span>ElevenLabs · n8n · Calendar</span>
          <span className="font-bold text-text-muted">100% answered</span>
        </div>
      </div>
    );
  }

  if (visualKey === 'novacart' || visualKey === 'hero-support') {
    return (
      <div className={`w-full h-full bg-surface-2 ${pad} flex flex-col justify-between text-left border-b border-line/40 select-none overflow-hidden`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-volt" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              AI Support Queue
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-volt/15 text-volt text-[9px] font-bold border border-volt/30">
            80%+ DEFLECTION
          </span>
        </div>

        <div className="my-auto py-2 space-y-2">
          <div className="rounded-xl bg-bg border border-line p-2.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold text-text">Routine Ticket Auto-Resolved</span>
              <span className="text-[9px] font-bold text-volt">&lt; 1.2s</span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-2 overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-volt" />
            </div>
            <p className="text-[9px] text-text-muted">
              80%+ of routine support tickets handled automatically
            </p>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-bg/90 border border-line px-3 py-1.5 text-[9px]">
            <span className="text-text-muted font-medium truncate">
              {client || 'NovaCart E-Commerce (Austin, TX)'}
            </span>
            <span className="text-cyber-teal font-bold flex items-center gap-1 whitespace-nowrap">
              <CheckCircle2 className="w-3 h-3" /> Verified SOP
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] text-text-faint pt-1 border-t border-line/50">
          <span>n8n · OpenAI · Google Drive</span>
          <span className="font-bold text-text-muted">4.9/5 CSAT</span>
        </div>
      </div>
    );
  }

  if (visualKey === 'crestview' || visualKey === 'hero-lead') {
    return (
      <div className={`w-full h-full bg-surface-2 ${pad} flex flex-col justify-between text-left border-b border-line/40 select-none overflow-hidden`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-cyber-orange" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              Lead Qualification
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-volt/15 text-volt text-[9px] font-bold border border-volt/30">
            0 LOST LEADS
          </span>
        </div>

        <div className="my-auto py-2 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-bg border border-cyber-orange/40 p-2 text-center">
            <p className="text-[9px] font-extrabold text-cyber-orange uppercase">HOT</p>
            <p className="text-[10px] font-bold text-text mt-0.5">Call Now</p>
            <p className="text-[8px] text-text-muted mt-0.5">&lt; 30s alert</p>
          </div>
          <div className="rounded-xl bg-bg border border-volt/40 p-2 text-center">
            <p className="text-[9px] font-extrabold text-volt uppercase">WARM</p>
            <p className="text-[10px] font-bold text-text mt-0.5">Follow-Up</p>
            <p className="text-[8px] text-text-muted mt-0.5">Auto SMS</p>
          </div>
          <div className="rounded-xl bg-bg border border-line p-2 text-center">
            <p className="text-[9px] font-extrabold text-text-muted uppercase">COLD</p>
            <p className="text-[10px] font-bold text-text mt-0.5">Nurture</p>
            <p className="text-[8px] text-text-muted mt-0.5">Email drip</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] text-text-faint pt-1 border-t border-line/50">
          <span>n8n · Google Sheets · HubSpot</span>
          <span className="font-bold text-text-muted">Instant routing</span>
        </div>
      </div>
    );
  }

  if (visualKey === 'venturescale') {
    return (
      <div className={`w-full h-full bg-surface-2 ${pad} flex flex-col justify-between text-left border-b border-line/40 select-none overflow-hidden`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-volt" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              Follow-Up Recovery
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-cyber-orange/15 text-cyber-orange text-[9px] font-bold border border-cyber-orange/30">
            24.6% REVIVED
          </span>
        </div>

        <div className="my-auto py-2 space-y-2">
          <div className="rounded-xl bg-bg border border-line p-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold text-text">Quiet Estimate · Day 5</p>
              <p className="text-[9px] text-text-muted">Personalized check-in sent automatically</p>
            </div>
            <CheckCircle2 className="w-4 h-4 text-volt flex-shrink-0" />
          </div>
          <div className="rounded-xl bg-bg border border-volt/40 p-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold text-text">VentureScale B2B SaaS</p>
              <p className="text-[9px] text-cyber-teal font-semibold">+$190k recovered ARR in Q3</p>
            </div>
            <TrendingUp className="w-4 h-4 text-cyber-teal flex-shrink-0" />
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] text-text-faint pt-1 border-t border-line/50">
          <span>n8n · HubSpot · Gmail</span>
          <span className="font-bold text-text-muted">Zero manual chasing</span>
        </div>
      </div>
    );
  }

  if (visualKey === 'meridian') {
    return (
      <div className={`w-full h-full bg-surface-2 ${pad} flex flex-col justify-between text-left border-b border-line/40 select-none overflow-hidden`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-cyber-teal" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              Company Knowledge Base
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-cyber-teal/15 text-cyber-teal text-[9px] font-bold border border-cyber-teal/30">
            5,000+ DOCS
          </span>
        </div>

        <div className="my-auto py-2 space-y-2">
          <div className="rounded-xl bg-bg border border-line p-2.5 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-volt/15 text-volt flex items-center justify-center flex-shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold text-text truncate">Google Drive Auto-Sync</p>
              <p className="text-[9px] text-text-muted truncate">SOPs, PDFs &amp; policies indexed automatically</p>
            </div>
          </div>
          <div className="rounded-xl bg-bg border border-volt/40 px-3 py-2 flex items-center justify-between text-[9px]">
            <span className="font-medium text-text-muted truncate">Meridian Legal (Chicago, IL)</span>
            <span className="font-bold text-volt whitespace-nowrap">&lt; 1s lookup</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] text-text-faint pt-1 border-t border-line/50">
          <span>n8n · Google Drive · OpenAI</span>
          <span className="font-bold text-text-muted">Always up to date</span>
        </div>
      </div>
    );
  }

  if (visualKey === 'home-service-template') {
    return (
      <div className={`w-full h-full bg-surface-2 ${pad} flex flex-col justify-between text-left border-b border-line/40 select-none overflow-hidden`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-volt" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              Home-Service Template
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-bg text-text-muted text-[9px] font-bold border border-line">
            COMING SOON
          </span>
        </div>

        <div className="my-auto py-2 rounded-xl bg-bg border border-dashed border-volt/50 p-3 text-center space-y-1">
          <Sparkles className="w-5 h-5 text-volt mx-auto" />
          <p className="text-xs font-display font-bold text-text">
            [Your Trade Client Story]
          </p>
          <p className="text-[10px] text-text-muted">
            HVAC · Plumbing · Roofing · Cleaning · Electrical
          </p>
        </div>

        <div className="flex items-center justify-between text-[9px] text-text-faint pt-1 border-t border-line/50">
          <span>Real results only</span>
          <span className="font-bold text-text-muted">No invented stats</span>
        </div>
      </div>
    );
  }

  // Generic clean branded placeholder for any custom future project without an uploaded image
  return (
    <div className={`w-full h-full bg-surface-2 ${pad} flex flex-col justify-between text-left border-b border-line/40 select-none overflow-hidden`}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-volt">
          Autoniex System
        </span>
        <span className="w-2 h-2 rounded-full bg-volt" />
      </div>
      <div className="my-auto py-2">
        <p className="font-display font-bold text-sm text-text line-clamp-2">{title || 'Custom Build'}</p>
        {client && <p className="text-[11px] text-text-muted mt-1 truncate">{client}</p>}
      </div>
      <div className="text-[10px] font-bold text-cyber-teal truncate pt-1 border-t border-line/50">
        {metrics || 'Fixed price · 2–4 weeks delivery'}
      </div>
    </div>
  );
}
