'use client';

import { distinctDeva } from '@/lib/deva';
import { useState } from 'react';
import Link from 'next/link';
import { CornerOrn, Emblem } from './Ornaments';
import { SECTIONS as SECTIONS_EN, FILTERS as FILTERS_EN, type FilterOption } from '@/lib/data';
import { SECTIONS as SECTIONS_MR, FILTERS as FILTERS_MR } from '@/lib/data_mr';
import { sectionPath } from '@/lib/routes';
import { num } from '@/lib/numbers';
import { useLanguage } from '@/lib/LanguageContext';
import { saveScroll, useScrollRestoration } from '@/lib/scroll';

// ── Era metadata ──────────────────────────────────────────────────────────────
export interface EraMeta {
  id: string;
  label: string;
  deva: string;
  period: string;
  periodDeva: string;
  gloss: string;
  glossDeva: string;
}

export const ERAS_META: EraMeta[] = [
  {
    id: 'vedic',
    label: 'Vedic Era',
    deva: 'वैदिक कालखंड',
    period: 'c. 1500 – 500 BCE',
    periodDeva: 'इ.स.पूर्व १५०० – ५००',
    gloss: 'The foundational era of revelation, oral chanting, and linguistic structure — the Vedas and the disciplines that make them intelligible.',
    glossDeva: 'वेद रचले आणि पाठांतराने जपले गेले, तो हा काळ. त्यांचे उच्चार आणि अर्थ समजावणारी शास्त्रेही याच काळात घडू लागली.',
  },
  {
    id: 'classical',
    label: 'Classical Era',
    deva: 'अभिजात कालखंड',
    period: 'c. 500 BCE – 800 CE',
    periodDeva: 'इ.स.पूर्व ५०० – इ.स. ८००',
    gloss: 'The flowering of philosophy, logic, civil law, statecraft, literature, mathematics, and temple ritual — the great age of śāstra, kāvya, darśana, and itihāsa.',
    glossDeva: 'दर्शने, नाटके, महाकाव्ये, गणित आणि कायद्याचे ग्रंथ या काळात लिहिले गेले. मंदिरातल्या पूजाविधींनाही याच काळात आकार आला.',
  },
  {
    id: 'medieval',
    label: 'Medieval Era',
    deva: 'मध्ययुगीन कालखंड',
    period: 'c. 800 – 1800 CE',
    periodDeva: 'इ.स. ८०० – १८००',
    gloss: 'The shift toward personal devotion, vernacular poetry, and the integration of parallel spiritual lines — the bhakti movement and the parallel canons of Jainism, Buddhism, and Sikhism.',
    glossDeva: 'संतांनी आपली भक्ती लोकांच्या भाषेत गायली, तो हा काळ. मराठी, हिंदी, तमिळ, बंगाली अशा भाषांत संतसाहित्य बहरले.',
  },
  {
    id: 'modern',
    label: 'Modern Era',
    deva: 'आधुनिक कालखंड',
    period: 'c. 1800 CE – Present',
    periodDeva: 'इ.स. १८०० – वर्तमान',
    gloss: 'The critical re-reading, interpretation, and revival of the Indic corpus in the modern world — reformers, mystics, poets, jurists, and activists who remade the tradition for a republic.',
    glossDeva: 'या काळात लोकांनी जुने ग्रंथ आणि विचार नव्या नजरेने वाचले. त्यांतले काय ठेवायचे आणि काय बदलायचे, यावर मोठी चर्चा झाली.',
  },
  {
    id: 'all',
    label: 'Across All Eras',
    deva: 'सर्व कालखंडांत',
    period: 'Timeless · ongoing',
    periodDeva: 'प्राचीन काळापासून आजपर्यंत',
    gloss: 'Field guides, living disciplines, and traditions that span the full chronological arc — texts and practices that do not belong to one period alone.',
    glossDeva: 'हे विभाग एका काळापुरते नाहीत. रोजच्या जगण्यातल्या पद्धती, लोककला आणि इतर परंपरा यांत येतात.',
  },
];

