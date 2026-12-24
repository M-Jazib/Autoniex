import {
  PortfolioItem,
  ServiceItem,
  EngagementPlan,
  FaqItem,
  TestimonialItem,
  HeroContent,
  SiteSettings,
  CustomPage,
} from '@/types';

export const DEFAULT_HERO: HeroContent = {
  badge: 'USA · UK · CANADA — HOME-SERVICE AI AUTOMATION',
  headline: 'Stop doing it manually.',
  highlight: "We'll automate it.",
  subheadline:
    'AI receptionists, booking agents & follow-up systems for HVAC, plumbing, roofing, cleaning & other home-service businesses in the USA, UK & Canada — so you never miss a call or a job again.',
  guarantees: [
    'USA · UK · Canada',
    'Fixed Price',
    'You Own Everything',
    'Ships in 2–4 weeks',
  ],
  leadResponseSpeed: '< 45 Seconds',
  targetRegion: 'USA · UK · Canada',
};

export const DEFAULT_SETTINGS: SiteSettings = {
  agencyName: 'Autoniex',
  contactEmail: 'info@autoniex.com',
  phone: '+1 (415) 890-5214',
  address: 'San Francisco, CA · London, UK — Remote-first team',
  adminPin: 'jaijhamu2026',
  // TODO: Paste your real Calendly or Cal.com booking link below (e.g. https://calendly.com/your-name/scoping-call)
  // While empty, all hero/CTA buttons display "Send Your Brief" and scroll to the contact form.
  calendlyUrl: '',
};

