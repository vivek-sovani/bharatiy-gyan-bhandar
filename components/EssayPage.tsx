'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import type { Essay, EssayBlock } from '@/lib/essays';
import minutes from '@/lib/reading-minutes.json';
import AskAgain from './AskAgain';
import CountTheWord from './CountTheWord';

const PICTURES: Record<string, ReactNode> = { 'count-the-word': <CountTheWord />, 'ask-again': <AskAgain /> };

function Block({ b, mr }: { b: EssayBlock; mr: boolean }) {
  if (typeof b === 'string') return <p>{b}</p>;
  if ('picture' in b) return <>{PICTURES[b.picture]}</>;
  return (
    <blockquote className="essay-quote">
      <p className="deva-only" lang="sa">{b.deva.map((l) => <span key={l}>{l}</span>)}</p>
      {!mr && <p className="verse-translit">{b.translit.map((l) => <span key={l}>{l}</span>)}</p>}
      <p>{b.meaning}</p>
      <footer>{b.source}</footer>
    </blockquote>
  );
}

export default function EssayPage({ essay }: { essay: Essay }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const x = essay[lang];
  const time = (minutes as Record<string, number>)[`/essays/${essay.id}/`];

  return (
    <main className="verse essay-page shell">
      <p className="verse-kind">{mr ? 'निबंध' : 'Essay'}{time ? (mr ? ` · ${time.toLocaleString('mr-IN-u-nu-deva')} मिनिटांचे वाचन` : ` · ${time} min read`) : ''}</p>
      <h1>{x.title}</h1>
      <p className="essay-dek">{x.dek}</p>
      {x.opening.map((b, i) => <Block key={i} b={b} mr={mr} />)}
      {x.sections.map((s) => (
        <section key={s.head}>
          <h2>{s.head}</h2>
          {s.body.map((b, i) => <Block key={i} b={b} mr={mr} />)}
        </section>
      ))}
      <section className="essay-views">
        <h2>{mr ? 'अभ्यासकांमध्ये मतभेद कुठे आहेत?' : 'Where scholars disagree'}</h2>
        {x.views.map(([q, a]) => <div key={q} className="sukta-point"><h3>{q}</h3><p>{a}</p></div>)}
      </section>
      <section>
        <h2>{x.today.head}</h2>
        {x.today.body.map((p) => <p key={p}>{p}</p>)}
      </section>
      <section className="essay-sources" data-silent>
        <h2>{mr ? 'आधार' : 'Sources'}</h2>
        <ul>{essay.sources.map((s) => <li key={s.text}>{s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer">{s.text}</a> : s.text}</li>)}</ul>
      </section>
      <nav className="verse-more" aria-label={mr ? 'पुढे वाचा' : 'Read on'}>
        <h2>{mr ? 'याच विषयावर पुढे वाचा' : 'Read on'}</h2>
        <p>{x.more.map((m) => <Link key={m.path} href={m.path}>{m.label}</Link>)}</p>
      </nav>
    </main>
  );
}
