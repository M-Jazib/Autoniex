'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu,
  X,
  Sun,
  Moon,
  Zap,
  ChevronDown,
  Cpu,
  Bot,
  Layout,
  Rocket,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useSiteContent } from '@/context/SiteContext';
import { PHONE_DISPLAY, PHONE_HREF, hasValidBookingUrl } from '@/lib/booking';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { settings } = useSiteContent();
  const pathname = usePathname();
  const router = useRouter();

  const isHome = pathname === '/';
  const phoneDisplay = settings.phone || PHONE_DISPLAY;
  const hasBooking = hasValidBookingUrl(settings.calendlyUrl);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isHome && typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash;
      const timer = setTimeout(() => {
        try {
          const id = hash.startsWith('#') ? hash.slice(1) : hash;
          const el = id ? document.getElementById(id) : null;
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        } catch {
          // ignore
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isHome, pathname]);

  const solutions = [
    {
      title: 'Automation Systems (n8n)',
      desc: 'No more manual follow-ups or copy-paste',
      href: '/p/n8n-automation/',
      icon: Cpu,
      color: 'text-volt',
      badge: 'POPULAR',
    },
    {
      title: 'Custom AI Agents & Voice',
      desc: '24/7 call answering & 80%+ deflection',
      href: '/p/ai-agents/',
      icon: Bot,
      color: 'text-cyber-teal',
      badge: '24/7 LIVE',
    },
    {
      title: 'High-Performance Websites',
      desc: 'Fast sites that turn visits into booked jobs',
      href: '/p/web-development/',
      icon: Layout,
      color: 'text-volt',
      badge: 'FAST',
    },
    {
      title: 'Growth & Marketing Engines',
      desc: 'Follow-ups that bring old leads back',
      href: '/p/growth-marketing/',
      icon: Rocket,
      color: 'text-cyber-orange',
      badge: 'FOLLOW-UP',
    },
  ];

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'Models', href: '#engage' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (href.startsWith('#')) {
      e.preventDefault();
      if (isHome) {
        const id = href.slice(1);
        const el = id ? document.getElementById(id) : null;
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', href);
        }
      } else {
        router.push('/' + href);
      }
      setMobileOpen(false);
    }
  }

  function handleMouseEnter(e: React.MouseEvent<HTMLElement>) {
    const el = e.currentTarget;
    const nav = navRef.current;
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setIndicatorStyle({
      left: elRect.left - navRect.left,
      width: elRect.width,
      opacity: 1,
    });
  }

  function handleMouseLeave() {
    setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
  }

  const handleDropdownEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setServicesDropdown(true);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdown(false);
    }, 180);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav py-3 shadow-[0_2px_28px_rgba(0,0,0,0.08)]'
          : 'bg-bg/70 backdrop-blur-md py-4 border-b border-line/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Logo & Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none rounded-lg p-1 flex-shrink-0"
            aria-label="Autoniex Home"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden border border-line bg-surface flex items-center justify-center shadow-neon group-hover:scale-105 transition-all duration-300">
              <Image
                src="/logo.webp"
                alt="Autoniex Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg sm:text-xl tracking-wider text-text flex items-center gap-1.5 leading-none">
                AUTONIEX
                <Zap className="w-3.5 h-3.5 text-volt fill-volt" />
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-widest text-text-muted uppercase font-semibold mt-0.5">
                AI Automation Agency
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav
            ref={navRef}
            className="hidden lg:flex items-center gap-0.5 relative"
            aria-label="Main Navigation"
            onMouseLeave={handleMouseLeave}
          >
            <span
              className="absolute top-0 bottom-0 rounded-full bg-volt/10 border border-volt/20 pointer-events-none transition-all duration-200"
              style={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
                opacity: indicatorStyle.opacity,
              }}
            />

            {/* Services Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={(e) => {
                handleMouseEnter(e);
                handleDropdownEnter();
              }}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                onClick={() => {
                  if (isHome) {
                    const el = document.getElementById('services');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                      window.history.pushState(null, '', '#services');
                    }
                  } else {
                    router.push('/#services');
                  }
                }}
                className="relative text-sm font-semibold text-text-muted hover:text-volt transition-colors duration-200 px-3 py-2 rounded-full z-10 inline-flex items-center gap-1 focus:outline-none"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdown ? 'rotate-180 text-volt' : ''
                  }`}
                />
              </button>

              {servicesDropdown && (
                <div
                  className="absolute top-full left-0 mt-2 w-[23rem] rounded-2xl bg-surface backdrop-blur-xl border border-line p-3 shadow-2xl z-50"
                  onMouseEnter={handleDropdownEnter}
                  onMouseLeave={handleDropdownLeave}
                >
                  <div className="text-[10px] uppercase font-bold tracking-widest text-text-muted px-3 py-1.5 border-b border-line mb-2 flex items-center justify-between">
                    <span>Core Services</span>
                    <span className="text-volt font-mono">4 LIVE</span>
                  </div>
                  <div className="space-y-1">
                    {solutions.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setServicesDropdown(false)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-volt/10 transition-colors group"
                        >
                          <div
                            className={`p-2 rounded-lg bg-bg border border-line mt-0.5 group-hover:border-volt/40 transition-colors ${item.color}`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-text group-hover:text-volt transition-colors whitespace-nowrap">
                                {item.title}
                              </span>
                              <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-volt/10 text-volt border border-volt/30 flex-shrink-0">
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-[11px] text-text-muted line-clamp-1 mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-2 pt-2 border-t border-line px-2">
                    <a
                      href={isHome ? '#services' : '/#services'}
                      onClick={(e) => {
                        setServicesDropdown(false);
                        handleNavClick(e, '#services');
                      }}
                      className="text-[11px] font-bold text-volt hover:underline flex items-center justify-between"
                    >
                      <span>View All 4 Services</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={isHome ? link.href : '/' + link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={handleMouseEnter}
                className="relative text-sm font-semibold text-text-muted hover:text-volt transition-colors duration-200 px-3 py-2 rounded-full z-10 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}

            <Link
              href="/case-studies/"
              onMouseEnter={handleMouseEnter}
              className="relative text-sm font-semibold text-text-muted hover:text-volt transition-colors duration-200 px-3 py-2 rounded-full z-10 whitespace-nowrap"
            >
              Cases
            </Link>

            <Link
              href="/p/about/"
              onMouseEnter={handleMouseEnter}
              className="relative text-sm font-semibold text-text-muted hover:text-volt transition-colors duration-200 px-3 py-2 rounded-full z-10 whitespace-nowrap"
            >
              About
            </Link>
          </nav>

          {/* Right Actions (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-text hover:text-volt transition-colors whitespace-nowrap px-2.5 py-1.5 rounded-full border border-line bg-surface/80"
              aria-label={`Call ${phoneDisplay}`}
            >
              <Phone className="w-3.5 h-3.5 text-volt flex-shrink-0" />
              <span>{phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="relative w-9 h-9 rounded-xl border border-line bg-surface hover:border-volt/60 hover:bg-volt/5 text-text-muted hover:text-volt flex items-center justify-center transition-all duration-200"
              aria-label="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-cyber-orange" />
              )}
            </button>

            {hasBooking ? (
              <a
                href={settings.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-volt text-volt-ink font-display font-bold text-[11px] uppercase tracking-wider px-4 py-2.5 rounded-full shadow-neon hover:bg-volt-hover transition-all whitespace-nowrap"
              >
                <span>Schedule Call</span>
              </a>
            ) : (
              <a
                href={isHome ? '#contact' : '/#contact'}
                onClick={(e) => handleNavClick(e, '#contact')}
                className="inline-flex items-center gap-1.5 bg-volt text-volt-ink font-display font-bold text-[11px] uppercase tracking-wider px-4 py-2.5 rounded-full shadow-neon hover:bg-volt-hover transition-all whitespace-nowrap"
              >
                <span>Send Your Brief</span>
              </a>
            )}
          </div>

          {/* Mobile / Tablet: theme + menu */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-line bg-surface text-text-muted hover:text-volt hover:border-volt transition-colors"
              aria-label="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5 text-cyber-orange" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl border border-line bg-surface text-text hover:text-volt hover:border-volt transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-[48rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="glass-panel border-t border-line py-5 px-5 shadow-2xl flex flex-col gap-4 mt-2 mx-3 rounded-2xl max-h-[82vh] overflow-y-auto">
          <div className="text-[10px] uppercase font-bold tracking-widest text-text-muted border-b border-line pb-2 flex items-center justify-between">
            <span>Core Services</span>
            <span className="text-volt font-mono">4 LIVE</span>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {solutions.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-bold text-text hover:text-volt py-2 px-3 rounded-lg hover:bg-volt/5 flex items-center justify-between gap-2"
              >
                <span className="truncate">{item.title}</span>
                <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-volt/10 text-volt flex-shrink-0">
                  {item.badge}
                </span>
              </Link>
            ))}
          </div>

          <nav className="flex flex-col gap-1 border-t border-line pt-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={isHome ? link.href : '/' + link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-semibold text-text hover:text-volt hover:bg-volt/5 py-2.5 px-3 rounded-xl flex items-center justify-between transition-all"
              >
                <span>{link.label}</span>
                <span className="text-xs text-volt">→</span>
              </a>
            ))}
            <Link
              href="/case-studies/"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-semibold text-text hover:text-volt hover:bg-volt/5 py-2.5 px-3 rounded-xl flex items-center justify-between transition-all"
            >
              <span>Case Studies</span>
              <span className="text-xs text-volt">→</span>
            </Link>
            <Link
              href="/p/about/"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-semibold text-text hover:text-volt hover:bg-volt/5 py-2.5 px-3 rounded-xl flex items-center justify-between transition-all"
            >
              <span>About</span>
              <span className="text-xs text-volt">→</span>
            </Link>
          </nav>

          <a
            href={PHONE_HREF}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-line bg-bg text-sm font-bold text-text hover:text-volt transition-colors"
          >
            <Phone className="w-4 h-4 text-volt" />
            <span>{phoneDisplay}</span>
          </a>

          {hasBooking ? (
            <a
              href={settings.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider py-3.5 rounded-full shadow-neon"
            >
              Schedule Scoping Call
            </a>
          ) : (
            <a
              href={isHome ? '#contact' : '/#contact'}
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full text-center bg-volt text-volt-ink font-display font-bold text-xs uppercase tracking-wider py-3.5 rounded-full shadow-neon"
            >
              Send Your Brief
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
