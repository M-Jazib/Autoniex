import type { Metadata } from 'next';
import { Unbounded, Manrope } from 'next/font/google';
import './globals.css';
import { SiteProvider } from '@/context/SiteContext';
import { ThemeProvider } from '@/context/ThemeContext';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import MetaPixel from '@/components/MetaPixel';

const unbounded = Unbounded({
  subsets: ['latin'],
  variable: '--font-unbounded',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://autoniex.com'),
  title: 'Autoniex — AI Automation for Home-Service Businesses | USA, UK & Canada',
  description:
    'AI receptionists, booking agents, lead qualification & follow-up systems for HVAC, plumbing, electrical, roofing, cleaning & home-service businesses in the USA, UK & Canada. Fixed price, ships in 2–4 weeks, you own everything.',
  keywords: [
    'Autoniex',
    'AI automation for home-service businesses',
    'AI receptionist for HVAC',
    'AI receptionist for plumbing',
    'AI automation agency USA UK Canada',
    'n8n workflow automation',
    'AI voice agents',
    'ElevenLabs voice AI',
    'AI appointment booking agent',
    'AI lead qualification agent',
    'HOT WARM COLD lead scoring',
    'HubSpot automation',
    'Google Sheets automation',
    'after-hours call answering AI',
    'roofing lead follow-up automation',
    'cleaning business booking AI',
    'ServiceTitan AI automation',
    'Jobber automation',
    'Housecall Pro automation',
  ],
  authors: [{ name: 'Autoniex', url: 'https://autoniex.com' }],
  creator: 'Autoniex',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://autoniex.com/',
  },
  openGraph: {
    title: 'Autoniex — AI Automation for Home-Service Businesses | USA, UK & Canada',
    description:
      'AI receptionists, booking agents & follow-up systems for HVAC, plumbing, roofing, cleaning & home-service businesses. Fixed price, ships in 2–4 weeks, you own everything.',
    url: 'https://autoniex.com/',
    siteName: 'Autoniex',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://autoniex.com/logo.webp',
        width: 512,
        height: 512,
        alt: 'Autoniex — AI Automation for Home-Service Businesses',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Autoniex — AI Automation for Home-Service Businesses',
    description:
      'AI receptionists, booking agents & follow-up systems for HVAC, plumbing, roofing & cleaning businesses. Fixed price, 2–4 weeks.',
    images: ['https://autoniex.com/logo.webp'],
  },
  icons: {
    icon: '/logo.webp',
    shortcut: '/logo.webp',
    apple: '/logo.webp',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${unbounded.variable} ${manrope.variable}`}>
      <head>
        {/* DNS prefetch & preconnect for critical third-party origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://formsubmit.co" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://formsubmit.co" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />

        {/* Google Analytics 4 — deferred so it never blocks FCP/LCP */}
        <script
          id="ga4-loader"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-3NXKWNCLH9', { page_path: window.location.pathname });
              window.addEventListener('load', function() {
                var s = document.createElement('script');
                s.src = 'https://www.googletagmanager.com/gtag/js?id=G-3NXKWNCLH9';
                s.async = true;
                document.head.appendChild(s);
              });
            `,
          }}
        />

        {/* Meta Pixel — deferred after page load */}
        <script
          id="meta-pixel-init"
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('load', function() {
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '4528939364024228');
                fbq('track', 'PageView');
              });
            `,
          }}
        />

        {/* Google AdSense — deferred after load */}
        <script
          id="adsense-loader"
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('load', function() {
                var s = document.createElement('script');
                s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7918538749688490';
                s.async = true;
                s.crossOrigin = 'anonymous';
                document.head.appendChild(s);
              });
            `,
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': 'https://autoniex.com/#website',
                  url: 'https://autoniex.com/',
                  name: 'Autoniex',
                  description:
                    'AI automation agency for home-service businesses in the USA, UK, and Canada. AI voice receptionists, booking agents, follow-ups, and fast websites.',
                  publisher: {
                    '@id': 'https://autoniex.com/#organization',
                  },
                },
                {
                  '@type': 'ProfessionalService',
                  '@id': 'https://autoniex.com/#organization',
                  name: 'Autoniex',
                  alternateName: ['Autoniex AI Agency', 'Autoniex Automation'],
                  url: 'https://autoniex.com/',
                  logo: 'https://autoniex.com/logo.webp',
                  image: 'https://autoniex.com/logo.webp',
                  description:
                    'Autoniex is a remote-first AI automation agency for home-service businesses (HVAC, plumbing, electrical, pest control, landscaping, roofing, cleaning, garage door, remodeling, locksmith) in the USA, UK, and Canada.',
                  email: 'info@autoniex.com',
                  telephone: '+1 (415) 890-5214',
                  priceRange: '$2,000 - $30,000',
                  areaServed: [
                    { '@type': 'Country', name: 'United States' },
                    { '@type': 'Country', name: 'United Kingdom' },
                    { '@type': 'Country', name: 'Canada' },
                  ],
                  hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: 'Autoniex Home-Service AI & Automation Services',
                    itemListElement: [
                      {
                        '@type': 'Offer',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'Automation Systems (n8n Workflows)',
                          description:
                            'No more manual follow-up, invoicing, or copy-paste between apps.',
                          url: 'https://autoniex.com/p/n8n-automation/',
                        },
                      },
                      {
                        '@type': 'Offer',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'Custom AI Agents & Voice Receptionists',
                          description:
                            'Your AI receptionist answers every call, books jobs, and qualifies leads 24/7 — even after hours. 80%+ support deflection (of routine support tickets handled automatically).',
                          url: 'https://autoniex.com/p/ai-agents/',
                        },
                      },
                      {
                        '@type': 'Offer',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'High-Performance Websites',
                          description: 'Fast websites that turn visitors into booked jobs.',
                          url: 'https://autoniex.com/p/web-development/',
                        },
                      },
                      {
                        '@type': 'Offer',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'Growth & Marketing Engines',
                          description: 'Follow-up and outreach that brings old leads back.',
                          url: 'https://autoniex.com/p/growth-marketing/',
                        },
                      },
                    ],
                  },
                },
                {
                  '@type': 'FAQPage',
                  '@id': 'https://autoniex.com/#faq',
                  mainEntity: [
                    {
                      '@type': 'Question',
                      name: 'What happens when a customer calls after hours or for an emergency job?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Your AI voice receptionist answers 24/7, checks urgency, books routine visits on your calendar, and alerts your on-call tech for emergencies.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'How long does a project actually take?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Most projects ship in 2–4 weeks with a fixed price in writing and weekly Friday demos.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'Do we keep ownership of everything you build?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Yes — 100%. All code, workflows, prompts, and credentials are transferred to you at project completion.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'Why n8n instead of Zapier or Make?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'n8n runs on your own server with no per-execution fees. Most clients pay $10–$20/month for hosting with unlimited workflow runs.',
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-bg text-text antialiased selection:bg-volt selection:text-volt-ink">
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=4528939364024228&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <GoogleAnalytics />
        <MetaPixel />
        <ThemeProvider>
          <SiteProvider>
            {children}
          </SiteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
