'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. In the sound?', 'ga … au … ḥ', 'By the time the last sound comes, the first has long died away. When did you hear “cow”?'],
    mr: ['१. ध्वनीत?', 'ग् … औ … :', 'शेवटचा ध्वनी येईपर्यंत पहिला विरून गेलेला असतो. मग ‘गाय’ ऐकू आली कधी?'] },
  { en: ['2. In the word?', '“Bring …”', 'Bring what? A word on its own leaves you waiting.'],
    mr: ['२. शब्दात?', '‘आण …’', 'काय आण? एकटा शब्द वाट पाहायला लावतो.'] },
  { en: ['3. In the sentence?', '“Bring the cow!”', 'Now you get up. For Bhartṛhari the sentence is the real unit.'],
    mr: ['३. वाक्यात?', '‘गाय आण!’', 'आता तुम्ही उठता. भर्तृहरींच्या मते खरे एकक वाक्यच.'] },
  { en: ['4. In a flash', 'sphoṭa, “bursting open”', 'The sounds come one after another, the meaning comes all at once, like a picture.'],
    mr: ['४. एका क्षणात', 'स्फोट, म्हणजे उमलणे', 'ध्वनी एकामागून एक येतात. अर्थ मात्र एकदम उमटतो, चित्रासारखा.'] },
];

export default function WhereDoesMeaningLive() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg arthkuthe-svg" viewBox="0 0 280 190" aria-hidden="true">
          {selected === 0 && <g className="fg-redline">{[0, 1, 2].map((i) => <path key={i} d={`M${40 + i * 74} 60Q${64 + i * 74} 95 ${40 + i * 74} 130M${58 + i * 74} 44Q${92 + i * 74} 95 ${58 + i * 74} 146`} opacity={[0.2, 0.5, 1][i]} />)}</g>}
          {selected === 1 && <g><rect className="fg-gold" x="70" y="66" width="80" height="54" rx="10" /><rect className="fg-line" x="164" y="66" width="60" height="54" rx="10" strokeDasharray="5 6" /></g>}
          {selected === 2 && <g>{[['fg-red', 40, 60], ['fg-gold', 110, 80], ['fg-leaf', 200, 44]].map(([c, x, w]) => <rect key={c} className={c as string} x={x} y="66" width={w} height="54" rx="10" />)}<path className="fg-line" d="M36 136Q140 160 248 136" /></g>}
          {selected === 3 && <g><g className="fg-redline">{Array.from({ length: 14 }).map((_, i) => <path key={i} d="M140 14V32" transform={`rotate(${i * 25.7} 140 95)`} />)}</g><path className="fg-gold" d="M92 118V84C92 74 100 70 110 70H164L176 58L182 68L196 72L190 88L178 90V118H168V102H106V118Z" /><path className="fg-redline" d="M176 58L170 48M182 60L190 50" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'कोणीतरी म्हणते, ‘गाय आण!’ यात अर्थ नेमका कुठे असतो?' : 'Somebody calls: “Bring the cow!” Where in it is the meaning?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'शोधा' : 'Look for it'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel arthkuthe-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="arthkuthe-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'भारतीय भाषातत्त्वज्ञानातली चार उत्तरे, थोडक्यात.'
          : 'Four answers from Indian philosophy of language, shortened.'}
      </figcaption>
    </figure>
  );
}
