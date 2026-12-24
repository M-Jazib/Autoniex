export type ProjectCategory = 'all' | 'automation' | 'agents' | 'websites' | 'marketing';

export interface PortfolioItem {
  id: string;
  title: string;
  cat: 'automation' | 'agents' | 'websites' | 'marketing';
  image: string;
  alt: string;
  blurb: string;
  built: string[];
  stack: string[];
  sample?: boolean;
  video?: string;
  client?: string;
  metrics?: string;
  liveUrl?: string;
  problem?: string;
  solution?: string;
  result?: string;
  isTemplate?: boolean;
  visualKey?: string;
}

export interface ServiceItem {
  num: string;
  title: string;
  kicker: string;
  desc: string;
  items: string[];
  icon: 'cpu' | 'bot' | 'layout' | 'rocket';
  href?: string;
}

export interface EngagementPlan {
  name: string;
  kicker: string;
  desc: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
  priceRange?: string;
  priceNote?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  business: string;
  location: string;
  rating: number;
  avatar?: string;
}

export interface CustomPage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  updatedAt: string;
}

export interface HeroContent {
  badge: string;
  headline: string;
  highlight: string;
  subheadline: string;
  guarantees: string[];
  leadResponseSpeed: string;
  targetRegion: string;
}

export interface SiteSettings {
  agencyName: string;
  contactEmail: string;
  phone: string;
  address: string;
  adminPin: string;
  calendlyUrl: string;
}
