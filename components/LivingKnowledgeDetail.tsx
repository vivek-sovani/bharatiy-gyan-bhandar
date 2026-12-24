'use client';

import Link from 'next/link';
import { CornerOrn, Glyph } from './Ornaments';
import { LIVING_KNOWLEDGE, LK_DOMAIN_META, type Gift } from '@/lib/living-knowledge-data';
import { LIVING_KNOWLEDGE as LIVING_KNOWLEDGE_MR, LK_DOMAIN_META as LK_DOMAIN_META_MR } from '@/lib/living-knowledge-data_mr';
import TopicWorld from './TopicWorld';
import SamePieceThenAndNow from './SamePieceThenAndNow';
import SkinOfIron from './SkinOfIron';
import FourLegsOfTreatment from './FourLegsOfTreatment';
import NameForManySounds from './NameForManySounds';
import ShadowPlay from './ShadowPlay';
import DotInTheGap from './DotInTheGap';
import PiDigits from './PiDigits';
import KnottedRope from './KnottedRope';
import HowSmall from './HowSmall';
import SmokeOnTheHill from './SmokeOnTheHill';
import SixHandsOneElephant from './SixHandsOneElephant';
import WhoIsMoving from './WhoIsMoving';
import MonthThatSlips from './MonthThatSlips';
import SeasonWheel from './SeasonWheel';
import BodyClock from './BodyClock';
import SixTastes from './SixTastes';
import MoonInThePond from './MoonInThePond';
import BringItBack from './BringItBack';
import BhriguKeepsAsking from './BhriguKeepsAsking';
import SameBroom from './SameBroom';
import ThreeRopes from './ThreeRopes';
import RopeInTheDark from './RopeInTheDark';
import WeaveTheWords from './WeaveTheWords';
import TwentyTwoSteps from './TwentyTwoSteps';
import CurdAndCrows from './CurdAndCrows';
import MonkeyAndCrocodile from './MonkeyAndCrocodile';
import AKingsDay from './AKingsDay';
import WhoSitsWhere from './WhoSitsWhere';
import TableAndLamp from './TableAndLamp';
import WhatYouCarry from './WhatYouCarry';
import TruthAtTheCrossroads from './TruthAtTheCrossroads';
import LivingTry from './LivingTry';
import { LIVING_TRY } from '@/lib/living-try';
import { TOPIC_CONTEXT as CONTEXT_EN } from '@/lib/topic-context';
import { TOPIC_CONTEXT as CONTEXT_MR } from '@/lib/topic-context_mr';
import { useLanguage } from '@/lib/LanguageContext';
import { enterLibrary } from '@/lib/home-mode';

const GLANCE: Record<string, React.ReactNode> = {
  chess: <SamePieceThenAndNow />,
  'iron-pillar': <SkinOfIron />,
  'charaka-medicine': <FourLegsOfTreatment />,
  'panini-grammar': <NameForManySounds />,
  eclipses: <ShadowPlay />,
  zero: <DotInTheGap />,
};

// Topics already told in full elsewhere: show that text and figure, and link to its own page.
const TWIN: Record<string, { key: string; path: string; glance: React.ReactNode }> = {
  calculus: { key: 'kerala', path: '/sciences/kerala/', glance: <PiDigits /> },
  'sulba-sutras': { key: 'sciences/shulba', path: '/sciences/shulba/', glance: <KnottedRope /> },
  atom: { key: 'darshanas/vaisheshika', path: '/darshanas/vaisheshika/', glance: <HowSmall /> },
  'nyaya-logic': { key: 'darshanas/nyaya', path: '/darshanas/nyaya/', glance: <SmokeOnTheHill /> },
  'many-valued-logic': { key: 'nastika-darshanas/jaina', path: '/nastika-darshanas/jaina/', glance: <SixHandsOneElephant /> },
  'earth-rotation': { key: 'sciences/aryabhata', path: '/sciences/aryabhata/', glance: <WhoIsMoving /> },
  panchanga: { key: 'vedangas/jyotisha', path: '/vedangas/jyotisha/', glance: <MonthThatSlips /> },
  'preventive-medicine': { key: 'ayurveda', path: '/upavedas/ayurveda/', glance: <SeasonWheel /> },
  dinacharya: { key: 'lifestyle/dinacharya', path: '/lifestyle/dinacharya/', glance: <BodyClock /> },
  'food-as-medicine': { key: 'lifestyle/ayurveda', path: '/lifestyle/ayurveda/', glance: <SixTastes /> },
  'yoga-eight-limbs': { key: 'darshanas/yoga', path: '/darshanas/yoga/', glance: <MoonInThePond /> },
  meditation: { key: 'lifestyle/yoga', path: '/lifestyle/yoga/', glance: <BringItBack /> },
  'layered-psyche': { key: 'upanishads/taittiriya', path: '/upanishads/taittiriya/', glance: <BhriguKeepsAsking /> },
  'karma-yoga': { key: 'gita/karma', path: '/gita/karma/', glance: <SameBroom /> },
  gunas: { key: 'darshanas/sankhya', path: '/darshanas/sankhya/', glance: <ThreeRopes /> },
  'self-inquiry': { key: 'vedanta-schools/advaita', path: '/vedanta-schools/advaita/', glance: <RopeInTheDark /> },
  phonetics: { key: 'vedangas/shiksha', path: '/vedangas/shiksha/', glance: <WeaveTheWords /> },
  'raga-natyashastra': { key: 'gandharvaveda', path: '/upavedas/gandharvaveda/', glance: <TwentyTwoSteps /> },
  'mimamsa-hermeneutics': { key: 'darshanas/mimamsa', path: '/darshanas/mimamsa/', glance: <CurdAndCrows /> },
  panchatantra: { key: 'subhashita/panchatantra', path: '/subhashita/panchatantra/', glance: <MonkeyAndCrocodile /> },
  arthashastra: { key: 'arthashastra', path: '/arthashastra/', glance: <AKingsDay /> },
  vastu: { key: 'yantra/vastu-mandala', path: '/yantra/vastu-mandala/', glance: <WhoSitsWhere /> },
  purusharthas: { key: 'lifestyle/purushartha', path: '/lifestyle/purushartha/', glance: <TableAndLamp /> },
  ashrama: { key: 'lifestyle/ashrama', path: '/lifestyle/ashrama/', glance: <WhatYouCarry /> },
  'dharma-ethics': { key: 'lifestyle/dharma', path: '/lifestyle/dharma/', glance: <TruthAtTheCrossroads /> },
};

