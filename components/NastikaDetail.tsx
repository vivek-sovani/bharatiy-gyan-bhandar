'use client';

import { distinctDeva } from '@/lib/deva';
import Link from 'next/link';
import { CornerOrn, Glyph } from './Ornaments';
import { NASTIKA_DETAILS as DETAILS_EN } from '@/lib/nastika-data';
import { NASTIKA_DETAILS as DETAILS_MR } from '@/lib/nastika-data_mr';
import type { TopicContexts } from '@/lib/topic-contexts';
import TopicWorld from './TopicWorld';
import WhereDoesRedComeFrom from './WhereDoesRedComeFrom';
import WhereIsTheChariot from './WhereIsTheChariot';
import SixHandsOneElephant from './SixHandsOneElephant';
import { useLanguage } from '@/lib/LanguageContext';

const GLANCE: Record<string, React.ReactNode> = {
  jaina: <SixHandsOneElephant />,
  bauddha: <WhereIsTheChariot />,
  carvaka: <WhereDoesRedComeFrom />,
};

export default function NastikaDetail({ id, contexts }: { id: string; contexts: TopicContexts }) {
  const { lang, t } = useLanguage();

  const DETAILS = lang === 'mr' ? DETAILS_MR : DETAILS_EN;
  const data = DETAILS[id] || DETAILS_EN[id];

  if (!data) {
    return (
      <section className="sec-hero">
        <div className="shell">
          <h2>Nāstika school not found</h2>
        </div>
      </section>
    );
  }

  // Get other Nastika schools for cross-navigation
  const allNastikas = Object.values(DETAILS);
  const otherNastikas = allNastikas.filter((n) => n.id !== id);

  const context = contexts[lang];

  const openingVerse = (
            <aside className="sec-aside">
              <div className="eyebrow" style={{ color: 'var(--gold-deep)' }}>{t('detail.the_opening')}</div>
              <div className="sec-shloka" style={{ marginTop: '0.6rem' }}>
                <CornerOrn className="tl" />
                <CornerOrn className="tr" />
                <CornerOrn className="bl" />
                <CornerOrn className="br" />
                <div className="deva-line deva-only" style={{ fontSize: '1.35rem', lineHeight: '1.7', whiteSpace: 'pre-line' }}>
                  {data.verse.deva}
                </div>
                {lang === 'en' && (
                  <div className="translit-line" style={{ marginTop: '0.8rem', whiteSpace: 'pre-line' }}>
                    {data.verse.translit}
                  </div>
                )}
                <p className="trans" style={{ marginTop: '1rem', fontStyle: 'italic', fontSize: '0.98rem' }}>
                  {data.verse.trans}
                </p>
                <div className="cite" style={{ marginTop: '1rem', fontWeight: 600 }}>{data.verse.cite}</div>
              </div>
            </aside>
  );

  const working = (
    <>
      <section className="frame">
        <div className="shell">
          <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Glyph /> {lang === 'mr' ? 'दर्शनाचा परिचय' : 'School Profile'}
          </div>
          
          <dl className="sec-kv" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <div className="sec-kv-row">
              <dt>{lang === 'mr' ? 'प्रणेते / संस्थापक' : 'Founder/Key Sage'}</dt>
              <dd>{data.founder}</dd>
            </div>
            <div className="sec-kv-row">
              <dt>{lang === 'mr' ? 'प्रमाण ग्रंथ' : 'Key Literature'}</dt>
              <dd>{data.texts}</dd>
            </div>
            <div className="sec-kv-row">
              <dt>{lang === 'mr' ? 'ज्ञान कशाने मिळते?' : 'How we know'}</dt>
              <dd>{data.epistemology}</dd>
            </div>
            <div className="sec-kv-row">
              <dt>{lang === 'mr' ? 'खरे काय आहे?' : 'What is real'}</dt>
              <dd>{data.metaphysics}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Sub-schools Section */}
      <section className="frame" style={{ background: 'var(--paper-deep)' }}>
        <div className="shell">
          <div className="frame-hd">
            <div className="title-block">
              <div className="eyebrow"><Glyph /> {lang === 'mr' ? 'संप्रदाय व शाखा' : 'Sub-schools & Traditions'}</div>
              <h2>{lang === 'mr' ? `${data.title} दर्शनातील मुख्य संप्रदाय` : `Key Sub-schools of ${data.title}`}</h2>
            </div>
          </div>
          <div className="sec-grid" style={{ marginTop: '1.5rem' }}>
            {data.schools.map((school, i) => (
              <article key={i} className="sec-grid-item" style={{ minHeight: 'auto', padding: '1.5rem' }}>
                <div className="ord" style={{ marginBottom: '0.5rem' }}>
                  <span>№ {String(i + 1).padStart(2, '0')}</span>
                </div>
                <h4 aria-level={3} style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--ink)' }}>
                  {school.name}
                </h4>
                <p style={{ fontSize: '0.94rem', color: 'var(--ink-soft)', marginTop: '0.5rem', marginBottom: 0, flex: 1 }}>
                  {school.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Key Concepts Section */}
      <section className="frame">
        <div className="shell">
          <div className="frame-hd">
            <div className="title-block">
              <div className="eyebrow"><Glyph /> {lang === 'mr' ? 'प्रमुख सिद्धांत' : 'Key Principles'}</div>
              <h2>{lang === 'mr' ? 'तीन महत्त्वाच्या कल्पना' : 'Three key ideas'}</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '1.5rem' }}>
            {data.concepts.map((concept, i) => (
              <div key={i} style={{ borderLeft: '3px solid var(--gold-deep)', paddingLeft: '1.25rem' }}>
                <div className="eyebrow" style={{ color: 'var(--gold-deep)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  {lang === 'en' && <span className="deva-only" style={{ fontSize: '0.95rem', color: 'var(--maroon)' }}>{concept.deva}</span>}
                  <span>{concept.name}</span>
                </div>
                <p style={{ marginTop: '0.5rem', color: 'var(--ink-soft)', fontSize: '0.96rem', lineHeight: '1.5', marginBottom: 0 }}>
                  {concept.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  return (
    <>
      {/* Hero Section */}
      <section className="sec-hero">
        <div className="shell sec-hero-inner">
          <div className="sec-hero-copy">
            <div className="sec-crumb">
              <Link href="/library/">{t('detail.library')}</Link>
              <span className="sep">→</span>
              <Link href="/nastika-darshanas/">{lang === 'mr' ? 'नास्तिक दर्शने' : 'The Nāstika Darśanas'}</Link>
              <span className="sep">→</span>
              <span className="cur">{data.title}</span>
            </div>
            {distinctDeva(data.deva, data.title) && (<span className="deva-only" style={{ fontSize: '2.5rem', color: 'var(--maroon)', marginTop: '1.2rem', display: 'block' }}>
              {data.deva}
            </span>)}
            <h1 style={{ marginTop: '0.2rem' }}>{data.title}</h1>
            <div className="epithet" style={{ fontSize: '1.25rem', marginTop: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>{lang === 'mr' ? 'आचार्य: ' : 'Teacher: '}</span>
              <span style={{ fontFamily: 'var(--font-deva)', color: 'var(--maroon)' }}>{data.founder}</span>
            </div>
            {data.explanation.map((para, i) => (
              <p key={i} className="lede" style={{ marginTop: i ? '0.9rem' : '1.5rem', maxWidth: '64ch' }}>{para}</p>
            ))}
          </div>
          <div className="sec-hero-img-wrap" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'var(--paper-deep)' }}>
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/corpus-nastika-darshanas.webp`}
              alt={data.title}
              fetchPriority="high"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </div>
      </section>

      {context ? (
        <TopicWorld ctx={context} glance={GLANCE[id]} source={openingVerse} working={working} workingLabel={lang === 'mr' ? 'मुख्य विचार' : 'Main ideas'} />
      ) : (
        working
      )}

      {/* See Also / Cross-Navigation */}
      <section className="see-also" style={{ background: 'var(--paper-deep)' }}>
        <div className="shell">
          <h4 aria-level={3}>{lang === 'mr' ? 'इतर नास्तिक दर्शने पाहा' : 'Explore Other Nāstika Darśanas'}</h4>
          <div className="see-grid">
            {otherNastikas.map((n) => (
              <Link key={n.id} className="see-link" href={`/nastika-darshanas/${n.id}/`}>
                <span>
                  <span className="ttl">{n.title}</span>
                  {distinctDeva(n.deva, n.title) && (<><br />
                  <span className="ttl-de deva-only" style={{ color: 'var(--maroon)', fontSize: '0.92rem' }}>{n.deva}</span></>)}
                </span>
                <span className="arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
