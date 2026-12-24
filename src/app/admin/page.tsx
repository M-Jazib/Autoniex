'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Check,
  Save,
  Eye,
  FileText,
  Briefcase,
  HelpCircle,
  Layout,
  Settings,
  Video,
  ExternalLink,
  Layers,
  Sparkles,
  Star,
  MessageSquareQuote,
  Sun,
  Moon,
  Calendar,
} from 'lucide-react';
import { useSiteContent } from '@/context/SiteContext';
import { useTheme } from '@/context/ThemeContext';
import { PortfolioItem, CustomPage, TestimonialItem } from '@/types';
import BrandedProjectVisual from '@/components/BrandedProjectVisual';

const VISUAL_KEY_OPTIONS = [
  { label: 'Auto / Generic Branded Card', value: '' },
  { label: 'Gmail → HubSpot CRM Sync', value: 'apex' },
  { label: 'AI Voice Receptionist (24/7)', value: 'beacon' },
  { label: 'AI Support Queue (80%+)', value: 'novacart' },
  { label: 'HOT / WARM / COLD Lead Scoring', value: 'crestview' },
  { label: 'Follow-Up Recovery', value: 'venturescale' },
  { label: 'Company Knowledge Base', value: 'meridian' },
  { label: 'Home-Service Template', value: 'home-service-template' },
];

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

