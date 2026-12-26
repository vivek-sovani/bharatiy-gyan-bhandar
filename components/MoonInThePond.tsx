'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. Tossed about', 'Kṣipta', 'One thought hunts the next. The moon in the water is torn to shreds.'],
    mr: ['१. विखुरलेले', 'क्षिप्त', 'एका विचारामागे दुसरा धावतो. पाण्यातल्या चंद्राचे तुकडे तुकडे.'] },
  { en: ['2. Dull', 'Mūḍha', 'Heavy, sleepy, muddy. The water is still enough, but nothing is reflected.'],
    mr: ['२. सुस्त', 'मूढ', 'जड, झोपाळू, गढूळ. पाणी हलत नाही, पण काही दिसतही नाही.'] },
  { en: ['3. Now and then', 'Vikṣipta', 'For a moment it succeeds, then the wind returns. Here practice begins.'],
    mr: ['३. अधूनमधून स्थिर', 'विक्षिप्त', 'क्षणभर जमते, मग पुन्हा वारा. साधना इथून सुरू होते.'] },
  { en: ['4. On one point', 'Ekāgra', 'A single wave, always the same. The picture is clear.'],
    mr: ['४. एकाच ठिकाणी', 'एकाग्र', 'एकच लाट, सारखी. चित्र स्पष्ट दिसते.'] },
  { en: ['5. Still', 'Niruddha', 'No wave. “Then the seer rests in his own nature” (1.3).'],
    mr: ['५. शांत', 'निरुद्ध', 'लाटच नाही. ‘तेव्हा द्रष्टा आपल्या स्वरूपात राहतो’ (१.३).'] },
];

export default function MoonInThePond() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg tale-svg" viewBox="0 0 260 200" aria-hidden="true">
          <rect className="fg-night" x="4" y="4" width="252" height="192" rx="12" /><circle className="tale-moon" cx="130" cy="42" r="22" /><path className={selected === 1 ? 'tale-mud' : 'tale-water'} d="M4 96H256V184A12 12 0 0 1 244 196H16A12 12 0 0 1 4 184Z" />
          {selected === 0 && <g><path className="tale-wave" d="M10 112Q26 92 42 112T74 112T106 112T138 112T170 112T202 112T234 112T256 108M4 142Q20 122 36 142T68 142T100 142T132 142T164 142T196 142T228 142T256 138M8 172Q24 152 40 172T72 172T104 172T136 172T168 172T200 172T232 172T256 170" /><path className="tale-moon" d="M96 128L112 120L108 134ZM140 154L160 146L154 162ZM118 166L132 160L126 174ZM150 122L166 118L160 130Z" /></g>}
          {selected === 2 && <g><path className="tale-moon" d="M108 132H152C150 124 142 118 130 118S110 124 108 132ZM112 140H156C152 156 142 162 130 162S114 152 112 140Z" /><path className="tale-wave" d="M20 136Q50 126 80 136T140 136T200 136T244 134M30 170Q60 162 90 170T150 170" /></g>}
          {selected === 3 && <g><circle className="tale-moon" cx="130" cy="142" r="22" /><ellipse className="tale-wave" cx="130" cy="142" rx="58" ry="32" /></g>}
          {selected === 4 && <circle className="tale-moon" cx="130" cy="142" r="22" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'चंद्र नेहमी पूर्णच असतो. बदलते ते पाणी.' : 'The moon is always whole. What changes is the water.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पाणी शांत करा' : 'Calm the water'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel tale-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="tale-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'या पाच अवस्था योगसूत्र १.१ वरच्या व्यासभाष्यातल्या. तळे हे आमचे चित्र.'
          : 'The five states are from Vyāsa’s commentary on Yoga-sūtra 1.1. The pond is our picture.'}
      </figcaption>
    </figure>
  );
}
