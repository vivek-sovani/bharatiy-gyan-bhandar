'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mandala, Glyph } from './Ornaments';
import type { Subhashit } from '@/lib/subhashit-data';
import { useLanguage } from '@/lib/LanguageContext';
import { useDailyVerse } from '@/lib/useRandomVerse';
import VerseModal from './VerseModal';
import ShareButton from './ShareButton';

type Shown = Subhashit & { cardId?: string };

const loadAll = async (): Promise<Shown[]> => {
  const [m, c] = await Promise.all([import('@/lib/subhashit-data'), import('@/lib/verse-cards')]);
  const ids = new Map(c.CARDS.map((x) => [x.subhashit, x.id]));
  return m.SUBHASHITS.map((s) => ({ ...s, cardId: ids.get(s.id) }));
};

export default function DailyStrip({ first }: { first: Subhashit }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const { lang, t } = useLanguage();
  const [showModal, setShowModal] = useState(false);
  const { verse: sub, next, isToday } = useDailyVerse<Shown>(first, loadAll);
  const meaning = lang === 'mr' ? sub.meaningMr : sub.meaningEn;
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
          <div className="attrib">{sub.source}</div>
          <div className="strip-actions">
            <button className="trans-btn" onClick={() => setShowModal(true)}>
              {t('verse.show_explanation')} →
            </button>
            <button className="verse-next" onClick={next} title={t('verse.next')}>
              ↻ {t('verse.next')}
            </button>
            {sub.cardId && (
              <Link className="verse-next" href={`/verses/cards/#${sub.cardId}`}>
                {lang === 'mr' ? 'चित्र पाठवा' : 'Send as a picture'}
              </Link>
            )}
            <ShareButton
              deva={sub.deva}
              translit={sub.translit}
              meaning={meaning}
              explanation={lang === 'mr' ? sub.explanationMr : sub.explanationEn}
              source={sub.source}
              label={t('verse.subhashit_label')}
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
        source={sub.source}
        page={sub.cardId}
      />
    </section>
  );
}
