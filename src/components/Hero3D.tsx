'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useSiteContent } from '@/context/SiteContext';
import { useTheme } from '@/context/ThemeContext';
import { hasValidBookingUrl } from '@/lib/booking';
import BrandedProjectVisual from './BrandedProjectVisual';

interface HeroCardItem {
  id: string;
  visualKey: string;
  title: string;
  subtitle: string;
  tag: string;
  metric1Label: string;
  metric1Val: string;
  metric1Color: string;
  metric2Label: string;
  metric2Val: string;
  metric2Color: string;
  metric3Label: string;
  metric3Val: string;
  metric3Color: string;
}

const HERO_CARDS: HeroCardItem[] = [
  {
    id: 'card-1',
    visualKey: 'hero-voice',
    title: 'AI VOICE RECEPTIONIST',
    subtitle: 'After-Hours Call & Booking Agent',
    tag: '24/7 LIVE',
    metric1Label: 'Missed Calls:',
    metric1Val: '0 Unanswered',
    metric1Color: 'text-volt',
    metric2Label: 'Target Region:',
    metric2Val: 'USA · UK · Canada',
    metric2Color: 'text-text',
    metric3Label: 'Delivery Window:',
    metric3Val: '2–4 Weeks',
    metric3Color: 'text-cyber-teal',
  },
  {
    id: 'card-2',
    visualKey: 'hero-lead',
    title: 'LEAD QUALIFICATION',
    subtitle: 'HOT / WARM / COLD Scoring',
    tag: 'AUTO-ROUTED',
    metric1Label: 'Team Alert Speed:',
    metric1Val: 'Under 30 Seconds',
    metric1Color: 'text-volt',
    metric2Label: 'Tracking:',
    metric2Val: 'HubSpot · Sheets',
    metric2Color: 'text-text',
    metric3Label: 'Follow-Up:',
    metric3Val: 'Automatic SMS / Email',
    metric3Color: 'text-cyber-teal',
  },
  {
    id: 'card-3',
    visualKey: 'hero-crm',
    title: 'CRM & INBOX SYNC',
    subtitle: 'Gmail → HubSpot Follow-Up Engine',
    tag: 'NO COPY-PASTE',
    metric1Label: 'First Draft Reply:',
    metric1Val: '< 45 Seconds',
    metric1Color: 'text-volt',
    metric2Label: 'Manual Follow-Ups:',
    metric2Val: 'Automated',
    metric2Color: 'text-text',
    metric3Label: 'Apps Connected:',
    metric3Val: 'Gmail · HubSpot · n8n',
    metric3Color: 'text-cyber-teal',
  },
  {
    id: 'card-4',
    visualKey: 'hero-support',
    title: 'SUPPORT ASSISTANT',
    subtitle: 'Answers Routine Customer Questions',
    tag: '80%+ DEFLECTION',
    metric1Label: 'Support Deflection:',
    metric1Val: '80%+ Routine Tickets',
    metric1Color: 'text-cyber-teal',
    metric2Label: 'Avg Reply Time:',
    metric2Val: '< 1.2 Seconds',
    metric2Color: 'text-volt',
    metric3Label: 'Knowledge Source:',
    metric3Val: 'Your Business Docs',
    metric3Color: 'text-text',
  },
];

