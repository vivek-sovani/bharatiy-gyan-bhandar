'use client';

import { useState } from 'react';
import { Mandala, Glyph } from './Ornaments';
import type { Subhashit } from '@/lib/subhashit-data';
import { useLanguage } from '@/lib/LanguageContext';
import { useDailyVerse } from '@/lib/useRandomVerse';
import VerseModal from './VerseModal';
import ShareButton from './ShareButton';
import { aboutShatakas, subhashitSource } from '@/lib/subhashit-source';
import type { Card } from '@/lib/verse-cards';

type Shown = Subhashit & { card?: Card };

const loadAll = async (): Promise<Shown[]> => {
  const [m, c] = await Promise.all([import('@/lib/subhashit-data'), import('@/lib/verse-cards')]);
  const cards = new Map(c.CARDS.map((x) => [x.subhashit, x]));
  return m.SUBHASHITS.map((s) => ({ ...s, card: cards.get(s.id) }));
};

export default function DailyStrip({ first }: { first: Subhashit }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const { lang, t } = useLanguage();
  const [showModal, setShowModal] = useState(false);
  const { verse: sub, next, isToday } = useDailyVerse<Shown>(first, loadAll);
  const meaning = lang === 'mr' ? sub.meaningMr : sub.meaningEn;
  const source = subhashitSource(sub, lang);
  const verseLabel = isToday
    ? `${t('verse.today_subhashit')} · ${new Date().toLocaleDateString(
        lang === 'mr' ? 'mr-IN' : 'en-GB',
        { day: 'numeric', month: 'long' }
      )}`
    : t('verse.subhashit_label');

  return (
    <section
      id="daily"
      className="strip"
      style={{
        '--strip-bg': `url(${basePath}/wisdom-strip.webp)`,
      } as React.CSSProperties}
    >
      <div className="shell strip-inner">
        <Mandala className="mandala" />
        <div className="quote">
          <span className="eyebrow verse-label"><Glyph /> {verseLabel}</span>
          <span className="deva-block">{sub.deva}</span>
          {lang === 'en' && sub.translit && (
            <span className="translit-line">{sub.translit}</span>
          )}
          <span>{meaning}</span>
        </div>
        <div className="strip-meta">
          <div className="attrib">{source}</div>
          <div className="strip-actions">
            <button className="trans-btn" onClick={() => setShowModal(true)}>
              {t('verse.show_explanation')} →
            </button>
            <button className="verse-next" onClick={next} title={t('verse.next')}>
              ↻ {t('verse.next')}
            </button>
            <ShareButton
              deva={sub.deva}
              translit={sub.translit}
              meaning={meaning}
              explanation={lang === 'mr' ? sub.explanationMr : sub.explanationEn}
              source={source}
              label={t('verse.subhashit_label')}
              card={sub.card}
            />
          </div>
        </div>
      </div>

      <VerseModal
        open={showModal}
        onClose={() => setShowModal(false)}
        deva={sub.deva}
        translit={sub.translit}
        meaning={meaning}
        explanation={lang === 'mr' ? sub.explanationMr : sub.explanationEn}
        source={source}
        page={sub.card?.id}
        more={aboutShatakas(lang)}
        card={sub.card}
      />
    </section>
  );
}
