'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const WORDS = { en: ['agnim', 'īḷe', 'purohitam', 'yajñasya', 'devam'], mr: ['अग्निम्', 'ईळे', 'पुरोहितम्', 'यज्ञस्य', 'देवम्'] };
const pairs = [[1, 2], [2, 3], [3, 4], [4, 5]];
const triples = [[1, 2, 3], [2, 3, 4], [3, 4, 5]];
const WAYS: { en: [string, string]; mr: [string, string]; rows: number[][] }[] = [
  { rows: [[1, 2, 3, 4, 5]],
    en: ['Pada', 'Each word is said once, on its own. If it goes wrong, nothing else shows it.'],
    mr: ['पद', 'प्रत्येक शब्द एकदाच आणि सुटा म्हणतात. तो चुकला, तर ती चूक दाखवणारे दुसरे काहीच नसते.'] },
  { rows: pairs,
    en: ['Krama', 'The words go in pairs. The word is said once with the word before it and once with the word after it.'],
    mr: ['क्रम', 'शब्द जोडीने म्हणतात. एकदा मागच्या शब्दाबरोबर, आणि एकदा पुढच्या शब्दाबरोबर.'] },
  { rows: pairs.map(([a, b]) => [a, b, b, a, a, b]),
    en: ['Jaṭā', 'Each pair is said forward, backward and forward again, like the strands of a plait.'],
    mr: ['जटा', 'प्रत्येक जोडी आधी सरळ, मग उलटी आणि पुन्हा सरळ म्हणतात. वेणीच्या पेडांसारखी ही गुंफण असते.'] },
  { rows: triples.map(([a, b, c]) => [a, b, b, a, a, b, c, c, b, a, a, b, c]),
    en: ['Ghana', 'Pairs and threes are woven together. A slip in one place no longer agrees with the other twelve.'],
    mr: ['घन', 'दोन-दोन आणि तीन-तीन शब्द एकत्र गुंफतात. एका ठिकाणी चूक झाली, तर ती उरलेल्या बारा ठिकाणांशी जुळत नाही.'] },
];

export default function CountTheWord() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [at, setAt] = useState(3);
  const way = WAYS[at];
  const words = WORDS[lang === 'mr' ? 'mr' : 'en'];
  const count = way.rows.flat().filter((w) => w === 3).length;
  const n = (x: number) => x.toLocaleString(mr ? 'mr-IN-u-nu-deva' : 'en');

  return (
    <figure className="ctw">
      <p className="begam-ask">{mr
        ? 'ऋग्वेदाच्या पहिल्या ऋचेतले पाच शब्द घ्या. त्यांतला ‘पुरोहितम्’ हा मधला शब्द किती वेळा म्हटला जातो?'
        : 'Take five words from the first verse of the Ṛgveda. How many times is the middle word, purohitam, said?'}</p>
      <div className="lotus-keys" role="group" aria-label={mr ? 'पाठाची पद्धत निवडा' : 'Choose a way of reciting'}>
        {WAYS.map((w, i) => (
          <button key={w.en[0]} type="button" className="lotus-key wheel-key" aria-pressed={i === at} onClick={() => setAt(i)}>{w[mr ? 'mr' : 'en'][0]}</button>
        ))}
      </div>
      <div className="ctw-body">
        <p className="ctw-count" aria-live="polite"><strong>{n(count)}</strong> <span>{mr ? 'वेळा' : count === 1 ? 'time' : 'times'}</span></p>
        <div className="ctw-rows" aria-hidden="true">
          {way.rows.map((row, r) => (
            <div key={r}>{row.map((w, i) => (w === 3 ? <b key={i}>{words[2]}</b> : <i key={i}>{at < 2 ? words[w - 1] : ''}</i>))}</div>
          ))}
        </div>
      </div>
      <p className="ctw-say">{way[mr ? 'mr' : 'en'][1]}</p>
      <figcaption>{mr
        ? 'इथे सोपे करून दाखवले आहे. प्रत्यक्ष पाठात संधी होतात आणि स्वरही सांभाळावे लागतात.'
        : 'This is a simplified picture. In real recitation the sounds change where words meet, and the pitch must be right too.'}</figcaption>
    </figure>
  );
}
