'use client';

import { distinctDeva } from '@/lib/deva';
import Link from 'next/link';
import { CornerOrn, Glyph } from './Ornaments';
import { UPANISHADS_DETAILS as DETAILS_EN } from '@/lib/upanishads-data';
import { UPANISHADS_DETAILS as DETAILS_MR } from '@/lib/upanishads-data_mr';
import type { TopicContexts } from '@/lib/topic-contexts';
import TopicWorld from './TopicWorld';
import OpenHand from './OpenHand';
import BladeOfGrass from './BladeOfGrass';
import ChariotOfYou from './ChariotOfYou';
import SixRings from './SixRings';
import TwoBirds from './TwoBirds';
import MouthAndSilence from './MouthAndSilence';
import BhriguKeepsAsking from './BhriguKeepsAsking';
import WhoMovesIn from './WhoMovesIn';
import SaltInWater from './SaltInWater';
import LightsGoOut from './LightsGoOut';
import { useLanguage } from '@/lib/LanguageContext';

const GLANCE: Record<string, React.ReactNode> = {
  isha: <OpenHand />,
  kena: <BladeOfGrass />,
  katha: <ChariotOfYou />,
  prashna: <SixRings />,
  mundaka: <TwoBirds />,
  mandukya: <MouthAndSilence />,
  taittiriya: <BhriguKeepsAsking />,
  aitareya: <WhoMovesIn />,
  chandogya: <SaltInWater />,
  brihad: <LightsGoOut />,
};

export default function UpanishadDetail({ id, contexts }: { id: string; contexts: TopicContexts }) {
  const { lang, t } = useLanguage();

  const DETAILS = lang === 'mr' ? DETAILS_MR : DETAILS_EN;
  const data = DETAILS[id] || DETAILS_EN[id];

  if (!data) {
    return (
      <section className="sec-hero">
        <div className="shell">
          <h2>Upaniṣad not found</h2>
        </div>
      </section>
    );
  }

  // Get other Upanishads for cross-navigation
  const allUpanishads = Object.values(DETAILS);
  const otherUpanishads = allUpanishads.filter((u) => u.id !== id);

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
      {/* Core Ideas / Sections */}
      <section className="frame" style={{ background: 'var(--paper-deep)' }}>
        <div className="shell">
          <div className="frame-hd">
            <div className="title-block">
              <div className="eyebrow"><Glyph /> {lang === 'mr' ? 'मुख्य विचार' : 'Main ideas'}</div>
              <h2>{lang === 'mr' ? `${data.title}: काय सांगितले आहे?` : `What the ${data.title} says`}</h2>
            </div>
          </div>
          <div className="sec-grid" style={{ marginTop: '1.5rem' }}>
            {data.coreIdeas.map((idea, i) => (
              <article key={i} className="sec-grid-item" style={{ minHeight: 'auto', padding: '1.5rem' }}>
                <div className="ord" style={{ marginBottom: '0.5rem' }}>
                  <span>№ {String(i + 1).padStart(2, '0')}</span>
                </div>
                <h4 aria-level={3} style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--ink)' }}>
                  {idea.name}
                </h4>
                <p style={{ fontSize: '0.94rem', color: 'var(--ink-soft)', marginTop: '0.5rem', marginBottom: 0, flex: 1 }}>
                  {idea.desc}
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
              <div className="eyebrow"><Glyph /> {lang === 'mr' ? 'संकल्पना' : 'Key concepts'}</div>
              <h2>{lang === 'mr' ? 'माहीत असावेत असे शब्द' : 'Words worth knowing'}</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '1.5rem' }}>
            {data.concepts.map((concept, i) => (
              <div key={i} style={{ borderLeft: '3px solid var(--gold-deep)', paddingLeft: '1.25rem' }}>
                <div className="eyebrow" style={{ color: 'var(--gold-deep)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  {distinctDeva(concept.deva, concept.name) && (<span className="deva-only" style={{ fontSize: '0.95rem', color: 'var(--maroon)' }}>{concept.deva}</span>)}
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
              <Link href="/upanishads/">{lang === 'mr' ? 'मुख्य उपनिषदे' : 'The Upaniṣads'}</Link>
              <span className="sep">→</span>
              <span className="cur">{data.title}</span>
            </div>
            {distinctDeva(data.deva, data.title) && (<span className="deva-only" style={{ fontSize: '2.5rem', color: 'var(--maroon)', marginTop: '1.2rem', display: 'block' }}>
              {data.deva}
            </span>)}
            <h1 style={{ marginTop: '0.2rem' }}>{data.title}</h1>
            <div className="epithet" style={{ fontSize: '1.25rem', marginTop: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>{lang === 'mr' ? 'वेद: ' : 'Veda Association: '}</span>
              <span style={{ fontFamily: 'var(--font-deva)', color: 'var(--maroon)' }}>{data.vedaAssociation}</span>
            </div>
            <p className="lede" style={{ marginTop: '1.5rem', maxWidth: '64ch' }}>
              {data.focus}
            </p>
          </div>
          <div className="sec-hero-img-wrap" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'var(--paper-deep)' }}>
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/corpus-upanishads.webp`}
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
        <>
      {/* Main Content & Verse Section */}
      <section className="frame">
        <div className="shell">
          <div className="sec-panel">
            <div className="sec-panel-l">
              <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Glyph /> {lang === 'mr' ? 'उपनिषदाचा परिचय' : 'Upaniṣad Profile'}
              </div>
              
              <dl className="sec-kv" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
                <div className="sec-kv-row">
                  <dt>{lang === 'mr' ? 'कोणत्या वेदातील' : 'Associated Veda'}</dt>
                  <dd style={{ fontFamily: 'var(--font-deva)', color: 'var(--maroon)' }}>{data.vedaAssociation}</dd>
                </div>
                <div className="sec-kv-row">
                  <dt>{lang === 'mr' ? 'श्लोक / खंड' : 'Size / Verses'}</dt>
                  <dd>{data.versesCount}</dd>
                </div>
                <div className="sec-kv-row">
                  <dt>{lang === 'mr' ? 'मुख्य विचार' : 'Core Focus'}</dt>
                  <dd>{data.focus}</dd>
                </div>
              </dl>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {data.explanation.map((para, idx) => (
                  <p key={idx} style={{ fontSize: '1.08rem', lineHeight: '1.65', color: 'var(--ink-soft)', margin: 0 }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {openingVerse}
          </div>
        </div>
      </section>
      {working}
        </>
      )}

      {/* See Also / Cross-Navigation */}
      <section className="see-also" style={{ background: 'var(--paper-deep)' }}>
        <div className="shell">
          <h4 aria-level={3}>{lang === 'mr' ? 'इतर उपनिषदे पाहा' : 'Explore Other Upaniṣads'}</h4>
          <div className="see-grid">
            {otherUpanishads.map((u) => (
              <Link key={u.id} className="see-link" href={`/upanishads/${u.id}/`}>
                <span>
                  <span className="ttl">{u.title}</span>
                  {distinctDeva(u.deva, u.title) && (<><br />
                  <span className="ttl-de deva-only" style={{ color: 'var(--maroon)', fontSize: '0.92rem' }}>{u.deva}</span></>)}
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