export const DEFAULT_CUSTOM_PAGES: CustomPage[] = [
  {
    id: 'page-1',
    slug: 'about',
    title: 'About Autoniex',
    subtitle: 'AI automation built for home-service businesses in the USA, UK & Canada.',
    content: `## A bit about us

Autoniex is a remote-first AI automation agency with operating hubs in San Francisco, CA and London, UK. We work with home-service businesses — HVAC, plumbing, electrical, pest control, landscaping, roofing, cleaning, garage door, remodeling, and locksmith companies — that are tired of losing jobs to missed calls, slow quotes, and manual follow-ups.

We fix that quietly, clearly, and without drowning you in tech jargon.

## What we actually do

We build four types of things:

**1. Automation Systems (n8n Workflows)**
We set up background systems that run 24/7 — capturing leads, sending follow-ups, syncing HubSpot or Google Sheets, updating calendars, and alerting your team. No more manual follow-ups, invoicing, or copy-paste between apps.

**2. Custom AI Agents (Voice, Booking & Support)**
Your AI receptionist answers every call, books jobs on your calendar, and qualifies leads (HOT / WARM / COLD) 24/7 — even after hours. We also build AI customer support agents that achieve 80%+ support deflection (of routine support tickets handled automatically) and AI sales follow-up agents.

**3. High-Performance Websites (Next.js)**
Fast, mobile-friendly websites built to turn local visitors into booked jobs. Clean code you own completely, with direct quote forms, click-to-call buttons, and instant lead routing.

**4. Growth & Marketing Engines**
Automated follow-up sequences and outreach campaigns that bring old leads back, remind past customers about seasonal service, and fill your schedule consistently.

## How we work

We keep things simple. You tell us where you are losing calls or wasting time. We scope the system, give you a fixed price in writing, and ship it in 2–4 weeks. You get a working demo every Friday so there are no surprises at the end.

When we finish, everything is handed over to you — the code, workflows, voice prompts, and credentials. No hidden fees, no lock-in.

## Operating Hubs

We are a remote-first team operating from San Francisco, CA and London, UK, serving home-service owners across the USA, UK, and Canada.

## Get in touch

If missed calls, slow estimates, or manual follow-ups are costing you booked jobs, send us your brief or call/WhatsApp +1 (415) 890-5214. No sales pitch, just a straight answer.`,
    updatedAt: '2026-12-24T00:00:00.000Z',
  },
  {
    id: 'page-2',
    slug: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'Last updated: December 2026',
    content: `## Overview

This Privacy Policy explains how Autoniex ("we", "us", "our") handles information when you visit our website (autoniex.com) or engage us for services. We keep this simple and honest — no legal jargon walls.

## What information we collect

**When you contact us:**
We collect your name, email address, company name, optional phone/WhatsApp number, selected service/budget, and any details you share in your message. We only submit your form after you check the privacy-consent box agreeing to be contacted about your enquiry. We never sell your data.

**When you visit our website:**
Our hosting provider (Hostinger) may collect standard server logs including your IP address, browser type, and pages visited. Basic analytics tools may be used to understand overall site performance and improve user experience.

**When you become a client:**
We collect project-related information needed to do the work — such as access credentials, API keys, business FAQs, or system configurations. All of this is handled confidentially and deleted or transferred to you upon project completion.

## How we use your information

We use the information we collect to:
- Respond to your messages and project enquiries
- Deliver and manage agreed services
- Send project updates and deliverables
- Comply with legal obligations

We do not sell your data, and we do not share it with third parties except where required to deliver your project (for example, cloud hosting or software tools running under your own account).

## Data security

We take security seriously:
- Client credentials and API keys are stored in encrypted environment variables, never in code or plain text files
- We do not train public AI models on your proprietary data
- Project files are transferred securely and removed from our systems after handover
- We support private cloud and dedicated VPS deployments for clients with compliance requirements

## Third-party services

When building your systems, we may work with services such as n8n, OpenAI, ElevenLabs, HubSpot, Google Sheets, Google Calendar, Gmail, Twilio, or similar providers — always under your account and at your direction. We are not responsible for the privacy practices of these third-party platforms.

## Cookies

Our website uses minimal cookies and local storage required for basic functionality (such as remembering your light/dark theme preference). The admin panel uses sessionStorage for authentication, which clears when you close your browser.

## Your rights

You have the right to:
- Request what personal information we hold about you
- Ask us to correct or delete your information
- Withdraw consent for any communication at any time

To exercise these rights, email us at info@autoniex.com or call +1 (415) 890-5214.

## Changes to this policy

If we make significant changes to this policy, we will update the "Last updated" date at the top. Continued use of our website after changes constitutes acceptance.

## Contact

For any privacy-related questions or requests:
**Email:** info@autoniex.com
**Phone / WhatsApp:** +1 (415) 890-5214
**Operating Hubs:** San Francisco, CA · London, UK (Remote-first team)
**Response time:** We aim to respond within 2 business days.`,
    updatedAt: '2026-12-24T00:00:00.000Z',
  },
  {
    id: 'page-3',
    slug: 'n8n-automation',
    title: 'Automation Systems (n8n Workflows)',
    subtitle: 'No more manual follow-up, invoicing, or copy-paste between apps.',
    content: `## What is n8n automation?

n8n is an automation tool that connects your everyday apps — like Gmail, Google Calendar, Google Sheets, HubSpot, and job software — so tasks happen automatically without anyone copy-pasting data. Unlike Zapier or Make, it runs on your own server with no per-task fees.

## What we automate for home-service businesses

**Lead capture & CRM sync**
Every website form, missed call, or email enquiry gets captured, scored (HOT / WARM / COLD), and added to HubSpot or Google Sheets automatically. Your team gets alerted right away for urgent jobs.

**Automated follow-up sequences**
When a homeowner asks for an estimate and goes quiet, n8n sends polite, helpful follow-ups via email or SMS so leads do not slip through the cracks.

**Invoicing & job admin**
Turn completed job notes into clean updates in your spreadsheet or CRM, trigger review requests, and notify your office manager automatically.

**Customer support automation**
We connect your FAQ sheets and service manuals so common questions get answered right away — delivering 80%+ support deflection (of routine support tickets handled automatically). We use RAG (a simple way to let AI look up answers strictly from your own business docs before replying).

## Why n8n instead of Zapier or Make?

Zapier and Make charge per task execution. When your business gets busy, those monthly bills climb quickly. Self-hosted n8n typically runs on a $10–$20/month server with unlimited workflow runs — and you own 100% of it.

## Timeline & ownership

1. We review your current manual tasks and map out the workflow
2. We give you a fixed price in writing before we start
3. We build, test, and launch in 2–4 weeks with Friday demo updates
4. You get full workflow ownership, documentation, and 30 days of support

## Get started

Send us your brief or call +1 (415) 890-5214 to tell us which repetitive tasks slow your team down.`,
    updatedAt: '2026-12-24T00:00:00.000Z',
  },
  {
    id: 'page-4',
    slug: 'ai-agents',
    title: 'Custom AI Agents & Voice Receptionists',
    subtitle: 'Your AI receptionist answers every call, books jobs, and qualifies leads 24/7 — even after hours.',
    content: `## What is an AI agent?

An AI agent is a smart software helper that follows your business rules to take real action — like answering the phone, asking the right questions, scoring a lead as HOT / WARM / COLD, and booking an appointment straight onto your calendar.

## Types of AI agents we build

**AI voice agents (inbound + outbound, after-hours)**
Powered by ElevenLabs voice AI and your phone line, your receptionist answers every call naturally 24/7 — capturing the caller's address, problem, and urgency, booking appointments on Google Calendar, and escalating true emergencies straight to your on-call tech.

**AI lead qualification & sales agents**
Follows up with new website and ad enquiries in under a minute, asks key job questions, tags leads as HOT / WARM / COLD, and prioritizes high-value jobs for your team.

**AI customer support agents**
Answers common questions about service areas, pricing policies, hours, and booking changes using your own docs — delivering 80%+ support deflection (of routine support tickets handled automatically).

**AI appointment booking agents**
Works across phone, web chat, SMS, and email to check real availability and lock in time slots without phone tag.

## Built for reliability

Every agent we ship includes:
- Clear escalation rules so complex or urgent calls reach a real human immediately
- Call transcripts and summaries logged in HubSpot or Google Sheets
- Strict guardrails so the AI only quotes approved info
- Full testing before launch

## Timeline & ownership

Most AI agent systems ship in 2–4 weeks on a fixed price. You own the prompts, workflows, and accounts outright.

## Get started

Send us your brief or message us on WhatsApp at +1 (415) 890-5214 to see how an AI receptionist fits your business.`,
    updatedAt: '2026-12-24T00:00:00.000Z',
  },
  {
    id: 'page-5',
    slug: 'web-development',
    title: 'High-Performance Websites (Next.js)',
    subtitle: 'Fast websites that turn visitors into booked jobs.',
    content: `## What we build

We build clean, mobile-first websites for home-service and growing businesses that load fast, look trustworthy on a phone, and make it effortless for customers to call, message, or request an estimate.

No bloated templates. Clean Next.js code that you own completely.

## What every site is built to do

**Convert local visitors into calls & bookings**
Clear click-to-call phone numbers, WhatsApp links, simple quote forms, and trust signals right where homeowners look first.

**Connect straight to your automation**
Every form submission feeds directly into HubSpot, Google Sheets, and your follow-up workflows so no lead sits unread in an inbox.

**Load fast on mobile phones**
Most homeowners search for HVAC, plumbing, or roofing help on their phone. Fast load times keep visitors on the page instead of bouncing to the next listing.

**Stay easy to own**
You receive full source code ownership, clean SEO titles and descriptions, and 30 days of post-launch support.

## Timeline & process

1. **Discovery** — we map your services, service areas, and booking goals
2. **Design** — clean mobile & desktop layout approved before launch
3. **Build & Test** — delivered in 2–4 weeks with Friday demo updates
4. **Launch & Handover** — live deployment, training videos, and 30-day warranty

## Get started

Send us your brief or call +1 (415) 890-5214 to talk about a faster website that brings in more booked jobs.`,
    updatedAt: '2026-12-24T00:00:00.000Z',
  },
  {
    id: 'page-6',
    slug: 'growth-marketing',
    title: 'Growth & Marketing Engines',
    subtitle: 'Follow-up and outreach that brings old leads back.',
    content: `## Why most leads never book

Most home-service businesses already paid to get inquiries — through Google, referrals, or past jobs — but lose half of them simply because nobody followed up a second or third time.

## What we build

**Missed-quote & dead-lead reactivation**
Automated email and SMS check-ins that gently reach back out to old estimates and past enquiries, turning forgotten leads into booked jobs.

**Seasonal service reminders**
Keep your calendar steady year-round with automatic reminders for AC tune-ups, furnace checks, roof inspections, pest control visits, or repeat cleanings.

**Post-job review & referral flows**
Right after a job is marked complete, customers get a simple thank-you message asking how everything went and inviting happy homeowners to leave a review.

**CRM tracking & clear reporting**
See which follow-up sequences bring replies and booked jobs directly inside HubSpot or Google Sheets — without digging through complicated marketing tools.

## Timeline & ownership

Most growth and follow-up systems ship in 2–4 weeks with fixed pricing in writing before we start. You own every sequence, workflow, and customer list.

## Get started

Send us your brief or call +1 (415) 890-5214 to turn old leads and past customers into steady repeat revenue.`,
    updatedAt: '2026-12-24T00:00:00.000Z',
  },
];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'proj-1',
    title: 'NovaCart AI Support Copilot & Knowledge Engine',
    cat: 'agents',
    image: '',
    visualKey: 'novacart',
    alt: 'NovaCart AI customer support copilot handling 80%+ of routine tickets automatically',
    blurb:
      'Automated tier-1 customer support system built on n8n, OpenAI embeddings, and Google Drive SOP syncing. Answers order and refund questions in under 1.2 seconds and achieves 80%+ support deflection (of routine support tickets handled automatically).',
    problem:
      'NovaCart’s support team was overwhelmed by repetitive order status, shipping policy, and return questions coming in day and night. Slow replies were frustrating shoppers and creating unnecessary ticket backlogs.',
    solution:
      'Autoniex built an automated support assistant connected to NovaCart’s store manuals and policies in Google Drive. When a shopper asks a question, the system checks the latest policy docs, looks up order details, answers routine questions automatically, and routes complex issues to a human agent with full context.',
    result:
      '80%+ support deflection (of routine support tickets handled automatically), under 1.2s average reply speed, and 4.9/5 customer satisfaction rating.',
    built: [
      'Live chat & helpdesk trigger connected to n8n workflows',
      'Automated knowledge-base syncing directly from Google Drive docs',
      'Instant order lookup, return eligibility checks & refund guidance',
      'Smooth handoff to human support for unusual or high-value cases',
      'Full conversation logging for ongoing accuracy reviews',
    ],
    stack: ['n8n', 'OpenAI', 'Google Drive', 'Webhooks', 'Helpdesk API'],
    sample: false,
    client: 'NovaCart E-Commerce (Austin, TX)',
    metrics: '80%+ support deflection (routine tickets) · < 1.2s response time',
    liveUrl: '#contact',
    video: '',
  },
  {
    id: 'proj-2',
    title: 'HubSpot AI CRM Inbound Reply & Follow-Up Engine',
    cat: 'automation',
    image: '',
    visualKey: 'apex',
    alt: 'Automated Gmail to HubSpot CRM lead capture and follow-up workflow for Apex Growth Partners',
    blurb:
      'Zero-delay inbound email qualification and CRM sync engine. Watches Gmail inquiries, scores lead intent, logs deals in HubSpot CRM, and drafts personalized replies in under 45 seconds.',
    problem:
      'High-value inquiries arriving in Gmail sat unread for hours while the team manually copied contact details into HubSpot and wrote repetitive first-reply emails.',
    solution:
      'Autoniex connected Gmail directly to HubSpot via n8n. Every new inquiry is automatically categorized, checked for intent, logged as a contact and deal inside HubSpot, assigned a ready-to-send reply draft, and flagged to the team right away when high-priority leads arrive.',
    result:
      'Under 45 seconds first-response draft speed and $340k closed pipeline in 60 days — with zero manual copy-pasting into HubSpot.',
    built: [
      'Real-time Gmail trigger filtering client enquiries and quote requests',
      'AI intent scoring and key contact/project extraction',
      'Two-way HubSpot CRM contact, company & deal creation',
      'Ready-to-review draft replies matching company tone',
      'Instant team alerts for urgent, high-value opportunities',
    ],
    stack: ['n8n', 'HubSpot', 'Gmail', 'OpenAI', 'Slack Alerts'],
    sample: false,
    client: 'Apex Growth Partners (London, UK)',
    metrics: 'Under 45s first-response speed · $340k closed pipeline in 60 days',
    liveUrl: '#contact',
    video: '',
  },
  {
    id: 'proj-3',
    title: '24/7 AI Voice Receptionist & Calendar Booking System',
    cat: 'agents',
    image: '',
    visualKey: 'beacon',
    alt: '24/7 AI voice receptionist booking appointments into Google Calendar for Beacon Health Clinics',
    blurb:
      'Conversational AI voice receptionist answering inbound phone calls 24/7, checking live Google Calendar availability, booking appointments automatically, and routing urgent calls to on-call staff.',
    problem:
      'Missed calls during busy clinic hours and after closing time meant lost bookings and frustrated callers who went straight to another provider.',
    solution:
      'Autoniex deployed an AI phone receptionist integrated with live Google Calendar slots and clinic FAQs. Callers get answered immediately in natural speech, appointments are booked and confirmed by message, and urgent calls escalate straight to a supervisor via email alert.',
    result:
      '100% inbound phone answer rate and 420+ monthly appointments booked automatically — even outside office hours.',
    built: [
      '24/7 inbound voice handling with natural conversational responses',
      'Live Google Calendar availability checks across time zones',
      'Instant booking confirmation and calendar/SMS reminders',
      'Immediate human handoff alert for urgent or sensitive calls',
      'FAQ lookup powered by the clinic’s own approved information',
    ],
    stack: ['n8n', 'ElevenLabs Voice AI', 'Google Calendar', 'Gmail', 'OpenAI'],
    sample: false,
    client: 'Beacon Health & Wellness Clinics (Toronto, CA)',
    metrics: '100% call answer rate · 420+ monthly bookings on autopilot',
    liveUrl: '#contact',
    video: '',
  },
  {
    id: 'proj-4',
    title: 'HubSpot Deal Recovery & Automated Follow-Up Agent',
    cat: 'marketing',
    image: '',
    visualKey: 'venturescale',
    alt: 'Automated HubSpot follow-up and stalled deal recovery engine for VentureScale B2B SaaS',
    blurb:
      'Automated pipeline revival workflow running in n8n. Regularly checks stalled deals in HubSpot, sends tailored follow-ups using prior notes, and brings quiet prospects back into the conversation.',
    problem:
      'Sales reps focused on brand-new inquiries while dozens of warm quotes and open proposals quietly went cold in HubSpot after five days with no follow-up.',
    solution:
      'Autoniex built a scheduled n8n follow-up engine that scans HubSpot for inactive opportunities, reviews past email notes, prepares personalized check-in messages, updates deal tasks, and sends a weekly summary to leadership.',
    result:
      '24.6% dormant deal revival rate and +$190k recovered annual revenue in Q3 without adding headcount.',
    built: [
      'Daily schedule checking HubSpot deals inactive for 5+ business days',
      'Automatic summary of past emails, notes & call context',
      'Personalized follow-up hooks tailored to each prospect',
      'Automated task assignment and pipeline stage updates',
      'Weekly digest showing replies and revived deals',
    ],
    stack: ['n8n', 'HubSpot', 'OpenAI', 'Gmail', 'Google Sheets'],
    sample: false,
    client: 'VentureScale B2B SaaS (San Francisco, CA)',
    metrics: '24.6% dormant deal revival · +$190k recovered ARR in Q3',
    liveUrl: '#contact',
    video: '',
  },
  {
    id: 'proj-5',
    title: 'HOT / WARM / COLD Lead Qualification & Routing',
    cat: 'automation',
    image: '',
    visualKey: 'crestview',
    alt: 'Multi-channel lead qualification scoring HOT, WARM, and COLD leads into Google Sheets and CRM',
    blurb:
      'High-speed lead intake and scoring engine for web forms and ad campaigns. Scores every enquiry as HOT / WARM / COLD, saves clean records to Google Sheets and CRM, and alerts reps in under 30 seconds.',
    problem:
      'Leads arrived from multiple web forms and ad channels with no consistent scoring, causing duplicate records, slow callbacks, and missed hot opportunities.',
    solution:
      'Autoniex unified every lead source into one n8n intake pipeline. Each enquiry is automatically cleaned, scored against buying criteria (HOT / WARM / COLD), logged to Google Sheets and CRM, and routed immediately to the right team member.',
    result:
      'Zero lost leads and +310% faster lead-to-call speed across incoming ad and website inquiries.',
    built: [
      'Single webhook intake handling all website and ad form leads',
      'Automated HOT / WARM / COLD scoring based on urgency and fit',
      'Instant routing sending HOT leads straight to senior staff',
      'Clean Google Sheets backup log with automatic duplicate checks',
      'Team SMS/email notifications sent in under 30 seconds',
    ],
    stack: ['n8n', 'Google Sheets', 'OpenAI', 'Webhooks', 'HubSpot'],
    sample: false,
    client: 'Crestview Financial Group (Miami, FL)',
    metrics: '0 lead leakage · +310% faster lead-to-call speed',
    liveUrl: '#contact',
    video: '',
  },
  {
    id: 'proj-6',
    title: 'Internal Knowledge Library & Instant Document Search',
    cat: 'automation',
    image: '',
    visualKey: 'meridian',
    alt: 'Automated Google Drive document indexing and instant internal lookup system for Meridian Legal',
    blurb:
      'Automated document indexing workflow running in n8n. Watches Google Drive for updated SOPs, policies, and PDFs so staff and AI assistants always find accurate answers in under a second.',
    problem:
      'Staff wasted hours digging through thousands of PDFs, contracts, and policy folders in Google Drive just to confirm simple details for clients.',
    solution:
      'Autoniex created a hands-free Google Drive monitoring workflow that reads newly uploaded documents, breaks them into searchable sections, removes outdated versions automatically, and powers instant internal answers.',
    result:
      'Sub-second lookup across 5,000+ company documents with automatic removal of stale files.',
    built: [
      'Google Drive folder watcher detecting new and updated PDFs automatically',
      'Text extraction pulling clean content from documents and tables',
      'Indexed knowledge store enabling plain-English search queries',
      'Automatic cleanup of old document versions to avoid wrong answers',
      'Ready to plug into internal chat or customer support assistants',
    ],
    stack: ['n8n', 'Google Drive', 'OpenAI', 'Webhooks', 'Vector Search'],
    sample: false,
    client: 'Meridian Legal & Compliance Partners (Chicago, IL)',
    metrics: 'Sub-second search across 5,000+ company documents',
    liveUrl: '#contact',
    video: '',
  },
];

