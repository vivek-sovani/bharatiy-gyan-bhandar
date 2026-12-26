'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const LAYERS: { id: string; name: Text; text: Text; art: ReactNode }[] = [
  { id: 'petal', name: { en: 'Petals', mr: 'पाकळ्या' }, text: { en: 'The lotus. Lakṣmī sits on it, and it stays clean even in mud.', mr: 'कमळ. लक्ष्मी यावर बसते, आणि ते चिखलातही स्वच्छ राहते.' }, art: <path className="sakhi-petal" d="M0 -14 C15 -28 15 -46 0 -60 C-15 -46 -15 -28 0 -14 Z" /> },
  { id: 'dot', name: { en: 'Dots', mr: 'ठिपके' }, text: { en: 'In Marathi homes the dots usually come first. Whoever counts them rightly has half the rangoli.', mr: 'ठिपक्यांची रांगोळी आधी ठिपक्यांनीच सुरू होते. ते नीट मोजले की अर्धी रांगोळी झाली.' }, art: <circle className="sakhi-dot" cy={-72} r={4} /> },
  { id: 'lamp', name: { en: 'Lamps', mr: 'पणत्या' }, text: { en: 'For Diwali. One lamp at every tip, so that the goddess finds the way.', mr: 'दिवाळीसाठी. प्रत्येक टोकाला एक पणती, म्हणजे लक्ष्मीला वाट सापडेल.' }, art: <><path className="sakhi-lamp" d="M-10 -88 H10 Q8 -78 0 -78 Q-8 -78 -10 -88 Z" /><path className="sakhi-flame" d="M0 -106 C6 -98 5 -91 0 -90 C-5 -91 -6 -98 0 -106 Z" /></> },
  { id: 'vine', name: { en: 'Creeper', mr: 'वेल' }, text: { en: 'The word itself contains it: āvalī is a row or a creeper. The line grows on from one piece to the next.', mr: 'वेल तर ‘रंगावली’ या शब्दातच आहे: रंग आणि आवली. रेघ एका भागातून दुसऱ्या भागात वाढत जाते.' }, art: <path className="sakhi-vine" d="M0 -66 C14 -76 24 -72 26 -84 C27 -92 17 -94 16 -86" /> },
  { id: 'rim', name: { en: 'Border', mr: 'कडा' }, text: { en: 'Last comes the border. Inside is what one wants to protect.', mr: 'शेवटी कडा. जे जपायचे ते आत.' }, art: <path className="sakhi-rim" d="M-12 -112 Q0 -126 12 -112" /> },
];

const FOLDS = [6, 8, 12];

export default function DrawYourOwn() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [on, setOn] = useState<string[]>(['petal', 'dot']);
  const [fold, setFold] = useState(8);
  const [last, setLast] = useState(0);
  const n = (x: number) => (mr ? String(x).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(x));
  const now = LAYERS[last];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg sakhi-svg" viewBox="-132 -132 264 264" aria-hidden="true">
          <circle className="sakhi-ground" r={128} />
          {LAYERS.filter((l) => on.includes(l.id)).map((l) => (
            <g key={l.id}>
              {Array.from({ length: fold }, (_, i) => <g key={i} transform={`rotate(${(360 / fold) * i})`}>{l.art}</g>)}
            </g>
          ))}
          <circle className="sakhi-dot" r={7} />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'तुम्ही एकदाच काढा. बाकीचे वर्तुळ आपोआप भरेल.' : 'You draw each thing once. The circle repeats it.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'भाग जोडा किंवा काढा' : 'Add or remove a part'}>
            {LAYERS.map((l, i) => (
              <button key={l.id} type="button" className="lotus-key wheel-key" aria-pressed={on.includes(l.id)} onClick={() => { setOn(on.includes(l.id) ? on.filter((x) => x !== l.id) : [...on, l.id]); setLast(i); }}>{l.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel sakhi-panel" aria-live="polite">
            <h3>{now.name[lang]}</h3>
            <p className="sakhi-text">{now.text[lang]}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setFold(FOLDS[(FOLDS.indexOf(fold) + 1) % FOLDS.length])}>
            {mr ? `आता ${n(fold)} वेळा काढले जाते. बदला` : `${fold} repeats now. Change`}
          </button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'बहुतेक रांगोळ्यांचे गुपित हेच: थोडेसे काढा आणि ते फिरवत राहा.'
          : 'This is the secret of many a rangoli: draw a little, and keep turning it.'}
      </figcaption>
    </figure>
  );
}
