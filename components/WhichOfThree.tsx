'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { mr: ['मी सुरुवातच केली नाही', 'भीती कामाची नसते, अडचणींची असते', 'अजून काहीच घडलेले नाही, तरी मनात अडचणींची यादी तयार असते. त्यातली एकच निवडा आणि विचारा: ती खरोखर आली तर मी काय करीन? उत्तर सापडले की पहिले पाऊल सोपे होते.'],
    en: ['I never began', 'The fear is of the obstacles, not the work', 'Nothing has happened yet, but the list of obstacles is ready in the mind. Pick just one and ask: if it really came, what would I do? Once you have an answer, the first step is easier.'] },
  { mr: ['मी मध्येच थांबलो', 'सुरुवात झाली होती, हे विसरू नये', 'पहिली पायरी तुम्ही आधीच चढला आहात. कुठे अडले ते नेमके लिहा. पुष्कळदा संपूर्ण काम अडलेले नसते, एकच गोष्ट अडलेली असते.'],
    en: ['I stopped midway', 'You did begin, and that counts', 'You have already climbed the first step. Write down exactly where you got stuck. Often the whole work is not stuck, only one thing in it is.'] },
  { mr: ['अडचणी येतात, तरी चालू आहे', 'श्लोकातली तिसरी माणसे अशीच असतात', 'त्यांनाही अडचणी येतात, उलट पुन्हा पुन्हा येतात. फरक एवढाच की ती थांबत नाहीत. दमला असाल तर विश्रांती घ्या. विश्रांती घेणे म्हणजे सोडून देणे नव्हे.'],
    en: ['Obstacles come, but I go on', 'These are the third kind in the verse', 'They meet obstacles too, and meet them again and again. The only difference is that they do not stop. If you are tired, rest. Resting is not giving up.'] },
];
const WALKER = [[34, 178], [104, 134], [196, 62]];

export default function WhichOfThree() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const [, title, body] = ITEMS[selected][lang];
  const [x, y] = WALKER[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg" viewBox="0 0 240 220" aria-hidden="true">
          <path className="fg-line" d="M16 192H62V148H138V76H226" />
          <path className="fg-line" d="M62 192V148M138 148V76" strokeDasharray="3 5" />
          <path className="fg-paper" d="M66 146L74 130L88 128L90 146Z" />
          <path className="fg-paper" d="M142 74L152 54L168 56L172 74Z" />
          <path className="fg-line" d="M222 76V30L204 38L222 46" />
          <g transform={`translate(${x} ${y})`}>
            <circle className="fg-gold" cx="0" cy="-22" r="7" />
            <path className="fg-line" d="M0 -14V0M0 0L-7 13M0 0L7 13M0 -9L-8 -2M0 -9L9 -6" />
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक काम मनात आणा. त्यात तुम्ही कुठे आहात?' : 'Think of one piece of work. Where are you in it?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'तुम्ही कुठे आहात' : 'Where are you'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{it[lang][0]}</button>
            ))}
          </div>
          <div className="wheel-panel" aria-live="polite">
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
