'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import type { Verse } from '@/lib/verses';
import PagePictures from './PagePictures';
import SaltInWater from './SaltInWater';
import VerseCard from './VerseCard';
import WhichOfThree from './WhichOfThree';
import SixMarks from './SixMarks';
import VerseWheel from './VerseWheel';

const PICTURES: Record<string, React.ReactNode> = {
  'tat-tvam-asi': <SaltInWater />,
  'do-not-give-up': <WhichOfThree />,
  'a-true-friend': <SixMarks />,
};

export default function VersePage({ verse, next }: { verse: Verse; next: { id: string; mr: string; en: string } }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const x = verse[lang];

  return (
    <main className="verse shell">
      <p className="verse-kind">{verse.kind === 'mahavakya' ? (mr ? 'महावाक्य' : 'Great saying') : (mr ? 'सुभाषित' : 'Verse of good counsel')}</p>
      <h1>{x.title}</h1>
      <blockquote className="verse-lines">
        <p className="deva-only" lang="sa">{verse.deva.map((l) => <span key={l}>{l}</span>)}</p>
        {!mr && <p className="verse-translit">{verse.translit.map((l) => <span key={l}>{l}</span>)}</p>}
        <footer>{x.source}</footer>
      </blockquote>
      <p className="verse-meaning">{x.meaning}</p>

      <section>
        <h2>{mr ? 'शब्दांचा अर्थ' : 'Word by word'}</h2>
        <dl className="verse-words">
          {x.words.map(([w, m]) => (
            <div key={w}><dt lang="sa">{w}</dt><dd>{m}</dd></div>
          ))}
        </dl>
      </section>

      <section>
        <h2>{mr ? 'कोणी, कोणाला सांगितले?' : 'Who said it, and to whom?'}</h2>
        <p>{x.who}</p>
      </section>

      <section>
        <h2>{x.storyTitle}</h2>
        {x.story.map((s, i) => typeof s === 'string'
          ? <p key={i}>{s}</p>
          : <p key={i} className="verse-said"><strong>{s[0]}</strong><span>{s[1]}</span></p>)}
      </section>

      <PagePictures />

      {(PICTURES[verse.id] || x.wheel) && (
        <section className="verse-picture">{PICTURES[verse.id] ?? <VerseWheel key={lang} wheel={x.wheel!} name={x.title} />}</section>
      )}

      <section>
        <h2>{mr ? 'यातून काय कळते?' : 'What it tells us'}</h2>
        <p>{x.point}</p>
        {x.note && <p className="verse-note">{x.note}</p>}
      </section>

      <section className="verse-today">
        <h2>{mr ? 'आज एवढेच करून पाहा' : 'Try this today'}</h2>
        <p>{x.today}</p>
      </section>

      <VerseCard key={`${verse.id}-${lang}`} verse={verse} />

      <nav className="verse-more" aria-label={mr ? 'पुढे वाचा' : 'Read on'}>
        <Link className="today-go" href={`/verses/${next.id}/`}>{mr ? 'पुढचा श्लोक' : 'Next verse'}: {next[lang]}</Link>
        <p>
          <Link href="/verses/">{mr ? 'सगळे श्लोक' : 'All verses'}</Link>
          {x.more.map((m) => <Link key={m.path} href={m.path}>{m.label}</Link>)}
        </p>
      </nav>
    </main>
  );
}
