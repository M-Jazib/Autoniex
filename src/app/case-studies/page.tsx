import React from 'react';
import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudiesClient from '@/components/CaseStudiesClient';

export const metadata: Metadata = {
  title: 'Case Studies — Autoniex | AI Automation Results',
  description:
    'See how Autoniex builds AI receptionists, n8n workflows, CRM automations, and follow-up systems — plus our home-service case study template.',
  alternates: {
    canonical: 'https://autoniex.com/case-studies/',
  },
  openGraph: {
    title: 'Case Studies — Autoniex | AI Automation Results',
    description:
      'Detailed breakdown of six shipped automation and AI projects plus a home-service template.',
    url: 'https://autoniex.com/case-studies/',
  },
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-bg text-text flex flex-col justify-between">
      <Navbar />
      <div className="pt-32 pb-24 flex-1">
        <CaseStudiesClient />
      </div>
      <Footer />
    </main>
  );
}
