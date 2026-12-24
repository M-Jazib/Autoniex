'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Play, ChevronLeft, ChevronRight, Pause } from 'lucide-react';
import { PortfolioItem, ProjectCategory } from '@/types';
import { useSiteContent } from '@/context/SiteContext';
import PortfolioModal from './PortfolioModal';
import BrandedProjectVisual from './BrandedProjectVisual';

function isCustomImage(url?: string): boolean {
  if (!url) return false;
  if (url.startsWith('data:image/')) return true;
  // Ignore old mismatched stock images in /images/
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

function ProjectVisual({
  project,
  compact = false,
}: {
  project: PortfolioItem;
  compact?: boolean;
}) {
  if (isCustomImage(project.image)) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={project.image}
        alt={project.alt || project.title}
        className="w-full h-full object-cover"
      />
    );
  }
  return (
    <BrandedProjectVisual
      visualKey={project.visualKey}
      title={project.title}
      client={project.client}
      metrics={project.metrics}
      compact={compact}
    />
  );
}

/* ─── Auto-rotating Featured Slide (calmer 6s pace) ─── */
function FeaturedSlider({
  projects,
  onSelect,
}: {
  projects: PortfolioItem[];
  onSelect: (p: PortfolioItem) => void;
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const featured = projects.slice(0, 6);

  function goTo(idx: number) {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 250);
  }

  function next() {
    goTo((current + 1) % featured.length);
  }
  function prev() {
    goTo((current - 1 + featured.length) % featured.length);
  }

  useEffect(() => {
    if (paused || featured.length <= 1) return;
    timerRef.current = setTimeout(() => {
      goTo((current + 1) % featured.length);
    }, 6000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current, paused, featured.length]);

  if (featured.length === 0) return null;

  const slide = featured[current];

  const catClasses: Record<string, string> = {
    automation: 'bg-cyber-teal/15 text-cyber-teal border-cyber-teal/30',
    agents: 'bg-volt/15 text-volt border-volt/40',
    websites: 'bg-surface-2 text-text border-line',
    marketing: 'bg-cyber-orange/15 text-cyber-orange border-cyber-orange/30',
    all: 'bg-surface-2 text-text-muted border-line',
  };

  return (
    <div
      className="relative rounded-3xl overflow-hidden bg-surface border border-line shadow-card mb-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-0 transition-opacity duration-300 ${
          animating ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Left: Copy */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span
              className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                catClasses[slide.cat] ?? catClasses.all
              }`}
            >
              {slide.cat}
            </span>
            {slide.client && (
              <span className="px-3 py-1 rounded-full bg-bg text-text-muted text-[11px] font-semibold border border-line">
                {slide.client}
              </span>
            )}
            {slide.video && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-volt text-volt-ink text-[10px] font-extrabold uppercase shadow-neon">
                <Play className="w-2.5 h-2.5 fill-current" /> Video
              </span>
            )}
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-text mb-3">
            {slide.title}
          </h3>
          <p className="text-sm text-text-muted leading-relaxed mb-4 line-clamp-3">
            {slide.blurb}
          </p>

          {slide.metrics && (
            <div className="inline-block self-start px-3.5 py-2 bg-volt/10 border border-volt/30 rounded-xl text-xs font-bold text-volt mb-6">
              Result: {slide.metrics}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelect(slide)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider rounded-full shadow-neon hover:bg-volt-hover transition-colors"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <Link
              href="/case-studies/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-text-muted hover:text-volt transition-colors px-2 py-2"
            >
              <span>All Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right: Branded Visual */}
        <div className="lg:col-span-5 min-h-[240px] lg:min-h-[340px] border-t lg:border-t-0 lg:border-l border-line">
          <ProjectVisual project={slide} />
        </div>
      </div>

      {/* Controls bar */}
      <div className="px-6 sm:px-10 py-3.5 border-t border-line bg-bg/60 flex items-center justify-between gap-4">
        <div className="flex gap-1.5">
          {featured.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`View featured project ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-6 bg-volt' : 'w-2 bg-text-muted/30 hover:bg-text-muted/60'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="w-8 h-8 rounded-full bg-surface border border-line text-text hover:border-volt hover:text-volt flex items-center justify-center transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="w-8 h-8 rounded-full bg-surface border border-line text-text hover:border-volt hover:text-volt flex items-center justify-center transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
            className="w-8 h-8 rounded-full bg-surface border border-line text-text hover:border-volt hover:text-volt flex items-center justify-center transition-all"
          >
            {paused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Auto-progress bar */}
      {!paused && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-line/40 z-20">
          <div key={current} className="h-full bg-volt progress-animate origin-left" />
        </div>
      )}
    </div>
  );
}

