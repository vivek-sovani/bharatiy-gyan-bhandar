'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

type Item = { id: string; deva: string } & Record<'mr' | 'en', { title: string; source: string; gist: string }>;

export default function SuktaList({ suktas }: { suktas: Item[] }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  return (
    <main className="verse shell">
      <p className="verse-kind"><Link href="/vedas/">{mr ? 'चार वेद' : 'The four Vedas'}</Link></p>
      <h1>{mr ? 'वेदातली सूक्ते' : 'Hymns of the Vedas'}</h1>
      <p className="verse-lede">{mr ? 'प्रत्येक पानावर संपूर्ण सूक्त, प्रत्येक ऋचेचा अर्थ, त्या काळातले जग आणि आजचा वापर दिला आहे.' : 'Each page has the whole hymn, the meaning of every verse, the world it came from and how it is used today.'}</p>
      <ul className="verse-list">
        {suktas.map((s) => (
          <li key={s.id}>
            <Link href={`/vedas/suktas/${s.id}/`}>
              <span className="verse-list-deva deva-only" lang="sa">{s.deva}</span>
              <span className="verse-list-title">{s[lang].title}</span>
              <span className="verse-list-about">{s[lang].source}. {s[lang].gist}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