export const HOME_SERVICE_TEMPLATE_CASE_STUDY: PortfolioItem = {
  id: 'template-home-service',
  title: 'Home-Service Example — Template',
  cat: 'agents',
  image: '',
  visualKey: 'home-service-template',
  isTemplate: true,
  alt: 'Template case study layout for a home-service client (HVAC, Plumbing, Roofing, or Cleaning)',
  blurb:
    'Template card reserved for our next published home-service client story (HVAC, Plumbing, Electrical, Roofing, Cleaning, or Landscaping). Real problem, solution, and verified numbers will be added here — no invented claims.',
  problem:
    '[To be filled with real client problem — e.g., missed after-hours calls, slow quote follow-ups, or manual scheduling in Jobber / Housecall Pro / ServiceTitan.]',
  solution:
    '[To be filled with real Autoniex build — e.g., 24/7 AI voice receptionist, HOT/WARM/COLD lead scoring, Google Calendar booking, and automated follow-up sequences.]',
  result:
    '[To be filled with verified client outcome — e.g., calls answered, jobs booked, or hours saved per week. Real results only.]',
  built: [
    'AI voice receptionist & after-hours call answering (template field)',
    'HOT / WARM / COLD lead qualification & instant dispatch alert (template field)',
    'Calendar booking & automated estimate follow-ups (template field)',
    'CRM / Google Sheets / job software sync (template field)',
  ],
  stack: ['n8n', 'OpenAI', 'ElevenLabs', 'Google Calendar', 'HubSpot', 'Google Sheets'],
  sample: true,
  client: '[Client Name] · [Trade — e.g. HVAC / Plumbing] · [City, USA/UK/CA]',
  metrics: 'Template — real verified client results to be added',
  liveUrl: '#contact',
  video: '',
};

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'Automation Systems',
    kicker: 'No more manual follow-up, invoicing, or copy-paste between apps.',
    desc: 'We connect your CRM, email, spreadsheets, and booking calendar using n8n so leads are logged, quotes are followed up, and routine admin runs automatically 24/7.',
    items: [
      'HOT / WARM / COLD lead qualification & routing',
      'Automated estimate follow-ups & invoicing reminders',
      'HubSpot, Google Sheets, Gmail & calendar syncing',
      'Instant SMS, WhatsApp & team job alerts',
    ],
    icon: 'cpu',
    href: '/p/n8n-automation/',
  },
  {
    num: '02',
    title: 'Custom AI Agents',
    kicker:
      'Your AI receptionist answers every call, books jobs, and qualifies leads 24/7 — even after hours.',
    desc: 'We build plain-English voice, chat, and support agents powered by OpenAI and ElevenLabs voice AI. Every call is answered, urgent jobs reach your team, and routine questions are handled automatically.',
    items: [
      'Inbound & outbound AI voice agents (after-hours answering)',
      'AI appointment booking directly to your calendar',
      '80%+ support deflection (of routine support tickets handled automatically)',
      'AI sales agents that follow up & qualify new enquiries',
    ],
    icon: 'bot',
    href: '/p/ai-agents/',
  },
  {
    num: '03',
    title: 'High-Performance Websites',
    kicker: 'Fast websites that turn visitors into booked jobs.',
    desc: 'Clean, mobile-first Next.js websites built for homeowners searching on their phones — with clear click-to-call numbers, quote forms, and direct CRM connections.',
    items: [
      'Mobile-first home-service & local business websites',
      'One-tap call, WhatsApp & quote request forms',
      'Fast page loads built to convert paid & Google traffic',
      'Full source code ownership with clean SEO foundations',
    ],
    icon: 'layout',
    href: '/p/web-development/',
  },
  {
    num: '04',
    title: 'Growth & Marketing Engines',
    kicker: 'Follow-up and outreach that brings old leads back.',
    desc: 'We set up automated follow-up sequences, estimate reminders, and past-customer campaigns so leads you already paid for keep turning into booked jobs.',
    items: [
      'Dead-lead & old-estimate reactivation campaigns',
      'Automated SMS & email follow-up sequences',
      'Seasonal tune-up reminders & review requests',
      'Clear lead-to-booking tracking in HubSpot or Sheets',
    ],
    icon: 'rocket',
    href: '/p/growth-marketing/',
  },
];