// ── Era header sub-component (full-width banner divider) ──────────────────────
function EraHeader({ era, lang }: { era: EraMeta; lang: string }) {
  const period = lang === 'mr' ? era.periodDeva : era.period;
  const gloss = lang === 'mr' ? era.glossDeva : era.gloss;

  // Vedic / classical / medieval / modern have line-art emblems; "all" does not.
  const hasEmblem = era.id !== 'all';

  return (
    <div className="era-banner" aria-label={era.label}>
      {hasEmblem && <Emblem name={era.id} className="era-banner-emblem" size={92} />}
      <div className="era-banner-row">
        {hasEmblem && <Emblem name={era.id} className="era-banner-mark" size={30} />}
        <span className="era-banner-period">{period}</span>
        <h3 className="era-banner-title">
          {lang === 'mr' ? (
            // Marathi: Devanāgarī label only — no script-mixing
            <span className="deva-only">{era.deva}</span>
          ) : (
            <>
              <span>{era.label}</span>
              <span className="era-banner-sep">·</span>
              <span className="deva-only">{era.deva}</span>
            </>
          )}
        </h3>
      </div>
      <p className="era-banner-gloss">{gloss}</p>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function SectionsGrid() {
  const [type, setType] = useState('all');
  const [topic, setTopic] = useState('all');
  const { lang, t } = useLanguage();

  // Restore scroll position when returning to the home page from a section
  useScrollRestoration('home');

  const SECTIONS = lang === 'mr' ? SECTIONS_MR : SECTIONS_EN;
  const FILTERS = lang === 'mr' ? FILTERS_MR : FILTERS_EN;

  // Filter by type and topic only — era grouping replaces the era filter chip
  const filtered = SECTIONS.filter(
    (s) =>
      (type === 'all' || s.type === type || s.type === 'primer') &&
      (topic === 'all' || s.topic === topic)
  );

  const totalVisible = filtered.length;

  function ChipGroup({
    label,
    value,
    options,
    onChange,
  }: {
    label: string;
    value: string;
    options: FilterOption[];
    onChange: (id: string) => void;
  }) {
    return (
      <>
        <span className="grp-label">{label}</span>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className="chip"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
          >
            {o.label}
          </button>
        ))}
      </>
    );
  }

  return (
    <section id="sections" className="frame">
      <div className="shell">
        {/* Section header */}
        <div className="frame-hd">
          <div className="title-block">
            <h2>{t('grid.title')}</h2>
            <p className="grid-lede">{t('grid.lede')}</p>
          </div>
          <div className="meta">
            {t('grid.showing')
              .replace('{count}', num(totalVisible, lang === 'mr'))
              .replace('{total}', num(SECTIONS.length, lang === 'mr'))}
          </div>
        </div>

        {/* Filter chips — type + topic only */}
        <details className="grid-filter">
          <summary>{lang === 'mr' ? 'ठरावीक प्रकारचे विभाग दाखवा' : 'Show only some kinds of sections'}</summary>
          <div className="filter-stack">
            <div className="filter-row">
              <ChipGroup label={t('grid.tag_canon')} value={type} options={FILTERS.type} onChange={setType} />
              <span className="lk-filter-spacer" style={{ flex: 1 }} />
              <ChipGroup label={t('grid.tag_topic')} value={topic} options={FILTERS.topic} onChange={setTopic} />
            </div>
          </div>
        </details>

        {/* Era-grouped cards */}
        {ERAS_META.map((era) => {
          const eraSections = filtered.filter((s) => s.era === era.id);
          if (eraSections.length === 0) return null;

          return (
            <div
              key={era.id}
              id={`era-${era.id}`}
              className="era-group"
              style={{
                marginTop: '2.5rem',
                // Key each era to its own accent so the long library scroll
                // reads as a coloured timeline (matches the Concepts section).
                ...(era.id !== 'all' ? { '--accent': `var(--ac-${era.id})` } : {}),
              } as React.CSSProperties}
            >
              <EraHeader era={era} lang={lang} />

              <div className="cards">
                {eraSections.map((s) => {
                  const imgPath = `/corpus-${s.id}.webp`;
                  return (
                    <Link
                      key={s.id}
                      className="card"
                      href={sectionPath(s)}
                      onClick={() => saveScroll('home')}
                    >
                      <div className="card-thumb">
                        <img
                          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}${imgPath}`}
                          alt={s.title}
                          loading="lazy"
                        />
                      </div>
                      <CornerOrn className="tl" />
                      <CornerOrn className="tr" />
                      <CornerOrn className="bl" />
                      <CornerOrn className="br" />
                      <div className="num">
                        <span>№ {s.n}</span>
                        <span className="tag">{s.tag}</span>
                      </div>
                      <h3>{s.title}</h3>
                      {distinctDeva(s.deva, s.title) && (
                        <div className="deva-name deva-only">{s.deva}</div>
                      )}
                      <p>{s.blurb}</p>
                      <div className="facets">
                        {s.facets.map((f) => (
                          <span key={f} className="facet">{f}</span>
                        ))}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