export default function Hero3D() {
  const { hero, settings } = useSiteContent();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFading, setIsFading] = useState(false);

  const hasBooking = hasValidBookingUrl(settings.calendlyUrl);

  // Calmer 6.5 second auto-rotation so CTAs stay the clearest element on the hero
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setActiveCardIndex((prev) => (prev + 1) % HERO_CARDS.length);
        setIsFading(false);
      }, 250);
    }, 6500);

    return () => clearInterval(interval);
  }, [isPaused]);

  function switchCard(index: number) {
    if (index === activeCardIndex || isFading) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveCardIndex(index);
      setIsFading(false);
    }, 200);
  }

  const currentCard = HERO_CARDS[activeCardIndex];

  // Three.js WebGL background — lazy loaded after mount to avoid blocking LCP
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: import('three').WebGLRenderer;
    let animId: number;
    let cleanupFn: (() => void) | undefined;

    const loadThree = async () => {
      const THREE = await import('three');

      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: false,
          alpha: true,
          powerPreference: 'low-power',
        });
      } catch {
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
      camera.position.set(0, 0, 18);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

      const isLight = theme === 'light';
      const C_VOLT = isLight ? 0x4a9900 : 0xc6f52e;
      const C_TEAL = isLight ? 0x0e8a6e : 0x4fe0c0;
      const PARTICLE_SIZE = isLight ? 0.065 : 0.05;
      const PARTICLE_OPACITY = isLight ? 0.45 : 0.45;
      const RING_OPACITY_1 = isLight ? 0.1 : 0.06;
      const RING_OPACITY_2 = isLight ? 0.08 : 0.05;

      const COUNT = 1000;
      const pGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(COUNT * 3);
      const colors = new Float32Array(COUNT * 3);
      const vColor = new THREE.Color(C_VOLT);
      const tColor = new THREE.Color(C_TEAL);

      for (let i = 0; i < COUNT; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 70;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
        const c = Math.random() > 0.45 ? vColor : tColor;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const pMat = new THREE.PointsMaterial({
        size: PARTICLE_SIZE,
        vertexColors: true,
        transparent: true,
        opacity: PARTICLE_OPACITY,
        sizeAttenuation: true,
      });
      const points = new THREE.Points(pGeo, pMat);
      scene.add(points);

      const ringGeo = new THREE.TorusGeometry(9, 0.012, 6, 80);
      const ringMat = new THREE.MeshBasicMaterial({
        color: C_VOLT,
        transparent: true,
        opacity: RING_OPACITY_1,
        wireframe: false,
      });
      const ring1 = new THREE.Mesh(ringGeo, ringMat);
      ring1.rotation.x = Math.PI / 3;
      ring1.position.set(-3, 1, -8);
      scene.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(7, 0.01, 6, 80);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: C_TEAL,
        transparent: true,
        opacity: RING_OPACITY_2,
        wireframe: false,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI / 4;
      ring2.rotation.y = Math.PI / 5;
      ring2.position.set(4, -2, -10);
      scene.add(ring2);

      const onResize = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      onResize();
      window.addEventListener('resize', onResize);

      let mx = 0;
      let my = 0;
      const onMouseMove = (e: MouseEvent) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 0.5;
        my = (e.clientY / window.innerHeight - 0.5) * 0.3;
      };
      window.addEventListener('mousemove', onMouseMove);

      let t = 0;
      const animate = () => {
        animId = requestAnimationFrame(animate);
        t += 0.003;

        points.rotation.y = t * 0.015;
        points.rotation.x = Math.sin(t * 0.12) * 0.03;

        ring1.rotation.z = t * 0.05;
        ring2.rotation.z = -t * 0.04;

        camera.position.x += (mx * 1.1 - camera.position.x) * 0.025;
        camera.position.y += (-my * 0.7 - camera.position.y) * 0.025;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };
      animate();

      cleanupFn = () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', onMouseMove);
        renderer.dispose();
        pGeo.dispose();
        ringGeo.dispose();
        ringGeo2.dispose();
      };
    };

    const timer = setTimeout(() => {
      loadThree();
    }, 300);

    return () => {
      clearTimeout(timer);
      if (cleanupFn) cleanupFn();
    };
  }, [theme]);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden isolation-auto pt-28 pb-16">
      {/* 3D WebGL Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle Ambient Radial Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-volt/5 blur-[160px] rounded-full z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0">
            {/* Region Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-line bg-surface/90 backdrop-blur-md mb-6 shadow-neon max-w-full">
              <span className="w-2 h-2 rounded-full bg-volt flex-shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold tracking-wider text-text uppercase leading-snug">
                {hero.badge}
              </span>
            </div>

            {/* Main Headline — explicit space between sentences */}
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.5rem] text-text leading-[1.12] tracking-tight mb-6">
              <span>{hero.headline.trim()}</span>{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-volt via-cyber-teal to-volt">
                {hero.highlight.trim()}
              </span>
            </h1>

            {/* Plain-English Subheading for Home-Service Owners */}
            <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mb-8">
              AI receptionists, booking agents &amp; follow-up systems for HVAC, plumbing, roofing, cleaning &amp; other home-service businesses in the USA, UK &amp; Canada — so you never miss a call or a job again.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 mb-6 w-full sm:w-auto">
              {hasBooking ? (
                <a
                  href={settings.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-volt text-volt-ink font-display font-bold text-sm tracking-wide px-8 py-4 rounded-full shadow-neon hover:bg-volt-hover hover:scale-[1.03] active:scale-95 transition-all duration-200"
                >
                  <span>Schedule Scoping Call</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-volt text-volt-ink font-display font-bold text-sm tracking-wide px-8 py-4 rounded-full shadow-neon hover:bg-volt-hover hover:scale-[1.03] active:scale-95 transition-all duration-200"
                >
                  <span>Send Your Brief</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}

              <a
                href="#work"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface hover:bg-surface-2 border border-line hover:border-volt/50 text-text font-display font-semibold text-sm px-7 py-4 rounded-full transition-all duration-200"
              >
                Explore Live Work
              </a>
            </div>

            {/* Trust Chips directly under CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-line text-[11px] font-bold uppercase tracking-wider text-text">
                <CheckCircle2 className="w-3.5 h-3.5 text-volt flex-shrink-0" />
                <span>USA · UK · CANADA</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-line text-[11px] font-bold uppercase tracking-wider text-text">
                <ShieldCheck className="w-3.5 h-3.5 text-cyber-teal flex-shrink-0" />
                <span>Fixed Price</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-line text-[11px] font-bold uppercase tracking-wider text-text">
                <Zap className="w-3.5 h-3.5 text-volt flex-shrink-0" />
                <span>You Own Everything</span>
              </span>
            </div>

            {/* Starting Price & Delivery Hint */}
            <p className="text-xs sm:text-sm text-text-muted font-medium">
              Projects start at <strong className="text-text">$2,000</strong> · Ships in <strong className="text-text">2–4 weeks</strong> · Works while you sleep
            </p>
          </div>

          {/* Right Column: Branded Product Mockup Carousel */}
          <div className="lg:col-span-5 flex justify-center items-center relative w-full">
            {/* <!-- TODO: Replace with real n8n / voice agent screenshot --> */}
            <div
              className="relative z-10 w-full max-w-[370px] rounded-3xl bg-surface border border-volt/35 shadow-card p-5 transition-all duration-300"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Branded Visual Preview */}
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-4 border border-line bg-surface-2">
                <div
                  className={`w-full h-full transition-opacity duration-300 ${
                    isFading ? 'opacity-20' : 'opacity-100'
                  }`}
                >
                  <BrandedProjectVisual visualKey={currentCard.visualKey} compact />
                </div>
              </div>

              {/* Card Header & Status */}
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-line">
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-text truncate">
                    {currentCard.title}
                  </h4>
                  <p className="text-[11px] text-text-muted truncate">{currentCard.subtitle}</p>
                </div>
                <span className="flex-shrink-0 text-[9px] font-extrabold text-volt bg-volt/10 px-2 py-0.5 rounded-full border border-volt/30">
                  {currentCard.tag}
                </span>
              </div>

              {/* Dynamic Metrics */}
              <div className="mt-3.5 space-y-2 text-xs text-text-muted">
                <div className="flex justify-between items-center gap-2">
                  <span>{currentCard.metric1Label}</span>
                  <span className={`font-bold text-right ${currentCard.metric1Color}`}>
                    {currentCard.metric1Val}
                  </span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span>{currentCard.metric2Label}</span>
                  <span className={`font-semibold text-right ${currentCard.metric2Color}`}>
                    {currentCard.metric2Val}
                  </span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span>{currentCard.metric3Label}</span>
                  <span className={`font-semibold text-right ${currentCard.metric3Color}`}>
                    {currentCard.metric3Val}
                  </span>
                </div>
              </div>

              {/* Dot Navigation + Prev/Next */}
              <div className="mt-4 pt-3 border-t border-line/60 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {HERO_CARDS.map((card, idx) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => switchCard(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeCardIndex
                          ? 'w-6 bg-volt'
                          : 'w-2 bg-text-muted/30 hover:bg-text-muted/60'
                      }`}
                      aria-label={`View ${card.title}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      switchCard((activeCardIndex - 1 + HERO_CARDS.length) % HERO_CARDS.length)
                    }
                    className="p-1.5 rounded-md text-text-muted hover:text-volt hover:bg-volt/10 transition-colors"
                    aria-label="Previous preview"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => switchCard((activeCardIndex + 1) % HERO_CARDS.length)}
                    className="p-1.5 rounded-md text-text-muted hover:text-volt hover:bg-volt/10 transition-colors"
                    aria-label="Next preview"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaused(!isPaused)}
                    className="p-1.5 rounded-md text-text-muted hover:text-volt hover:bg-volt/10 transition-colors"
                    title={isPaused ? 'Resume preview rotation' : 'Pause preview rotation'}
                    aria-label={isPaused ? 'Resume preview rotation' : 'Pause preview rotation'}
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#services"
        className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-text-faint hover:text-volt transition-colors text-[11px] font-bold tracking-widest uppercase"
        aria-label="Scroll to services"
      >
        <span>Explore</span>
        <ChevronDown className="w-4 h-4" />
      </a>
    </section>
  );
}
