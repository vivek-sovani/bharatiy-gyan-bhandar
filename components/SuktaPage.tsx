'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { transliterate } from '@/lib/transliterate';
import type { Sukta } from '@/lib/suktas';
import { LISTEN } from '@/lib/suktas/listen';
import { suktaCard } from '@/lib/verse-message';
import PagePictures from './PagePictures';
import VerseCard from './VerseCard';
import VerseWheel from './VerseWheel';

export default function SuktaPage({ sukta, next }: { sukta: Sukta; next: { id: string; mr: string; en: string } }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const x = sukta[lang];
  const recordings = LISTEN[sukta.id];
  const digits = (n: number) => n.toLocaleString(mr ? 'mr-IN-u-nu-deva' : 'en');
  const pairs = (list: [string, string][]) => list.map(([head, text]) => (
    <div key={head} className="sukta-point"><h3>{head}</h3><p>{text}</p></div>
  ));
  const card = useMemo(() => suktaCard(sukta), [sukta]);
  let n = 0;
  const verse = (text: string, meaning: string) => {
    const deva = text.split('\n');
    return (
      <div>
        <p className="sukta-deva deva-only" lang="sa">{deva.map((l) => <span key={l}>{l}</span>)}</p>
        {!mr && <p className="verse-translit">{deva.map((l) => <span key={l}>{transliterate(l)}</span>)}</p>}
        <p>{meaning}</p>
      </div>
    );
  };
  const around = (text?: string, note?: { head: string; meaning: string }) => text && note && (
    <div className="sukta-part">
      <h3>{note.head}</h3>
      <div className="sukta-rc"><span className="sukta-no" aria-hidden="true" />{verse(text, note.meaning)}</div>
    </div>
  );

  return (
    <main className="verse shell">
      <p className="verse-kind"><Link href="/vedas/suktas/">{mr ? 'वेदातली सूक्ते' : 'Hymns of the Vedas'}</Link></p>
      <h1>{x.title}</h1>
      {!mr && <p className="verse-list-deva deva-only" lang="sa">{sukta.name}</p>}
      {recordings && <p className="sukta-hear"><a href="#listen">{mr ? 'पठण ऐका' : 'Listen to the recitation'}</a></p>}
      <p className="sukta-source">{x.source}</p>
      <p className="verse-meaning">{x.gist}</p>
      <PagePictures />
      <dl className="verse-words sukta-facts">
        {x.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <nav className="sukta-jump" aria-label={mr ? 'या पानावर' : 'On this page'}>
        <a href="#read">{mr ? 'सूक्त वाचा' : 'Read the hymn'}</a>
        <a href="#says">{mr ? 'ते काय सांगते?' : 'What it says'}</a>
        <a href="#world">{mr ? 'त्या काळातले जग' : 'The world around it'}</a>
        <a href="#debate">{mr ? 'प्रश्न आणि मतभेद' : 'Questions and debates'}</a>
      </nav>

      <section id="read">
        <h2>{mr ? 'सूक्त आणि त्याचा अर्थ' : 'The hymn and its meaning'}</h2>
        {around(sukta.before, x.before)}
        {x.parts.map((part) => (
          <div key={part.head} className="sukta-part">
            <h3>{part.head}</h3>
            <ol>
              {part.meanings.map((meaning) => {
                const no = sukta.nums?.[n] ?? n + 1;
                return (
                  <li key={no} value={no} className="sukta-rc">
                    <span className="sukta-no" aria-hidden="true">{digits(no)}</span>
                    {verse(sukta.verses[n++], meaning)}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
        {around(sukta.after, x.after)}
      </section>

      {recordings && (
        <section id="listen">
          <h2>{mr ? 'पठण ऐका' : 'Listen to the recitation'}</h2>
          <p>{mr
            ? 'खालची पठणे वैदिक परंपरेत शिकलेल्या पठणकर्त्यांची आहेत. दुवा उघडला, की ती YouTube किंवा Spotify वर ऐकता येतात. शाखेप्रमाणे उच्चार आणि काही शब्द इथल्या पाठापेक्षा थोडे वेगळे असू शकतात.'
            : 'These recitations are by reciters of the Vedic tradition. The links open on YouTube or Spotify. The pronunciation and a few words may differ a little from the text on this page, depending on the school.'}</p>
          <ul className="sukta-listen">
            {recordings.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer">{r.who[lang]}</a>
                <span>{r.url.includes('spotify') ? 'Spotify' : 'YouTube'}, {mr ? `सुमारे ${digits(r.minutes)} ${r.minutes === 1 ? 'मिनिट' : 'मिनिटे'}` : `about ${r.minutes} ${r.minutes === 1 ? 'minute' : 'minutes'}`}</span>
                {r.note && <p>{r.note[lang]}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="verse-picture"><VerseWheel key={lang} wheel={x.wheel} name={x.title} /></section>

      <section id="says">
        <h2>{mr ? 'हे सूक्त काय सांगते?' : 'What the hymn says'}</h2>
        {x.says.map((p) => <p key={p}>{p}</p>)}
      </section>

      <section id="world">
        <h2>{mr ? 'त्या काळातले जग' : 'The world around it'}</h2>
        {pairs(x.world)}
      </section>

      <section>
        <h2>{mr ? 'आज हे सूक्त कुठे म्हणतात?' : 'Where is it recited today?'}</h2>
        {x.use.map((p) => <p key={p}>{p}</p>)}
      </section>

      <section id="debate">
        <h2>{mr ? 'प्रश्न आणि मतभेद' : 'Questions and debates'}</h2>
        {pairs(x.debate)}
      </section>

      <section>
        <h2>{mr ? 'इथे कोणता पाठ दिला आहे?' : 'Which text is given here?'}</h2>
        <p className="verse-note">{x.text ?? (mr
          ? 'इथे ऋग्वेदाच्या शाकल शाखेचा पाठ दिला आहे. तो संस्कृत विकिस्रोतावरून घेतला आहे. त्यात स्वरचिन्हे दिलेली नाहीत. म्हणून सूक्त म्हणायला शिकायचे असेल, तर ते जाणकारांकडून ऐकून शिकावे.'
          : 'This is the text of the Śākala school of the Ṛgveda, taken from Sanskrit Wikisource. The accent marks are not shown, so anyone who wants to learn to recite the hymn should learn it by ear from a teacher.')}</p>
      </section>

      <VerseCard key={`${sukta.id}-${lang}`} verse={card} />

      <nav className="verse-more" aria-label={mr ? 'पुढे वाचा' : 'Read on'}>
        <Link className="today-go" href={`/vedas/suktas/${next.id}/`}>{mr ? 'पुढचे सूक्त' : 'Next hymn'}: {next[lang]}</Link>
        <p>
          <Link href="/vedas/suktas/">{mr ? 'सगळी सूक्ते' : 'All hymns'}</Link>
          {x.more.map((m) => <Link key={m.path} href={m.path}>{m.label}</Link>)}
        </p>
      </nav>
    </main>
  );
}
