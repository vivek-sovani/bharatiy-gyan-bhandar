'use client';

import { useMemo, useState } from 'react';
import { Glyph } from './Ornaments';
import type { Mahavakya } from '@/lib/mahavakya-data';
import { mahavakyaCard } from '@/lib/mahavakya-card';
import { useLanguage } from '@/lib/LanguageContext';
import { useDailyVerse } from '@/lib/useRandomVerse';
import VerseModal from './VerseModal';
import ShareButton from './ShareButton';

const loadAll = () => import('@/lib/mahavakya-data').then((m) => m.MAHAVAKYAS);

export default function TodayMahavakya({ first }: { first: Mahavakya }) {
  const [showModal, setShowModal] = useState(false);
  const { lang, t } = useLanguage();
  const { verse: vakya, next, isToday } = useDailyVerse(first, loadAll);
  const card = useMemo(() => mahavakyaCard(vakya), [vakya]);

  const verseLabel = isToday
    ? `${t('verse.today_mahavakya')} · ${new Date().toLocaleDateString(
        lang === 'mr' ? 'mr-IN' : 'en-GB',
        { day: 'numeric', month: 'long' }
      )}`
    : t('verse.mahavakya_label');

  return (
    <section className="shell hero-shloka">
          <div className="shloka">
            <div className="eyebrow verse-label"><Glyph /> {verseLabel}</div>
            <div className="deva-line deva-only">
              {vakya.deva.split('\n').map((l, i) => (
                <div key={i}>{l}</div>
              ))}
            </div>
            {lang === 'en' && vakya.translit && (
              <div className="translit-line">
                {vakya.translit.split('\n').map((l, i) => (
                  <div key={i}>{l}</div>
                ))}
              </div>
            )}
            <div className="source">
              <span>{vakya.source}</span>
              <span className="verse-actions">
                <button className="trans-btn" onClick={() => setShowModal(true)}>
                  {t('verse.show_explanation')} →
                </button>
                <button className="verse-next" onClick={next} title={t('verse.next')}>
                  ↻ {t('verse.next')}
                </button>
                <ShareButton
                  deva={vakya.deva}
                  translit={vakya.translit}
                  meaning={lang === 'mr' ? vakya.meaningMr : vakya.meaningEn}
                  explanation={lang === 'mr' ? vakya.explanationMr : vakya.explanationEn}
                  source={vakya.source}
                  label={t('verse.mahavakya_label')}
                  card={card}
                />
              </span>
            </div>
          </div>
      <VerseModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={vakya.title}
        deva={vakya.deva}
        translit={vakya.translit}
        meaning={lang === 'mr' ? vakya.meaningMr : vakya.meaningEn}
        explanation={lang === 'mr' ? vakya.explanationMr : vakya.explanationEn}
        source={vakya.source}
        page={vakya.page}
        card={card}
      />
    </section>
  );
}