export default function LivingKnowledgeDetail({ id }: { id: string }) {
  const { lang, t } = useLanguage();

  const gifts = lang === 'mr' ? LIVING_KNOWLEDGE_MR : LIVING_KNOWLEDGE;
  const domainMeta = lang === 'mr' ? LK_DOMAIN_META_MR : LK_DOMAIN_META;

  const gift: Gift | undefined = gifts.find((g) => g.id === id) || LIVING_KNOWLEDGE.find((g) => g.id === id);
  if (!gift) return null;

  const domain = domainMeta.find((d) => d.id === gift.domain);
  const domainHref = `/#lk-domain-${gift.domain}`;
  const isPlaceholder = gift.what.includes('Phase II') || gift.what.includes('लवकरच');

  const twin = TWIN[id];
  const context = (lang === 'mr' ? CONTEXT_MR : CONTEXT_EN)[twin?.key ?? `living-knowledge/${id}`];
  const working = (
    <section className="frame" style={{ background: 'var(--paper-deep)' }}>
      <div className="shell">
        <div className="frame-hd">
          <div className="title-block">
            <div className="eyebrow"><Glyph /> {lang === 'mr' ? 'थोडक्यात' : 'In short'}</div>
            <h2>{gift.name}</h2>
          </div>
        </div>
        <div className="sec-grid" style={{ marginTop: '1.5rem' }}>
          {[[t('lk.what'), gift.what], [t('lk.when'), gift.when], [t('lk.how'), gift.how]].map(([label, text]) => (
            <article key={label} className="sec-grid-item" style={{ minHeight: 'auto', padding: '1.5rem' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--ink)' }}>{label}</h4>
              <p style={{ fontSize: '0.98rem', color: 'var(--ink-soft)', marginTop: '0.5rem', marginBottom: 0, flex: 1 }}>{text}</p>
            </article>
          ))}
        </div>
        {twin && (
          <p style={{ marginTop: '1.5rem' }}>
            <Link href={twin.path}>{lang === 'mr' ? 'ग्रंथालयातले मूळ पान पाहा →' : 'See the main page in the library →'}</Link>
          </p>
        )}
      </div>
    </section>
  );
  const sourceVerse = gift.source && (
    <aside className="sec-aside">
      <div className="eyebrow" style={{ color: 'var(--gold-deep)' }}>{lang === 'mr' ? 'मूळ वचन' : 'The source, quoted'}</div>
      <div className="sec-shloka" style={{ marginTop: '0.6rem' }}>
        <CornerOrn className="tl" />
        <CornerOrn className="tr" />
        <CornerOrn className="bl" />
        <CornerOrn className="br" />
        <div className="deva-line deva-only" style={{ fontSize: '1.2rem', lineHeight: '1.7', whiteSpace: 'pre-line' }}>{gift.source.deva}</div>
        <p className="trans" style={{ marginTop: '1rem', fontStyle: 'italic', fontSize: '0.98rem' }}>{gift.source.trans}</p>
        <div className="cite" style={{ marginTop: '1rem', fontWeight: 600 }}>{gift.source.cite}</div>
      </div>
    </aside>
  );

  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="sec-hero">
        <div className="shell sec-hero-inner">
          <div className="sec-hero-copy">
            <div className="sec-crumb">
              <Link href="/">{t('detail.library')}</Link>
              <span className="sep">→</span>
              <Link href={domainHref} onClick={enterLibrary}>{t('lk.title_short')}</Link>
              <span className="sep">→</span>
              <span className="cur">{gift.name}</span>
            </div>

            <span
              className="deva-only"
              style={{
                fontFamily: 'var(--font-deva)',
                fontSize: '2.5rem',
                color: 'var(--maroon)',
                marginTop: '1.2rem',
                display: 'block',
              }}
            >
              {gift.deva}
            </span>

            <h1 style={{ marginTop: '0.2rem', fontStyle: 'italic', fontWeight: 500 }}>
              {gift.name}
            </h1>

            <p
              className="lede"
              style={{ marginTop: '1rem', maxWidth: '64ch', color: 'var(--ink-soft)', fontSize: '1.08rem' }}
            >
              {gift.blurb}
            </p>

            {gift.debated && (
              <div
                className="eyebrow"
                style={{ marginTop: '1rem', color: 'var(--gold-deep)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Glyph /> {t('lk.debated')}
              </div>
            )}
          </div>

          <div
            className="sec-hero-img-wrap"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--paper-deep)' }}
          >
            {/* Domain seal shown as a large ornamental glyph — no image asset needed */}
            <div
              style={{
                fontFamily: 'var(--font-deva)',
                fontSize: 'clamp(4rem, 10vw, 8rem)',
                color: 'var(--maroon)',
                opacity: 0.35,
                lineHeight: 1,
                userSelect: 'none',
              }}
              aria-hidden
            >
              {gift.seal}
            </div>
          </div>
        </div>
      </section>

      {context ? (
        <TopicWorld ctx={context} glance={twin?.glance ?? GLANCE[id] ?? (LIVING_TRY[id] && <LivingTry id={id} />)} source={sourceVerse} working={working} workingLabel={lang === 'mr' ? 'थोडक्यात' : 'In short'} />
      ) : (
      <section className="frame">
        <div className="shell">
          <div className="sec-panel">
            <div className="sec-panel-l">

              {/* What it is */}
              <div style={{ marginBottom: '2rem' }}>
                <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
                  <Glyph /> {t('lk.what')}
                </div>
                <p style={{ fontSize: '1.08rem', lineHeight: '1.7', color: 'var(--ink-soft)', margin: 0 }}>
                  {gift.what}
                </p>
              </div>

              {/* When it emerged */}
              <div style={{ marginBottom: '2rem' }}>
                <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
                  <Glyph /> {t('lk.when')}
                </div>
                <p style={{ fontSize: '1.08rem', lineHeight: '1.7', color: 'var(--ink-soft)', margin: 0 }}>
                  {gift.when}
                </p>
              </div>

              {/* How it applies today */}
              <div>
                <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
                  <Glyph /> {t('lk.how')}
                </div>
                <p style={{ fontSize: '1.08rem', lineHeight: '1.7', color: 'var(--ink-soft)', margin: 0 }}>
                  {gift.how}
                </p>
              </div>

            </div>

            {/* Aside */}
            <aside className="sec-aside">
              <div className="sec-shloka" style={{ position: 'relative' }}>
                <CornerOrn className="tl" />
                <CornerOrn className="tr" />
                <CornerOrn className="bl" />
                <CornerOrn className="br" />

                {/* Domain */}
                {domain && (
                  <div style={{ marginBottom: '1.2rem' }}>
                    <div className="eyebrow" style={{ color: 'var(--gold-deep)', marginBottom: '0.4rem' }}>
                      {lang === 'mr' ? 'क्षेत्र' : 'Domain'}
                    </div>
                    <div
                      className="deva-only"
                      style={{ fontFamily: 'var(--font-deva)', color: 'var(--maroon)', fontSize: '1.1rem', marginBottom: '0.15rem' }}
                    >
                      {domain.deva}
                    </div>
                    {lang !== 'mr' && (
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>{domain.label}</div>
                    )}
                    <p style={{ color: 'var(--ink-soft)', fontSize: '0.9rem', marginTop: '0.4rem', margin: '0.4rem 0 0' }}>
                      {domain.gloss}
                    </p>
                  </div>
                )}

                {/* Phase II notice — only when content is not yet written */}
                {isPlaceholder && (
                  <div style={{ borderTop: '1px solid var(--rule)', paddingTop: '1rem', marginTop: '1rem' }}>
                    <p style={{ color: 'var(--ink-faint)', fontSize: '0.88rem', fontStyle: 'italic', margin: 0 }}>
                      {t('lk.phase2')}
                    </p>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
      )}

      {/* ── Back link ────────────────────────────────── */}
      <section className="see-also">
        <div className="shell">
          <h4>{lang === 'mr' ? 'नेव्हिगेशन' : 'Navigation'}</h4>
          <div className="see-grid">
            <Link className="see-link" href={domainHref} onClick={enterLibrary}>
              <span>
                <span className="ttl">
                  {lang === 'mr'
                    ? `← ${domain?.deva ?? t('lk.title_short')} मधील इतर योगदाने पाहा`
                    : `← Explore more in ${domain?.label ?? t('lk.title_short')}`}
                </span>
              </span>
              <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
