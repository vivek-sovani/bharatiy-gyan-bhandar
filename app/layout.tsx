import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LanguageProvider } from '@/lib/LanguageContext';
import { GuidedProvider } from '@/lib/guided';
import { GuidedBar, GuidedIntro, GuidedNext, GuidedToast } from '@/components/Guided';
import UpdateNotifier from '@/components/UpdateNotifier';
import LastReadTracker from '@/components/LastReadTracker';
import NotificationVerse from '@/components/NotificationVerse';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const siteUrl = `https://vivek-sovani.github.io${basePath}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Links into a reading path carry ?j=…&s=…; search engines should treat them all as one page.
  alternates: { canonical: './' },
  title: {
    default: 'Indian Knowledge Bank · भारतीय ज्ञान भंडार',
    template: '%s · Indian Knowledge Bank',
  },
  description:
    'An open digital collection of the texts, sciences and ways of living rooted in the Indic knowledge systems.',
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    siteName: 'Bhāratīya Jñāna Bhaṇḍāra',
    title: 'Indian Knowledge Bank · भारतीय ज्ञान भंडार',
    description:
      'An open digital collection of the texts, sciences and ways of living rooted in the Indic knowledge systems.',
    images: [
      {
        url: '/hero-manuscript.png',
        width: 1200,
        height: 900,
        alt: "Bhāratīya Jñāna Bhaṇḍāra — India's open digital archive of Indic knowledge systems",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indian Knowledge Bank · भारतीय ज्ञान भंडार',
    description:
      'An open digital collection of the texts, sciences and ways of living rooted in the Indic knowledge systems.',
    images: ['/hero-manuscript.png'],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Jñāna Bhaṇḍāra',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#b5853a' },
    { media: '(prefers-color-scheme: dark)', color: '#8a6428' },
  ],
  width: 'device-width',
  initialScale: 1,
};

// Applies the theme before first paint (no flash).
// Precedence: user's saved preference > system prefers-color-scheme > cream default.
const themeInit = `(function(){try{
  var r=document.documentElement;
  var t=localStorage.getItem('bgb-theme');
  if(!t){
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    t = dark ? 'dark' : 'cream';
  }
  r.setAttribute('data-theme',t);
}catch(e){}})();`;

// Hides the site chrome before first paint when a link opens inside a reading path (no flash of the full site).
const guidedInit = `(function(){try{if(/\\/(daily|quiz|search|verses(\\/[a-z-]+)?)\\/?$/.test(location.pathname))return;var q=location.search;var on=/[?&]j=[^&]+/.test(q)&&/[?&]s=\\d+/.test(q);if(!on)on=!!sessionStorage.getItem('bgb-guided');if(on)document.documentElement.setAttribute('data-guided','step');}catch(e){}})();`;

// A visitor who opted into the full library gets it straight away; everyone else starts path-first.
const homeInit = `(function(){try{var r=document.documentElement;if(localStorage.getItem('bgb-home')==='library')r.setAttribute('data-home','library');if(localStorage.getItem('bgb-preface')==='read')r.setAttribute('data-preface','read');}catch(e){}})();`;

const swInit = `(function(){if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('${basePath}/sw.js').catch(function(e){console.warn('SW registration failed:',e)})})}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="cream" data-deva="on" data-card="stamp" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/x-icon" href={`${basePath}/favicon.ico`} />
        <link rel="icon" type="image/svg+xml" href={`${basePath}/icon.svg`} />
        <link rel="apple-touch-icon" href={`${basePath}/icon.svg`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Tiro+Devanagari+Sanskrit:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script dangerouslySetInnerHTML={{ __html: guidedInit }} />
        <script dangerouslySetInnerHTML={{ __html: homeInit }} />
        <script dangerouslySetInnerHTML={{ __html: swInit }} />
      </head>
      <body>
        <LanguageProvider>
          <GuidedProvider>
            <GuidedBar />
            <GuidedIntro />
            {children}
            <GuidedNext />
            <GuidedToast />
            <UpdateNotifier />
            <NotificationVerse />
            <LastReadTracker />
          </GuidedProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
