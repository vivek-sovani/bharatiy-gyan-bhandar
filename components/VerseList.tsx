'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { VERSES } from '@/lib/verses';

export default function VerseList() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [mood, setMood] = useState<string | null>(null);
  const all = VERSES.flatMap((v) => v[lang].moods.map((_, i) => ({ key: `${v.id}-${i}`, id: v.id, label: v[lang].moods[i] })));
  const chosen = all.find((m) => m.key === mood);
  const shown = chosen ? VERSES.filter((v) => v.id === chosen.id) : VERSES;

  return (
    <main className="verse shell">
      <h1>{mr ? 'आज कोणता श्लोक वाचू?' : 'Which verse do I need today?'}</h1>
      <p className="verse-lede">{mr ? 'मनात काय आहे ते निवडा.' : 'Choose what is on your mind.'}</p>
      <div className="verse-moods" role="group" aria-label={mr ? 'मनात काय आहे' : 'What is on your mind'}>
        {all.map((m) => (
          <button key={m.key} type="button" className="verse-mood" aria-pressed={m.key === mood} onClick={() => setMood(m.key === mood ? null : m.key)}>{m.label}</button>
        ))}
      </div>
      <ul className="verse-list" aria-live="polite">
        {shown.map((v) => (
          <li key={v.id}>
            <Link href={`/verses/${v.id}/`}>
              <span className="verse-list-deva deva-only" lang="sa">{v.deva[0]}</span>
              <span className="verse-list-title">{v[lang].title}</span>
              <span className="verse-list-about">{v[lang].meaning}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