/* ─── Portfolio Card ─── */
function PortfolioCard({
  project,
  onClick,
}: {
  project: PortfolioItem;
  onClick: () => void;
}) {
  const catColors: Record<string, string> = {
    automation: 'text-cyber-teal',
    agents: 'text-volt',
    websites: 'text-text',
    marketing: 'text-cyber-orange',
    all: 'text-text-muted',
  };

  return (
    <article
      onClick={onClick}
      className="group cursor-pointer rounded-2xl bg-surface border border-line hover:border-volt/60 overflow-hidden shadow-card transition-all duration-300 hover:-translate-y-1 flex flex-col"
    >
      {/* Visual */}
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        <ProjectVisual project={project} compact />
        {project.video && (
          <div className="absolute top-2.5 right-2.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-volt text-volt-ink text-[10px] font-extrabold uppercase shadow-sm">
              <Play className="w-2.5 h-2.5 fill-current" /> Video
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        {project.client && (
          <p
            className={`text-[11px] font-bold uppercase tracking-wider mb-1.5 ${
              catColors[project.cat] ?? 'text-text-muted'
            }`}
          >
            {project.client}
          </p>
        )}
        <h3 className="font-display font-bold text-base sm:text-lg text-text group-hover:text-volt transition-colors mb-2">
          {project.title}
        </h3>
        <p className="text-xs text-text-muted line-clamp-2 leading-relaxed mb-3 flex-1">
          {project.blurb}
        </p>

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-line/60">
          {project.stack.slice(0, 3).map((st, i) => (
            <span
              key={i}
              className="text-[10px] font-semibold text-text-muted bg-bg px-2 py-0.5 rounded border border-line"
            >
              {st}
            </span>
          ))}
          {project.stack.length > 3 && (
            <span className="text-[10px] font-semibold text-volt px-1 py-0.5">
              +{project.stack.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 flex items-center justify-between text-xs font-bold text-volt">
        <span>View Case Study</span>
        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </div>
    </article>
  );
}

/* ─── Main Portfolio Section ─── */
export default function Portfolio() {
  const { portfolio } = useSiteContent();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const categories: { label: string; value: ProjectCategory }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Automation', value: 'automation' },
    { label: 'AI Agents', value: 'agents' },
    { label: 'Websites', value: 'websites' },
    { label: 'Follow-Up & Growth', value: 'marketing' },
  ];

  const filteredProjects = portfolio.filter((p) =>
    activeCategory === 'all' ? true : p.cat === activeCategory
  );

  return (
    <section id="work" className="py-20 sm:py-24 bg-bg-soft/60 border-y border-line relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-volt font-display font-bold text-xs uppercase tracking-widest mb-3">
              <span>02 · Proof of Work</span>
              <div className="w-12 h-0.5 bg-volt/50" />
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-text leading-tight">
              Selected Systems Shipped &amp; Deployed
            </h2>
            <p className="mt-3 text-base text-text-muted">
              Real automation workflows, voice agents, and lead systems shipped for businesses in the USA, UK, and Canada.
            </p>
          </div>
          <Link
            href="/case-studies/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface border border-line hover:border-volt text-xs font-display font-bold uppercase tracking-wider text-text hover:text-volt transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <span>Open Full Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Featured Slideshow */}
        <FeaturedSlider projects={portfolio} onSelect={setSelectedProject} />

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2 pb-2 mb-8"
          role="tablist"
        >
          {categories.map((tab) => {
            const isActive = activeCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveCategory(tab.value)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold font-display uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'bg-volt text-volt-ink shadow-neon'
                    : 'bg-surface text-text-muted hover:text-text border border-line hover:border-volt/40'
                }`}
                role="tab"
                aria-selected={isActive}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Grid Cards */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
            <p className="text-sm text-text-muted mb-3">
              No projects listed under this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="text-xs font-bold text-volt underline"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <PortfolioModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
