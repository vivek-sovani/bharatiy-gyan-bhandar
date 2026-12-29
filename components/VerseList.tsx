'use client';

import { distinctDeva } from '@/lib/deva';
import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { MOODS, type Mood, type Verse } from '@/lib/verses/types';

type Line = { title: string; meaning: string };
export type ListedVerse = Pick<Verse, 'id' | 'kind' | 'moods'> & { deva: string; mr: Line; en: Line };

const KINDS = [
  { kind: 'subhashita', mr: 'सुभाषिते', en: 'Verses of good counsel' },
  { kind: 'mahavakya', mr: 'महावाक्ये', en: 'Great sayings' },
] as const;

export default function VerseList({ verses }: { verses: ListedVerse[] }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [mood, setMood] = useState<Mood | null>(null);
  const moods = (Object.keys(MOODS) as Mood[]).filter((m) => verses.some((v) => v.moods.includes(m)));
  const shown = mood ? verses.filter((v) => v.moods.includes(mood)) : verses;

  return (
    <main className="verse shell">
      <h1>{mr ? 'आज कोणता श्लोक वाचू?' : 'Which verse do I need today?'}</h1>
      <p className="verse-lede">{mr ? 'मनात काय आहे ते निवडा.' : 'Choose what is on your mind.'}</p>
      <div className="verse-moods" role="group" aria-label={mr ? 'मनात काय आहे' : 'What is on your mind'}>
        {moods.map((m) => (
          <button key={m} type="button" className="verse-mood" aria-pressed={m === mood} onClick={() => setMood(m === mood ? null : m)}>{MOODS[m][lang]}</button>
        ))}
      </div>
      <p className="verse-to-cards"><Link href="/verses/cards/">{mr ? 'WhatsApp वर शेअर करण्यासाठी चित्ररूपी सुभाषिते' : 'Pictures to share on WhatsApp'}</Link></p>
      <div aria-live="polite">
        {KINDS.map((k) => {
          const group = shown.filter((v) => v.kind === k.kind);
          return group.length > 0 && (
            <section key={k.kind}>
              <h2>{k[lang]}</h2>
              <ul className="verse-list">
                {group.map((v) => (
                  <li key={v.id}>
                    <Link href={`/verses/${v.id}/`}>
                      {distinctDeva(v.deva, v[lang].title) && (<span className="verse-list-deva deva-only" lang="sa">{v.deva}</span>)}
                      <span className="verse-list-title">{v[lang].title}</span>
                      <span className="verse-list-about">{v[lang].meaning}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
