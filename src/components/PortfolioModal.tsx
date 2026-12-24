'use client';

import React from 'react';
import Link from 'next/link';
import { X, CheckCircle, Layers, ArrowRight } from 'lucide-react';
import { PortfolioItem } from '@/types';
import BrandedProjectVisual from './BrandedProjectVisual';

interface PortfolioModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
}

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

export default function PortfolioModal({ project, onClose }: PortfolioModalProps) {
  if (!project) return null;

  const getYouTubeEmbedUrl = (url?: string) => {
    if (!url) return null;
    const match = url.match(
      /(?:youtube\.com\/(?:watch\?[^#\s]*v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=0` : null;
  };

  const embedUrl = getYouTubeEmbedUrl(project.video);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-modal-title"
        className="relative w-full max-w-4xl bg-surface border border-line rounded-3xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-bg border border-line text-text hover:text-volt hover:border-volt flex items-center justify-center transition-colors"
          aria-label="Close case study"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto flex-1 p-6 sm:p-10 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-3 pr-12">
              <span className="px-3 py-1 rounded-full bg-volt/10 text-volt text-xs font-bold uppercase tracking-wider border border-volt/25">
                {project.cat}
              </span>
              {project.client && (
                <span className="text-xs font-semibold text-text-muted">
                  Client: {project.client}
                </span>
              )}
            </div>
            <h3 id="case-study-modal-title" className="font-display font-bold text-2xl sm:text-3xl text-text">
              {project.title}
            </h3>
            {project.metrics && (
              <p className="mt-2 text-sm sm:text-base font-semibold text-cyber-teal">
                Key Result: {project.metrics}
              </p>
            )}
          </div>

          {/* Media Section: YouTube embed, custom uploaded image, or clean branded visual */}
          {embedUrl ? (
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-line bg-black">
              <iframe
                src={embedUrl}
                title={project.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : isCustomImage(project.image) ? (
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-line bg-surface-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.alt || project.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="relative w-full aspect-[16/9] max-h-[280px] rounded-2xl overflow-hidden border border-line bg-surface-2">
              <BrandedProjectVisual
                visualKey={project.visualKey}
                title={project.title}
                client={project.client}
                metrics={project.metrics}
              />
            </div>
          )}

          {/* Narrative blocks if present */}
          {(project.problem || project.solution || project.result) ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.problem && (
                <div className="p-4 rounded-2xl bg-bg border border-line">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-cyber-orange mb-1.5">
                    Problem
                  </h4>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    {project.problem}
                  </p>
                </div>
              )}
              {project.solution && (
                <div className="p-4 rounded-2xl bg-bg border border-line">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-volt mb-1.5">
                    What We Built
                  </h4>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              )}
              {project.result && (
                <div className="p-4 rounded-2xl bg-bg border border-volt/30">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-cyber-teal mb-1.5">
                    Result
                  </h4>
                  <p className="text-xs sm:text-sm text-text leading-relaxed font-medium">
                    {project.result}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-text-faint mb-2">
                Executive Summary
              </h4>
              <p className="text-sm sm:text-base text-text leading-relaxed">
                {project.blurb}
              </p>
            </div>
          )}

          {/* Deliverables & Tech Stack */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-line">
            <div>
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-volt mb-3">
                <CheckCircle className="w-4 h-4" />
                <span>What We Built</span>
              </h4>
              <ul className="space-y-2.5">
                {project.built.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-text font-medium">
                    <span className="text-volt font-bold">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyber-teal mb-3">
                <Layers className="w-4 h-4" />
                <span>Tech Stack</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg border border-line bg-bg text-xs font-semibold text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-neon hover:bg-volt-hover transition-colors"
              >
                <span>Build Something Similar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/case-studies/"
                onClick={onClose}
                className="text-xs font-bold text-volt hover:underline"
              >
                View All Case Studies →
              </Link>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-semibold text-text-muted hover:text-text"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