export const ENGAGEMENT_PLANS: EngagementPlan[] = [
  {
    name: 'Project',
    kicker: 'One system, shipped and delivered.',
    priceRange: 'Typical projects: $2,000 – $15,000',
    priceNote: 'Fixed proposal before we start',
    desc: 'A defined fixed-scope build: one AI receptionist, automation workflow, follow-up engine, or custom website — tested, documented, and handed over completely.',
    features: [
      'Fixed scope & guaranteed transparent pricing',
      'Rapid 2–4 weeks delivery',
      'Full source code & admin ownership handover',
      'Loom video documentation & staff training',
      '30-day post-launch warranty & support',
    ],
    popular: false,
    ctaText: 'CHOOSE PROJECT',
  },
  {
    name: 'Retainer',
    kicker: 'Your dedicated AI & growth team.',
    priceRange: 'From $1,500/month',
    priceNote: "Pause or cancel with 30 days' notice",
    desc: 'Ongoing monthly builds and improvements: new automations, voice agent updates, follow-up campaigns, and tuning that keeps more jobs flowing into your calendar.',
    features: [
      'Monthly prioritized roadmap & agile sprint builds',
      'Rapid 48-hour turnarounds for core requests',
      'Continuous AI accuracy & prompt maintenance',
      'Bi-weekly strategy & performance review calls',
      'Pause, scale, or cancel anytime with 30-day notice',
    ],
    popular: true,
    ctaText: 'CHOOSE RETAINER',
  },
  {
    name: 'Partner',
    kicker: 'Embedded strategic engineering pod.',
    priceRange: 'Custom',
    priceNote: 'For ongoing growth and multiple systems',
    desc: 'A long-term technical partner working alongside your leadership team across multiple locations, trades, and automation systems.',
    features: [
      'Dedicated engineering & growth architects',
      'Quarterly in-depth technology roadmap planning',
      'Priority support & direct Slack/WhatsApp channel',
      'Custom security compliance & private cloud setup',
      'Tailored terms and flexible resource allocation',
    ],
    popular: false,
    ctaText: 'CHOOSE PARTNER',
  },
];

