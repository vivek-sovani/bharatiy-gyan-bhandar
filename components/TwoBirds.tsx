'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const BIRD = 'M-22 -4C-16 -20 6 -22 14 -16C18 -26 32 -24 32 -15L40 -11L31 -8C28 4 10 10 -2 8L-4 14H-8L-8 7L-34 12Z';

const ITEMS = [
  { en: ['1. Two friends', 'One tree', '“Two birds, always together, close friends, cling to the same tree.”'],
    mr: ['१. दोघे सखे', 'एकच झाड', '‘नेहमी सोबत असणारे दोन सखे पक्षी एकाच झाडाला बिलगून बसले आहेत.’'] },
  { en: ['2. Sweet', 'The lower bird eats', 'The fruit is sweet. More! It has no time to look up.'],
    mr: ['२. गोड', 'खालचा पक्षी फळ खातो', 'फळ गोड आहे. आणखी हवे! वर बघायला वेळच नाही.'] },
  { en: ['3. Bitter', 'The lower bird mourns', 'Then one is bitter. It feels helpless and grieves. The other just looks on. It eats nothing.'],
    mr: ['३. कडू', 'खालचा पक्षी झुरतो', 'मग एक फळ कडू निघते. तो अगतिक होतो, दुःखी होतो. दुसरा फक्त पाहत असतो. तो काहीच खात नाही.'] },
  { en: ['4. Look up', '“Then its sorrow leaves it”', 'The moment it sees the other, in its greatness, its sorrow leaves it. Nothing has changed about the fruit.'],
    mr: ['४. वर पाहा', '‘मग त्याचा शोक जातो’', 'ज्या क्षणी त्याला दुसरा दिसतो, त्याचा मोठेपणा दिसतो, त्या क्षणी त्याचा शोक जातो. फळे मात्र तीच आहेत.'] },
];

export default function TwoBirds() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg pakshi-svg" viewBox="0 0 280 220" aria-hidden="true">
          <path className="fg-wood" d="M132 214C138 160 128 130 134 60H146C144 120 154 160 150 214ZM140 146C104 142 84 132 62 134V126C90 122 116 130 140 134ZM142 86C172 82 192 74 220 76V68C190 66 168 72 142 76Z" />
          <path className="fg-leaf" d="M140 66C96 70 84 30 120 28C126 2 164 4 166 26C204 24 200 70 146 66ZM64 128C40 128 34 104 54 102C60 86 82 90 80 106C96 112 88 130 64 128Z" />
          <g className={selected === 3 ? 'fg-gold' : 'fg-dimink'} transform="translate(206 66)"><path d={BIRD} /></g>
          <g className="fg-ink" transform={`translate(94 124)${selected === 2 ? ' rotate(22)' : selected === 3 ? ' rotate(-24)' : ''}`}><path d={BIRD} /></g>
          {selected === 1 && <circle className="fg-gold" cx="124" cy="108" r="7" />}
          {selected === 2 && <circle className="fg-red" cx="126" cy="196" r="7" />}
          {selected === 3 && <path className="fg-line" d="M122 98L176 66" strokeDasharray="4 6" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एका झाडावर दोन पक्षी. त्यातला तुम्ही कोणता?' : 'Two birds sit on one tree. Which one are you?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पक्ष्यांकडे पाहा' : 'Follow the birds'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel pakshi-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="pakshi-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मुंडकोपनिषद ३.१.१–२. हे चित्र ऋग्वेदातही येते (१.१६४.२०).'
          : 'After Muṇḍaka Upaniṣad 3.1.1–2. The first picture is already in the Ṛgveda (1.164.20).'}
      </figcaption>
    </figure>
  );
}
