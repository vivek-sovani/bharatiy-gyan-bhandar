'use client';

import { distinctDeva } from '@/lib/deva';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { SectionItem } from '@/lib/section-data';
import { transliterate } from '@/lib/transliterate';
import { useLanguage } from '@/lib/LanguageContext';
import { saveScroll } from '@/lib/scroll';

const TAB_KEY = (sectionId?: string) => `tab:${sectionId || 'unknown'}`;

export default function SectionTabs({ items, sectionId }: { items: SectionItem[]; sectionId?: string }) {
  // Restore the previously-active tab on mount (e.g. when returning from a
  // detail page). Falls back to the first item on a fresh visit.
  const [active, setActive] = useState(items[0].id);
  const { lang, t } = useLanguage();
  const navRef = useRef<HTMLElement>(null);

  // Tab-step next/prev jumps to a new panel — scroll back to the top of the
  // tab strip so the reader starts the new tab from its beginning, not from
  // wherever the click happened to be (usually the bottom of the last one).
  function goTo(id: string) {
    setActive(id);
    navRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = sessionStorage.getItem(TAB_KEY(sectionId));
    if (saved && items.some((i) => i.id === saved)) {
      setActive(saved);
      sessionStorage.removeItem(TAB_KEY(sectionId));
    }
  }, [sectionId, items]);

  const item = items.find((i) => i.id === active)!;
  const idx = items.findIndex((i) => i.id === active);
  const prevItem = items[idx - 1];
  const nextItem = items[idx + 1];

  return (
    <>
      <nav
        ref={navRef}
        className="sec-tabs-nav"
        style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}
        role="tablist"
      >
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            role="tab"
            aria-selected={active === it.id}
            className={`sec-tab ${active === it.id ? 'is-active' : ''}`}
            onClick={() => setActive(it.id)}
          >
            {distinctDeva(it.deva, it.title) && (<span className="de deva-only">{it.deva}</span>)}
            <span className="en">{it.title}</span>
            <span className="ep">{it.epithet}</span>
          </button>
        ))}
      </nav>

      <article className="sec-panel" key={item.id}>
        <div className="sec-panel-l">
          <div className="eyebrow">№ 0{idx + 1} of {items.length}</div>
          <h2>{item.title}</h2>
          {distinctDeva(item.deva, item.title) && <div className="deva-name deva-only">{item.deva}</div>}
          <div className="epithet">{item.epithet}</div>
          <p className="summary">{item.summary}</p>

          {/* Meta + facets merged into a single chip strip — meta labels removed
              as they were generic and often wrong for the heterogeneous data. */}
          {(item.meta.length > 0 || (item.facets && item.facets.length > 0)) && (
            <div className="sec-facets">
              {item.meta.map((m) => (
                <span key={`m-${m}`} className="facet">{m}</span>
              ))}
              {item.facets?.map((f) => (
                <span key={`f-${f}`} className="facet">{f}</span>
              ))}
            </div>
          )}

          {[
            'darshanas', 'vedanta-schools', 'language-philosophy', 'upavedas', 'nastika-darshanas', 'puranas', 'itihasa', 'agamas', 'tantra-texts', 'yantra',
            'rangoli', 'gita', 'dharmashastra', 'arthashastra', 'kamashastra', 'kavya', 'kavya-poets', 'bhakti', 'marathi-sants', 'subhashita', 'parallel',
          ].includes(sectionId || '') && (
            <div style={{ marginTop: '2rem' }}>
              <Link
                href={`/${sectionId}/${item.id}/`}
                className="btn-cta"
                onClick={() => {
                  // Save scroll position AND the active tab so a return
                  // navigation lands on the same tab the user opened from.
                  saveScroll(`section:${sectionId}`);
                  if (typeof window !== 'undefined') {
                    sessionStorage.setItem(TAB_KEY(sectionId), item.id);
                  }
                }}
              >
                {sectionId === 'darshanas' || sectionId === 'nastika-darshanas' ? (
                  lang === 'mr' ? 'तपशीलवार दार्शनिक परिचय वाचा →' : 'Read detailed philosophical profile →'
                ) : (
                  lang === 'mr' ? 'तपशीलवार परिचय वाचा →' : 'Read detailed profile →'
                )}
              </Link>
            </div>
          )}
        </div>
        <aside className="sec-aside">
          {item.opening ? (
            <>
              <div className="eyebrow" style={{ color: 'var(--gold-deep)' }}>{item.opening.label ?? t('detail.the_opening')}</div>
              <div className="sec-shloka">
                <div className="deva-line deva-only">
                  {item.opening.deva.split('\n').map((l, i) => (
                    <div key={i}>{l}</div>
                  ))}
                </div>
                {lang === 'en' && (
                  <div className="translit-line">
                    {transliterate(item.opening.deva).split('\n').map((l, i) => (
                      <div key={i}>{l}</div>
                    ))}
                  </div>
                )}
                <p className="trans">{item.opening.trans}</p>
                <div className="cite">{item.opening.cite}</div>
              </div>
            </>
          ) : (
            <div className="sec-shloka">
              <div className="eyebrow" style={{ color: 'var(--gold-deep)' }}>{t('detail.at_a_glance')}</div>
              <p style={{ marginTop: '1rem', color: 'var(--ink-soft)', fontStyle: 'italic' }}>
                {t('detail.practice_focused')}
              </p>
            </div>
          )}
        </aside>
      </article>

      {(prevItem || nextItem) && (
        <div className="tab-step-nav">
          {prevItem ? (
            <button type="button" className="tab-step-btn tab-step-prev" onClick={() => goTo(prevItem.id)}>
              <span className="tab-step-dir">← {t('tabnav.prev')}</span>
              <span className="tab-step-title">{prevItem.title}</span>
            </button>
          ) : <span className="tab-step-btn is-empty" aria-hidden />}
          {nextItem ? (
            <button type="button" className="tab-step-btn tab-step-next" onClick={() => goTo(nextItem.id)}>
              <span className="tab-step-dir">{t('tabnav.next')} →</span>
              <span className="tab-step-title">{nextItem.title}</span>
            </button>
          ) : <span className="tab-step-btn is-empty" aria-hidden />}
        </div>
      )}
    </>
  );
}
