'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { mahavakyaCard } from '@/lib/mahavakya-card';
import { CARDS } from '@/lib/verse-cards';
import { dailyIndex } from '@/lib/useRandomVerse';
import { OPEN_VERSE_EVENT, consumePendingOpen, initNotifications, isNativeApp, loadVerses } from '@/lib/notifications';
import { aboutShatakas, subhashitSource } from '@/lib/subhashit-source';
import VerseModal from './VerseModal';

type Target = 'daily-mahavakya' | 'daily-subhashita';

// Tapping a daily-verse notification (Android app) opens that verse's explanation. It lives in the
// layout, not on the home page, so it works whichever page the app lands on: the home page hides its
// library in path-first mode and sends a reader mid-path straight into the path, so a modal owned by
// those sections would never appear.
export default function NotificationVerse() {
  const { lang } = useLanguage();
  const [target, setTarget] = useState<Target | null>(null);
  const [verses, setVerses] = useState<Awaited<ReturnType<typeof loadVerses>> | null>(null);

  useEffect(() => {
    if (!isNativeApp()) return;
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent).detail;
      if (d === 'daily-mahavakya' || d === 'daily-subhashita') setTarget(d);
    };
    window.addEventListener(OPEN_VERSE_EVENT, onOpen);
    initNotifications();
    // A cold start can deliver the tap before this mounted.
    for (const t of ['daily-mahavakya', 'daily-subhashita'] as const) if (consumePendingOpen(t)) setTarget(t);
    return () => window.removeEventListener(OPEN_VERSE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (target && !verses) loadVerses().then(setVerses, () => setTarget(null));
  }, [target, verses]);

  if (!target || !verses) return null;
  const mr = lang === 'mr';
  const close = () => setTarget(null);

  if (target === 'daily-mahavakya') {
    const v = verses.mahavakyas[dailyIndex(verses.mahavakyas.length)];
    return (
      <VerseModal open onClose={close} title={v.title} deva={v.deva} translit={v.translit}
        meaning={mr ? v.meaningMr : v.meaningEn} explanation={mr ? v.explanationMr : v.explanationEn} source={v.source} page={v.page} card={mahavakyaCard(v)} />
    );
  }
  const v = verses.subhashits[dailyIndex(verses.subhashits.length)];
  const card = CARDS.find((c) => c.subhashit === v.id);
  return (
    <VerseModal open onClose={close} deva={v.deva} translit={v.translit}
      meaning={mr ? v.meaningMr : v.meaningEn} explanation={mr ? v.explanationMr : v.explanationEn} source={subhashitSource(v, lang)} page={card?.id} more={aboutShatakas(lang)} card={card} />
  );
}
