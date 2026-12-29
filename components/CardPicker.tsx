'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { CARDS } from '@/lib/verse-cards';
import VerseCard from './VerseCard';

export default function CardPicker() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [id, setId] = useState(CARDS[0].id);
  const top = useRef<HTMLDivElement>(null);
  const card = CARDS.find((c) => c.id === id)!;

  useEffect(() => {
    const read = () => {
      const wanted = window.location.hash.slice(1);
      if (CARDS.some((c) => c.id === wanted)) setId(wanted);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const choose = (next: string) => {
    setId(next);
    window.history.replaceState(window.history.state, '', `#${next}`);
    top.current?.scrollIntoView({ block: 'start' });
  };

  return (
    <main className="verse shell">
      <h1>{mr ? 'चित्ररूपी सुभाषिते' : 'Verses to share'}</h1>
      <p className="verse-lede">{mr ? 'तुम्हाला आवडलेले सुभाषित निवडा. ते चित्ररूपात लगेच शेअर करता येईल.' : 'Choose a verse and its picture is ready at once.'}</p>
      <div ref={top} className="verse-card-top">
        <VerseCard key={`${id}-${lang}`} verse={card} />
      </div>
      <h2>{mr ? 'दुसरे सुभाषित निवडा' : 'Choose another verse'}</h2>
      <ul className="verse-cards">
        {CARDS.map((c) => (
          <li key={c.id}>
            <button type="button" className="verse-mood" aria-pressed={c.id === id} onClick={() => choose(c.id)}>{c[lang].title}</button>
          </li>
        ))}
      </ul>
      <nav className="verse-more"><p><Link href="/verses/">{mr ? 'सगळे श्लोक' : 'All verses'}</Link></p></nav>
    </main>
  );
}