export default function AdminPage() {
  const {
    portfolio,
    hero,
    services,
    plans,
    faqs,
    testimonials,
    customPages,
    settings,
    addProject,
    updateProject,
    deleteProject,
    updateHero,
    updateServices,
    updatePlans,
    updateFaqs,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    addCustomPage,
    updateCustomPage,
    deleteCustomPage,
    updateSettings,
    resetToDefaults,
    exportDataJSON,
    importDataJSON,
  } = useSiteContent();

  const { theme, toggleTheme } = useTheme();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [enteredPin, setEnteredPin] = useState('');
  const [pinError, setPinError] = useState('');

  // Active Tab
  const [activeTab, setActiveTab] = useState<string>('projects');
  const [toastMsg, setToastMsg] = useState('');

  // Edit Project Modal State
  const [editingProject, setEditingProject] = useState<PortfolioItem | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  // Edit Testimonial Modal State
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);

  // Edit Custom Page Modal State
  const [editingPage, setEditingPage] = useState<CustomPage | null>(null);
  const [isPageModalOpen, setIsPageModalOpen] = useState(false);

  useEffect(() => {
    const sessionAuth = sessionStorage.getItem('autoniex_admin_auth');
    if (sessionAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredPin === settings.adminPin) {
      setIsAuthenticated(true);
      sessionStorage.setItem('autoniex_admin_auth', 'true');
      setPinError('');
    } else {
      setPinError('Incorrect password. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('autoniex_admin_auth');
  };

  // --- Project Modal Handlers ---
  const handleOpenAddProject = () => {
    setEditingProject({
      id: `proj-${Date.now()}`,
      title: '',
      cat: 'automation',
      image: '',
      visualKey: 'apex',
      alt: '',
      blurb: '',
      problem: '',
      solution: '',
      result: '',
      built: ['Lead qualification & scoring', 'Automated instant follow-ups', 'Real-time pipeline sync'],
      stack: ['n8n', 'OpenAI', 'Google Calendar'],
      sample: false,
      video: '',
      client: '',
      metrics: '',
    });
    setIsProjectModalOpen(true);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    const exists = portfolio.find((p) => p.id === editingProject.id);
    if (exists) {
      updateProject(editingProject.id, editingProject);
      showToast('Project updated successfully.');
    } else {
      addProject(editingProject);
      showToast('New project added to portfolio.');
    }
    setIsProjectModalOpen(false);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingProject) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProject({ ...editingProject, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Testimonial Modal Handlers ---
  const handleOpenAddTestimonial = () => {
    setEditingTestimonial({
      id: `test-${Date.now()}`,
      quote: '',
      name: '',
      business: '',
      location: '',
      rating: 5,
      avatar: '',
    });
    setIsTestimonialModalOpen(true);
  };

  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;

    const exists = testimonials.find((t) => t.id === editingTestimonial.id);
    if (exists) {
      updateTestimonial(editingTestimonial.id, editingTestimonial);
      showToast('Testimonial updated.');
    } else {
      addTestimonial(editingTestimonial);
      showToast('New testimonial published to homepage.');
    }
    setIsTestimonialModalOpen(false);
  };

  const handleTestimonialAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingTestimonial) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingTestimonial({ ...editingTestimonial, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Custom Page Handlers ---
  const handleOpenAddPage = () => {
    setEditingPage({
      id: `page-${Date.now()}`,
      slug: '',
      title: '',
      subtitle: '',
      content: 'Write your custom page content here...',
      updatedAt: new Date().toISOString(),
    });
    setIsPageModalOpen(true);
  };

  const handleSavePage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage) return;
    const cleanSlug = editingPage.slug.toLowerCase().trim().replace(/[^a-z0-9-_]/g, '-');
    const pageToSave = { ...editingPage, slug: cleanSlug, updatedAt: new Date().toISOString() };

    const exists = customPages.find((p) => p.id === pageToSave.id);
    if (exists) {
      updateCustomPage(pageToSave.id, pageToSave);
      showToast('Custom page updated successfully.');
    } else {
      addCustomPage(pageToSave);
      showToast('New custom page created.');
    }
    setIsPageModalOpen(false);
  };

  // Login Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl bg-surface border border-line p-8 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-volt/10 blur-[60px] pointer-events-none" />

          <div className="flex justify-end mb-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-line bg-bg text-text-muted hover:text-volt hover:border-volt transition-colors"
              aria-label="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-cyber-orange" />}
            </button>
          </div>

          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-line flex items-center justify-center text-volt shadow-neon mb-4">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="font-display font-bold text-2xl text-text">
              Autoniex CMS Portal
            </h1>
            <p className="text-xs text-text-muted mt-1.5">
              Enter your admin password to manage projects, testimonials, copy, pricing, and settings.
            </p>
          </div>

          {pinError && (
            <div className="p-3 mb-5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold text-center">
              {pinError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-pin" className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                Access Password / PIN
              </label>
              <input
                id="admin-pin"
                type="password"
                required
                placeholder="Enter admin password"
                value={enteredPin}
                onChange={(e) => setEnteredPin(e.target.value)}
                className="w-full bg-bg border border-line rounded-xl px-4 py-3.5 text-sm text-text focus:outline-none focus:border-volt transition-colors text-center font-mono tracking-widest"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider shadow-neon hover:bg-volt-hover transition-colors"
            >
              Sign In to CMS
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-line text-xs text-text-faint">
            <Link href="/" className="hover:text-volt transition-colors inline-flex items-center gap-1">
              ← Return to public website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navTabs = [
    { id: 'projects', label: 'Projects & Cases', icon: Briefcase, count: portfolio.length },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, count: testimonials.length },
    { id: 'hero', label: 'Hero & Headlines', icon: Sparkles },
    { id: 'services', label: 'Services', icon: Layers, count: services.length },
    { id: 'plans', label: 'Pricing Plans', icon: FileText, count: plans.length },
    { id: 'faqs', label: 'FAQ Manager', icon: HelpCircle, count: faqs.length },
    { id: 'pages', label: 'Custom Pages', icon: Layout, count: customPages.length },
    { id: 'settings', label: 'Settings & Backup', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col md:flex-row">
      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-volt text-volt-ink font-display font-bold text-xs shadow-neon-lg flex items-center gap-2"
        >
          <Check className="w-4 h-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-surface border-b md:border-b-0 md:border-r border-line p-5 md:p-6 flex flex-col justify-between flex-shrink-0">
        <div>
          <div className="flex items-center justify-between gap-3 pb-5 border-b border-line mb-5">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-line bg-bg">
                <Image src="/logo.webp" alt="Autoniex" fill className="object-cover" />
              </div>
              <div>
                <span className="font-display font-bold text-sm tracking-wider text-text">
                  AUTONIEX
                </span>
                <span className="block text-[10px] text-volt font-bold uppercase tracking-wider">
                  CMS Dashboard
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-line bg-bg text-text-muted hover:text-volt hover:border-volt transition-colors"
              aria-label="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-cyber-orange" />}
            </button>
          </div>

          <nav className="flex md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3.5 py-2.5 md:py-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-volt text-volt-ink shadow-neon font-display'
                      : 'text-text-muted hover:text-text hover:bg-surface-2'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                        isActive ? 'bg-volt-ink/20 text-volt-ink' : 'bg-bg text-text-muted'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden md:block pt-6 border-t border-line space-y-2 mt-6">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold text-text-muted hover:text-volt hover:bg-surface-2 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>View Live Website</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="/case-studies/"
            target="_blank"
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold text-text-muted hover:text-volt hover:bg-surface-2 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>Case Studies Page</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 overflow-y-auto max-w-6xl w-full">
        {/* Local browser storage notice */}
        <div className="mb-6 p-3.5 rounded-2xl bg-surface border border-line text-xs text-text-muted flex flex-wrap items-center justify-between gap-3">
          <span>
            Changes save instantly to <strong className="text-text">this browser&apos;s storage</strong>. Export a JSON backup from Settings before clearing browser data.
          </span>
          <div className="flex items-center gap-3 md:hidden">
            <Link href="/" target="_blank" className="font-bold text-volt hover:underline">
              View Site
            </Link>
            <button type="button" onClick={handleLogout} className="font-bold text-red-400">
              Logout
            </button>
          </div>
        </div>

        {/* TAB 1: PROJECTS & CASE STUDIES */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
              <div>
                <h2 className="font-display font-bold text-2xl text-text">
                  Projects &amp; Case Studies
                </h2>
                <p className="text-xs sm:text-sm text-text-muted">
                  Edit portfolio cards, full Problem / Solution / Result narratives, branded visuals, or YouTube video links.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenAddProject}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider shadow-neon hover:bg-volt-hover transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolio.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-2xl bg-surface border border-line p-5 flex flex-col justify-between shadow-card hover:border-volt/50 transition-all"
                >
                  <div>
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-surface-2 mb-4 border border-line">
                      {isCustomImage(proj.image) ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <BrandedProjectVisual
                          visualKey={proj.visualKey}
                          title={proj.title}
                          client={proj.client}
                          metrics={proj.metrics}
                          compact
                        />
                      )}
                      {proj.video && (
                        <span className="absolute top-2 right-2 p-1 rounded-full bg-volt text-volt-ink shadow">
                          <Video className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-volt/10 text-volt text-[10px] font-bold uppercase border border-volt/25">
                        {proj.cat}
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-base sm:text-lg text-text mb-1">
                      {proj.title}
                    </h4>
                    <p className="text-[11px] text-text-faint font-semibold mb-2">
                      {proj.client || 'No client label'}
                    </p>
                    <p className="text-xs text-text-muted line-clamp-2 mb-3">
                      {proj.blurb}
                    </p>

                    {proj.video && (
                      <p className="text-[11px] text-volt flex items-center gap-1 font-mono truncate mb-2">
                        <Video className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{proj.video}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-line flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject({ ...proj });
                        setIsProjectModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-volt hover:underline"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Project</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete "${proj.title}"?`)) {
                          deleteProject(proj.id);
                          showToast('Project deleted.');
                        }
                      }}
                      className="p-2 rounded-lg text-text-faint hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      title="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: TESTIMONIALS MANAGER */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
              <div>
                <h2 className="font-display font-bold text-2xl text-text">
                  Client Testimonials
                </h2>
                <p className="text-xs sm:text-sm text-text-muted">
                  Add real client reviews here. When empty, the homepage automatically showcases your top 3 case-study outcomes instead.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenAddTestimonial}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider shadow-neon hover:bg-volt-hover transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Testimonial</span>
              </button>
            </div>

            {testimonials.length === 0 ? (
              <div className="rounded-3xl bg-surface border border-line p-10 text-center space-y-4">
                <MessageSquareQuote className="w-10 h-10 text-volt mx-auto" />
                <h3 className="font-display font-bold text-lg text-text">
                  No client testimonials added yet
                </h3>
                <p className="text-xs sm:text-sm text-text-muted max-w-md mx-auto">
                  The homepage currently displays 3 clean Featured Results cards from your case studies. As soon as you add a real client testimonial, it will switch to &ldquo;What Clients Say&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={handleOpenAddTestimonial}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase shadow-neon"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add First Real Review</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-surface border border-line p-6 flex flex-col justify-between shadow-card"
                  >
                    <div>
                      <div className="flex items-center gap-1 mb-3">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`w-4 h-4 ${
                              n <= (item.rating || 5) ? 'text-volt fill-volt' : 'text-line'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm text-text leading-relaxed mb-4">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-3 mb-4">
                        {item.avatar && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={item.avatar}
                            alt={item.name}
                            className="w-9 h-9 rounded-full object-cover border border-line"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-display font-bold text-sm text-text truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-text-muted truncate">
                            {[item.business, item.location].filter(Boolean).join(' · ')}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-line flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTestimonial({ ...item });
                          setIsTestimonialModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-volt hover:underline"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Delete testimonial from "${item.name}"?`)) {
                            deleteTestimonial(item.id);
                            showToast('Testimonial deleted.');
                          }
                        }}
                        className="p-2 rounded-lg text-text-faint hover:text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: HERO & HEADLINES */}
        {activeTab === 'hero' && (
          <div className="space-y-6">
            <div className="pb-6 border-b border-line">
              <h2 className="font-display font-bold text-2xl text-text">
                Hero Section &amp; Headlines
              </h2>
              <p className="text-xs sm:text-sm text-text-muted">
                Customize the top badge, main headline, and value badges shown to USA, UK &amp; Canada home-service owners.
              </p>
            </div>

            <div className="rounded-3xl bg-surface border border-line p-6 sm:p-8 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                  Top Audience Badge
                </label>
                <input
                  type="text"
                  value={hero.badge}
                  onChange={(e) => updateHero({ badge: e.target.value })}
                  className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                    Headline (First Part)
                  </label>
                  <input
                    type="text"
                    value={hero.headline}
                    onChange={(e) => updateHero({ headline: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-volt mb-2">
                    Headline Highlight (Accent Part)
                  </label>
                  <input
                    type="text"
                    value={hero.highlight}
                    onChange={(e) => updateHero({ highlight: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                  Subheadline
                </label>
                <textarea
                  rows={3}
                  value={hero.subheadline}
                  onChange={(e) => updateHero({ subheadline: e.target.value })}
                  className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                    Lead Response Speed Stat
                  </label>
                  <input
                    type="text"
                    value={hero.leadResponseSpeed}
                    onChange={(e) => updateHero({ leadResponseSpeed: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                    Target Region Badge
                  </label>
                  <input
                    type="text"
                    value={hero.targetRegion}
                    onChange={(e) => updateHero({ targetRegion: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                  Value Guarantee Badges (Comma Separated)
                </label>
                <input
                  type="text"
                  value={hero.guarantees.join(', ')}
                  onChange={(e) =>
                    updateHero({
                      guarantees: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => showToast('Hero content saved.')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider shadow-neon"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Hero Content</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SERVICES */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="pb-6 border-b border-line">
              <h2 className="font-display font-bold text-2xl text-text">
                Services &amp; Capabilities ({services.length})
              </h2>
              <p className="text-xs sm:text-sm text-text-muted">
                Edit service titles, kickers, descriptions, and deliverables.
              </p>
            </div>

            <div className="space-y-6">
              {services.map((svc, idx) => (
                <div key={svc.num} className="rounded-2xl bg-surface border border-line p-6 space-y-4">
                  <span className="font-display font-extrabold text-xl text-volt block">
                    Service {svc.num}
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-text-muted mb-1">Title</label>
                      <input
                        type="text"
                        value={svc.title}
                        onChange={(e) => {
                          const updated = [...services];
                          updated[idx] = { ...svc, title: e.target.value };
                          updateServices(updated);
                        }}
                        className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-text-muted mb-1">Kicker</label>
                      <input
                        type="text"
                        value={svc.kicker}
                        onChange={(e) => {
                          const updated = [...services];
                          updated[idx] = { ...svc, kicker: e.target.value };
                          updateServices(updated);
                        }}
                        className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-muted mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={svc.desc}
                      onChange={(e) => {
                        const updated = [...services];
                        updated[idx] = { ...svc, desc: e.target.value };
                        updateServices(updated);
                      }}
                      className="w-full bg-bg border border-line rounded-xl px-4 py-2 text-sm text-text focus:outline-none focus:border-volt resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-muted mb-1">
                      Deliverables (One per line)
                    </label>
                    <textarea
                      rows={4}
                      value={svc.items.join('\n')}
                      onChange={(e) => {
                        const updated = [...services];
                        updated[idx] = {
                          ...svc,
                          items: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                        };
                        updateServices(updated);
                      }}
                      className="w-full bg-bg border border-line rounded-xl px-4 py-2 text-sm text-text focus:outline-none focus:border-volt resize-none font-mono text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => showToast('Services saved.')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider shadow-neon"
              >
                <Save className="w-4 h-4" />
                <span>Save All Services</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: PRICING PLANS */}
        {activeTab === 'plans' && (
          <div className="space-y-6">
            <div className="pb-6 border-b border-line">
              <h2 className="font-display font-bold text-2xl text-text">
                Engagement Models &amp; Pricing
              </h2>
              <p className="text-xs sm:text-sm text-text-muted">
                Edit starting prices, button labels, descriptions, and features for Project, Retainer, and Partner.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {plans.map((plan, idx) => (
                <div key={plan.name} className="rounded-2xl bg-surface border border-line p-6 space-y-3.5">
                  <h4 className="font-display font-bold text-lg text-volt">{plan.name}</h4>

                  <div>
                    <label className="block text-xs font-bold text-text-muted mb-1">Kicker</label>
                    <input
                      type="text"
                      value={plan.kicker}
                      onChange={(e) => {
                        const updated = [...plans];
                        updated[idx] = { ...plan, kicker: e.target.value };
                        updatePlans(updated);
                      }}
                      className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs text-text focus:outline-none focus:border-volt"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-muted mb-1">Starting Price Line</label>
                    <input
                      type="text"
                      placeholder="e.g. From $1,500/month"
                      value={plan.priceRange || ''}
                      onChange={(e) => {
                        const updated = [...plans];
                        updated[idx] = { ...plan, priceRange: e.target.value };
                        updatePlans(updated);
                      }}
                      className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs font-semibold text-text focus:outline-none focus:border-volt"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-muted mb-1">Price Note</label>
                    <input
                      type="text"
                      placeholder="e.g. Fixed proposal before we start"
                      value={plan.priceNote || ''}
                      onChange={(e) => {
                        const updated = [...plans];
                        updated[idx] = { ...plan, priceNote: e.target.value };
                        updatePlans(updated);
                      }}
                      className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs text-text focus:outline-none focus:border-volt"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-muted mb-1">Button Text</label>
                    <input
                      type="text"
                      value={plan.ctaText}
                      onChange={(e) => {
                        const updated = [...plans];
                        updated[idx] = { ...plan, ctaText: e.target.value };
                        updatePlans(updated);
                      }}
                      className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs font-bold uppercase text-text focus:outline-none focus:border-volt"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-muted mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={plan.desc}
                      onChange={(e) => {
                        const updated = [...plans];
                        updated[idx] = { ...plan, desc: e.target.value };
                        updatePlans(updated);
                      }}
                      className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs text-text focus:outline-none focus:border-volt resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-muted mb-1">
                      Features (One per line)
                    </label>
                    <textarea
                      rows={5}
                      value={plan.features.join('\n')}
                      onChange={(e) => {
                        const updated = [...plans];
                        updated[idx] = {
                          ...plan,
                          features: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                        };
                        updatePlans(updated);
                      }}
                      className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs text-text focus:outline-none focus:border-volt resize-none font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => showToast('Pricing plans saved.')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider shadow-neon"
              >
                <Save className="w-4 h-4" />
                <span>Save All Plans</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 6: FAQ MANAGER */}
        {activeTab === 'faqs' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
              <div>
                <h2 className="font-display font-bold text-2xl text-text">
                  FAQ Manager ({faqs.length})
                </h2>
                <p className="text-xs sm:text-sm text-text-muted">
                  Add, edit, or delete questions and answers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const updated = [{ q: 'New question', a: 'Write your plain-English answer here.' }, ...faqs];
                  updateFaqs(updated);
                  showToast('New FAQ added.');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase shadow-neon"
              >
                <Plus className="w-4 h-4" />
                <span>Add Question</span>
              </button>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl bg-surface border border-line p-5 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = [...faqs];
                        updated[idx] = { ...faq, q: e.target.value };
                        updateFaqs(updated);
                      }}
                      className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm font-semibold text-text focus:outline-none focus:border-volt"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const updated = faqs.filter((_, i) => i !== idx);
                        updateFaqs(updated);
                        showToast('FAQ deleted.');
                      }}
                      className="p-2 text-text-faint hover:text-red-400"
                      title="Delete FAQ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <textarea
                    rows={3}
                    value={faq.a}
                    onChange={(e) => {
                      const updated = [...faqs];
                      updated[idx] = { ...faq, a: e.target.value };
                      updateFaqs(updated);
                    }}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-xs sm:text-sm text-text-muted focus:outline-none focus:border-volt resize-none"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: CUSTOM PAGES */}
        {activeTab === 'pages' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
              <div>
                <h2 className="font-display font-bold text-2xl text-text">
                  Custom Pages ({customPages.length})
                </h2>
                <p className="text-xs sm:text-sm text-text-muted">
                  Manage About, Privacy Policy, and all 4 service pages under /p/[slug]/.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenAddPage}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase shadow-neon"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Page</span>
              </button>
            </div>

            <div className="space-y-4">
              {customPages.map((page) => (
                <div key={page.id} className="rounded-2xl bg-surface border border-line p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h4 className="font-display font-bold text-base sm:text-lg text-text">{page.title}</h4>
                      <span className="font-mono text-xs text-volt bg-volt/10 px-2 py-0.5 rounded">
                        /p/{page.slug}/
                      </span>
                    </div>
                    <p className="text-xs text-text-muted">{page.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Link
                      href={`/p/${page.slug}/`}
                      target="_blank"
                      className="p-2 text-text-muted hover:text-volt"
                      title="Preview page"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPage({ ...page });
                        setIsPageModalOpen(true);
                      }}
                      className="p-2 text-text-muted hover:text-volt"
                      title="Edit page"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Delete page "${page.title}"?`)) {
                          deleteCustomPage(page.id);
                          showToast('Page deleted.');
                        }
                      }}
                      className="p-2 text-text-faint hover:text-red-400"
                      title="Delete page"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: SETTINGS & BACKUP */}
        {activeTab === 'settings' && (
          <div className="space-y-8">
            <div className="pb-6 border-b border-line">
              <h2 className="font-display font-bold text-2xl text-text">
                Agency Settings &amp; Data Backup
              </h2>
              <p className="text-xs sm:text-sm text-text-muted">
                Update contact details, booking calendar link, admin PIN, and export/import JSON backups.
              </p>
            </div>

            <div className="rounded-3xl bg-surface border border-line p-6 sm:p-8 space-y-5">
              <h3 className="font-display font-bold text-lg text-text">
                Agency Contact &amp; Booking
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-text-muted mb-1.5">
                    Official Agency Email
                  </label>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) => updateSettings({ contactEmail: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-muted mb-1.5">
                    Direct Business Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) => updateSettings({ phone: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted mb-1.5">
                  Operating Hubs / Address
                </label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => updateSettings({ address: e.target.value })}
                  className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                />
              </div>

              <div className="p-4 rounded-2xl bg-bg border border-line space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-bold text-volt">
                  <Calendar className="w-4 h-4" />
                  <span>Calendly / Cal.com Booking Link (Optional)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://calendly.com/your-name/scoping-call"
                  value={settings.calendlyUrl || ''}
                  onChange={(e) => updateSettings({ calendlyUrl: e.target.value })}
                  className="w-full bg-surface border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt"
                />
                <p className="text-[11px] text-text-muted">
                  Leave empty to keep CTA buttons saying &ldquo;Send Your Brief&rdquo; (scrolling to the contact form). Paste a valid booking URL to switch them to &ldquo;Schedule Scoping Call&rdquo; opening in a new tab.
                </p>
              </div>

              <div className="pt-2">
                <label className="block text-xs font-bold text-volt mb-1.5">
                  Admin Access Password / PIN
                </label>
                <input
                  type="text"
                  value={settings.adminPin}
                  onChange={(e) => updateSettings({ adminPin: e.target.value })}
                  className="w-full max-w-sm bg-bg border border-line rounded-xl px-4 py-3 text-sm font-mono text-text focus:outline-none focus:border-volt"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => showToast('Settings saved.')}
                  className="px-6 py-3 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase shadow-neon"
                >
                  Save Settings
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-surface border border-line p-6 sm:p-8 space-y-6">
              <h3 className="font-display font-bold text-lg text-text">
                Data Backup &amp; Restore
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Export all website content (projects, testimonials, hero copy, services, plans, FAQs, pages, settings) as JSON, or restore from a previous backup.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const data = exportDataJSON();
                    const blob = new Blob([data], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `autoniex-cms-backup-${Date.now()}.json`;
                    a.click();
                    showToast('Backup downloaded.');
                  }}
                  className="px-5 py-3 rounded-full bg-surface-2 border border-line hover:border-volt text-text font-display font-bold text-xs uppercase"
                >
                  Export Data Backup (JSON)
                </button>

                <label className="cursor-pointer px-5 py-3 rounded-full bg-surface-2 border border-line hover:border-volt text-text font-display font-bold text-xs uppercase">
                  <span>Import Data Backup</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          const content = event.target?.result as string;
                          if (content && importDataJSON(content)) {
                            showToast('Backup restored.');
                          } else {
                            alert('Invalid JSON file format.');
                          }
                        };
                        reader.readAsText(file);
                      }
                    }}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Reset all CMS data back to default site content?')) {
                      resetToDefaults();
                      showToast('Reset to defaults.');
                    }
                  }}
                  className="px-5 py-3 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-bold uppercase sm:ml-auto"
                >
                  Reset to Defaults
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL: ADD / EDIT PROJECT */}
      {isProjectModalOpen && editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsProjectModalOpen(false)} />

          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-3xl bg-surface border border-line rounded-3xl shadow-2xl p-6 sm:p-8 z-10 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-line mb-6">
              <h3 className="font-display font-bold text-xl text-text">
                {portfolio.find((p) => p.id === editingProject.id) ? 'Edit Project' : 'Add New Project'}
              </h3>
              <button
                type="button"
                onClick={() => setIsProjectModalOpen(false)}
                className="text-text-muted hover:text-text p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-5">
              {/* Visual / Image Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                  Card Visual / Screenshot
                </label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-4 rounded-2xl bg-bg border border-line">
                  <div className="relative w-full sm:w-48 aspect-[16/10] rounded-xl overflow-hidden bg-surface-2 border border-line flex-shrink-0">
                    {isCustomImage(editingProject.image) ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={editingProject.image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <BrandedProjectVisual
                        visualKey={editingProject.visualKey}
                        title={editingProject.title}
                        client={editingProject.client}
                        metrics={editingProject.metrics}
                        compact
                      />
                    )}
                  </div>

                  <div className="space-y-3 w-full">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <label className="cursor-pointer px-4 py-2 rounded-xl bg-volt text-volt-ink font-display font-bold text-xs uppercase shadow-sm">
                        <span>Upload Screenshot</span>
                        <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
                      </label>
                      {editingProject.image && (
                        <button
                          type="button"
                          onClick={() => setEditingProject({ ...editingProject, image: '' })}
                          className="px-3 py-2 rounded-xl bg-surface border border-line text-[11px] font-bold text-text-muted hover:text-text"
                        >
                          Use Branded Mockup
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-text-muted mb-1">
                        Branded Mockup Style (shown when no custom screenshot is uploaded)
                      </label>
                      <select
                        value={editingProject.visualKey || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, visualKey: e.target.value })}
                        className="w-full bg-surface border border-line rounded-xl px-3 py-2 text-xs text-text focus:outline-none focus:border-volt"
                      >
                        {VISUAL_KEY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* YouTube Video URL */}
              <div className="p-4 rounded-2xl bg-bg border border-line space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-volt flex items-center gap-1.5">
                    <Video className="w-4 h-4" />
                    <span>YouTube Video URL (Optional)</span>
                  </label>
                  <span className="text-[10px] text-text-faint">Watch link, Shorts or Embed</span>
                </div>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={editingProject.video || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, video: e.target.value })}
                  className="w-full bg-surface border border-line rounded-xl px-4 py-2.5 text-xs text-text focus:outline-none focus:border-volt"
                />
              </div>

              {/* Title & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">Title *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">Category</label>
                  <select
                    value={editingProject.cat}
                    onChange={(e) => setEditingProject({ ...editingProject, cat: e.target.value as PortfolioItem['cat'] })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                  >
                    <option value="automation">Automation System</option>
                    <option value="agents">AI Agent</option>
                    <option value="websites">Website / Web App</option>
                    <option value="marketing">Follow-Up &amp; Growth</option>
                  </select>
                </div>
              </div>

              {/* Client & Metric */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">Client &amp; City</label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Growth Partners (London, UK)"
                    value={editingProject.client || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">Key Metric / Result</label>
                  <input
                    type="text"
                    placeholder="e.g. 80%+ support deflection (routine tickets)"
                    value={editingProject.metrics || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, metrics: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">Short Summary</label>
                <textarea
                  rows={2}
                  value={editingProject.blurb}
                  onChange={(e) => setEditingProject({ ...editingProject, blurb: e.target.value })}
                  className="w-full bg-bg border border-line rounded-xl px-4 py-2 text-sm text-text focus:outline-none focus:border-volt resize-none"
                />
              </div>

              {/* Problem / Solution / Result (shown on /case-studies/ and modal) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-cyber-orange mb-1">Problem</label>
                  <textarea
                    rows={3}
                    value={editingProject.problem || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, problem: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs text-text focus:outline-none focus:border-volt resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-volt mb-1">What Autoniex Built</label>
                  <textarea
                    rows={3}
                    value={editingProject.solution || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs text-text focus:outline-none focus:border-volt resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-cyber-teal mb-1">Result</label>
                  <textarea
                    rows={3}
                    value={editingProject.result || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, result: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs text-text focus:outline-none focus:border-volt resize-none"
                  />
                </div>
              </div>

              {/* Deliverables & Stack */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">Deliverables (One per line)</label>
                  <textarea
                    rows={4}
                    value={editingProject.built.join('\n')}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        built: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs font-mono text-text focus:outline-none focus:border-volt resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">Tech Stack (Comma separated)</label>
                  <textarea
                    rows={4}
                    value={editingProject.stack.join(', ')}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        stack: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    className="w-full bg-bg border border-line rounded-xl px-3 py-2 text-xs font-mono text-text focus:outline-none focus:border-volt resize-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setIsProjectModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-line text-xs font-bold text-text-muted hover:text-text"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase shadow-neon"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT TESTIMONIAL */}
      {isTestimonialModalOpen && editingTestimonial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsTestimonialModalOpen(false)} />

          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-xl bg-surface border border-line rounded-3xl shadow-2xl p-6 sm:p-8 z-10 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-line mb-6">
              <h3 className="font-display font-bold text-xl text-text">
                {testimonials.find((t) => t.id === editingTestimonial.id) ? 'Edit Testimonial' : 'Add Real Client Testimonial'}
              </h3>
              <button
                type="button"
                onClick={() => setIsTestimonialModalOpen(false)}
                className="text-text-muted hover:text-text p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTestimonial} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">
                  Client Quote *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write the exact quote your client shared..."
                  value={editingTestimonial.quote}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, quote: e.target.value })}
                  className="w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm text-text focus:outline-none focus:border-volt resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">
                    Client Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Patel"
                    value={editingTestimonial.name}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, name: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">
                    Star Rating
                  </label>
                  <select
                    value={editingTestimonial.rating}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, rating: Number(e.target.value) })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={2}>2 Stars</option>
                    <option value={1}>1 Star</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">
                    Company / Trade
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Northside HVAC"
                    value={editingTestimonial.business}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, business: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-text-muted mb-1.5">
                    City / Region
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Austin, TX"
                    value={editingTestimonial.location}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, location: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-bg border border-line flex flex-wrap items-center gap-3">
                {editingTestimonial.avatar && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={editingTestimonial.avatar}
                    alt="Avatar preview"
                    className="w-10 h-10 rounded-full object-cover border border-line"
                  />
                )}
                <label className="cursor-pointer px-4 py-2 rounded-xl bg-surface border border-line hover:border-volt text-xs font-bold text-text">
                  <span>Upload Client Photo / Logo</span>
                  <input type="file" accept="image/*" onChange={handleTestimonialAvatarUpload} className="hidden" />
                </label>
                {editingTestimonial.avatar && (
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial({ ...editingTestimonial, avatar: '' })}
                    className="text-xs text-red-400 font-bold"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setIsTestimonialModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-line text-xs font-bold text-text-muted hover:text-text"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase shadow-neon"
                >
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT CUSTOM PAGE */}
      {isPageModalOpen && editingPage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsPageModalOpen(false)} />

          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-3xl bg-surface border border-line rounded-3xl shadow-2xl p-6 sm:p-8 z-10 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-line mb-6">
              <h3 className="font-display font-bold text-xl text-text">
                {customPages.find((p) => p.id === editingPage.id) ? 'Edit Page' : 'Create Custom Page'}
              </h3>
              <button
                type="button"
                onClick={() => setIsPageModalOpen(false)}
                className="text-text-muted hover:text-text p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSavePage} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-text-muted mb-1">Page Title *</label>
                  <input
                    type="text"
                    required
                    value={editingPage.title}
                    onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-muted mb-1">URL Slug (e.g. &apos;about&apos;) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. terms"
                    value={editingPage.slug}
                    onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })}
                    className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text font-mono focus:outline-none focus:border-volt"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Subtitle</label>
                <input
                  type="text"
                  value={editingPage.subtitle}
                  onChange={(e) => setEditingPage({ ...editingPage, subtitle: e.target.value })}
                  className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-volt"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Page Body Content (Markdown supported)</label>
                <textarea
                  rows={10}
                  value={editingPage.content}
                  onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                  className="w-full bg-bg border border-line rounded-xl p-4 text-xs font-mono text-text focus:outline-none focus:border-volt resize-none"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setIsPageModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-line text-xs font-bold text-text-muted hover:text-text"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-volt text-volt-ink font-display font-bold text-xs uppercase shadow-neon"
                >
                  Save Page
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
