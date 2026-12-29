'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HeaderSeal } from './Ornaments';
import ThemeControl from './ThemeControl';
import LangControl from './LangControl';
import SiteShareButton from './SiteShareButton';
import NotifySettings from './NotifySettings';
import BackButtonHandler from './BackButtonHandler';
import { useLanguage } from '@/lib/LanguageContext';

const NAV = [
  ['/today/', 'nav.today'],
  ['/stories/', 'nav.stories'],
  ['/vedas/suktas/', 'nav.suktas'],
  ['/journeys/', 'nav.learn'],
  ['/library/', 'nav.library'],
  ['/search/', 'nav.search'],
] as const;

export default function Header() {
  const pathname = usePathname();
  const here = (href: string) => `${pathname.replace(/\/$/, '')}/` === href;
  const { t, lang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      {/* Rendered outside <header> deliberately: .hdr has backdrop-filter,
          which creates a containing block for position:fixed descendants —
          nesting the exit-confirm dialog inside it broke centering. */}
      <BackButtonHandler />
      <header className="hdr">
        <div className="shell hdr-inner">
          <Link href="/" className="hdr-mark" style={{ border: 0 }} onClick={close}>
            <span className="seal"><HeaderSeal /></span>
            <span className="titles">
              {lang === 'mr' ? (
                <div className="name-en deva-only">भारतीय ज्ञान भंडार</div>
              ) : (
                <div className="name-en">Indian Knowledge Bank</div>
              )}
            </span>
          </Link>

          <nav
            id="primary-nav"
            className={`hdr-nav${menuOpen ? ' is-open' : ''}`}
            aria-label="Primary"
          >
            {NAV.map(([href, key]) => (
              <Link key={href} href={href} aria-current={here(href) ? 'page' : undefined} onClick={close}>{t(key)}</Link>
            ))}

            <div className="hdr-nav-prefs">
              <span className="hdr-nav-prefs-label">{lang === 'mr' ? 'रंगसंगती' : 'Theme'}</span>
              <ThemeControl variant="menu" />
            </div>

            <NotifySettings />
          </nav>

          <div className="hdr-tools">
            <Link href="/search/" className="hdr-share-btn hdr-search" aria-label={t('search.title')} title={t('search.title')} onClick={close}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" />
              </svg>
            </Link>
            <SiteShareButton variant="icon" />
            <LangControl />
            <button
              type="button"
              className="hdr-burger"
              aria-label="Menu"
              aria-controls="primary-nav"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={`hdr-burger-icon${menuOpen ? ' is-open' : ''}`} aria-hidden>
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