export const FAQS: FaqItem[] = [
  // 4 New Home-Service FAQs at the top
  {
    q: 'What happens when a customer calls after hours or for an emergency job?',
    a: 'Your AI voice receptionist answers immediately — 24/7, even at 2am or on weekends. It asks what the issue is, checks urgency (like a burst pipe or no heat), books normal jobs straight onto your calendar, and triggers an instant call or alert to your on-call technician for true emergencies.',
  },
  {
    q: 'Does this work with Jobber, Housecall Pro, or ServiceTitan?',
    a: 'Yes, where those platforms provide APIs, webhooks, or email/Zapier connections, we connect leads, job notes, and bookings directly into your workflow. We confirm the exact integration method for your account before you pay anything, and we can also sync cleanly with HubSpot, Google Sheets, Google Calendar, and Gmail.',
  },
  {
    q: 'What happens if the AI misunderstands a customer?',
    a: 'We set strict safety rules so the AI never guesses pricing, promises things you do not offer, or traps callers in a loop. If a caller sounds confused, upset, or asks something outside the script, the system politely takes a message and hands the conversation straight to a real person with a full summary.',
  },
  {
    q: 'How do you handle estimates, dispatch, and quoting?',
    a: 'The AI collects the details your team needs — address, trade issue, photos if submitted via form, and preferred time window — and scores the lead as HOT, WARM, or COLD. It can book an on-site estimate or share approved ballpark ranges you give us, while final quotes and truck dispatch stay under your team’s control.',
  },
  // Existing 8 FAQs below
  {
    q: 'Why n8n instead of Zapier or Make?',
    a: "Zapier and Make charge you per task — which sounds fine until your automations actually run at scale and you get an $800 monthly bill for simple background runs. n8n runs on your own server, so there's no per-execution cost. You also get full control: private data, custom logic, and full ownership. Most clients pay $10–$20/month for hosting and that's it.",
  },
  {
    q: 'How long does a project actually take?',
    a: "Most projects — automations, AI agents, follow-up systems, and websites — ship in 2–4 weeks from kickoff to handover. You get a clear fixed timeline before we start, not vague estimates. And every Friday you get a short video showing exactly where things are.",
  },
  {
    q: 'Do we keep ownership of everything after you build it?',
    a: "Yes — 100%. The code, workflows, prompts, and databases all go to you when we finish. You can host it yourself, modify it, or hand it to another developer anytime. We don't lock you into a platform or charge ongoing license fees for something we already built.",
  },
  {
    q: 'How do the AI voice agents actually handle phone calls?',
    a: 'They connect to your phone line using tools like ElevenLabs voice AI and telephony webhooks, listen to the caller in real time, and reply naturally — checking availability, booking appointments, answering common questions, or routing urgent calls to a human. It sounds natural and polite, not like an old phone tree.',
  },
  {
    q: 'Is our data safe when you build these systems?',
    a: "Yes. We don't feed your data into public AI training models. Credentials and API keys are stored in encrypted settings, never exposed in plain text. If you need private cloud hosting or strict compliance, we set everything up on infrastructure you own and control.",
  },
  {
    q: 'What does it actually cost to run these systems monthly?',
    a: "Usually between $15 and $80/month total for software hosting and AI usage — a small server for n8n ($10–$20) plus your OpenAI/voice minutes. We design every system to keep ongoing bills low and predictable, with no surprise agency markup.",
  },
  {
    q: 'Can you take over or fix a system someone else built?',
    a: "Yes, we do this regularly. Whether it's a Zapier setup that broke, a half-finished n8n workflow, or a website built with no documentation — we audit what's there, explain the issues in plain English, and either fix it or rebuild it cleanly.",
  },
  {
    q: 'What happens after you hand over the project?',
    a: "Every project comes with 30 days of free support. If something breaks, an app updates, or a workflow needs a small adjustment, we fix it at no extra cost. After that, you can either run it on your own or join our monthly Retainer — zero pressure.",
  },
];

// Real client testimonials added via Admin Panel (kept empty by default — never fabricate fake reviews)
export const INITIAL_TESTIMONIALS: TestimonialItem[] = [];
