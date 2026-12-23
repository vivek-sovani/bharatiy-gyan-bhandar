'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. Dusk', 'A snake!', 'The heart races, you jump back. The fear is quite real.'],
    mr: ['१. तिन्हीसांज', 'साप!', 'छाती धडधडते, तुम्ही मागे उडी मारता. भीती अगदी खरी आहे.'] },
  { en: ['2. A lamp', 'A rope', 'Nobody killed the snake. It simply isn’t there any more, and never was.'],
    mr: ['२. दिवा आणला', 'दोरी', 'साप कोणी मारला नाही. तो आता नाही, आणि कधी नव्हताच.'] },
  { en: ['3. Was it nothing, then?', 'Not quite', 'It wasn’t real, but it wasn’t nothing either. It made you jump, after all. Advaita calls this mithyā.'],
    mr: ['३. मग ते काहीच नव्हते?', 'अगदी तसेही नाही', 'खरे नव्हते, पण काहीच नव्हते असेही नाही. त्याने तुम्हाला उडी मारायला लावलीच की! याला अद्वैत मिथ्या म्हणते.'] },
  { en: ['4. And I?', '“I am small, I am alone”', 'That too, says Śaṅkara, is such a snake. Bring a lamp.'],
    mr: ['४. आणि मी?', '‘मी लहान आहे, एकटा आहे’', 'शंकराचार्य म्हणतात, हाही तसाच साप आहे. दिवा आणा.'] },
];

export default function RopeInTheDark() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dorsaap-svg" viewBox="0 0 280 200" aria-hidden="true">
          <rect className={selected === 1 ? 'dorsaap-lit' : 'fg-night'} x="4" y="4" width="272" height="188" rx="14" />
          <path className={selected === 0 ? 'dorsaap-snake' : 'dorsaap-rope'} d="M50 150C80 96 112 176 142 130S196 96 222 128" />
          {selected === 0 && <g><path className="dorsaap-head" d="M214 122C222 104 246 104 252 122C248 136 228 140 214 132Z" /><circle className="fg-fire" cx="238" cy="118" r="3.5" /><path className="fg-redline" d="M252 124L268 120M252 124L266 132" /></g>}
          {selected === 1 && <g><path className="fg-wood" d="M116 60H164C162 74 154 78 140 78S118 74 116 60Z" /><path className="fg-fire" d="M140 22C126 42 130 56 140 58S154 42 140 22Z" /><path className="dorsaap-strand" d="M62 134L72 142M92 134L100 146M118 146L130 142M152 118L164 124M184 110L194 120" /></g>}
          {selected === 2 && <text className="dorsaap-word" x="140" y="70" textAnchor="middle">मिथ्या</text>}
          {selected === 3 && <g className="dorsaap-me"><circle cx="140" cy="44" r="11" /><path d="M122 92C122 68 128 60 140 60S158 68 158 92Z" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'वाटेत काहीतरी पडले आहे.' : 'Something is lying on the path.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पुन्हा पाहा' : 'Look again'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel dorsaap-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="dorsaap-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'अद्वैताचे सर्वांत प्रसिद्ध उदाहरण.'
          : 'The best-known example of Advaita.'}
      </figcaption>
    </figure>
  );
}
