'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Only stars', 'Seven bright points', 'Without a name you see just dots.'],
    mr: ['नुसते तारे', 'सात ठळक ठिपके', 'नाव नसेल, तर दिसतात फक्त ठिपके.'] },
  { en: ['India', 'Seven sages, saptarṣi', 'And beside one of them the little star Arundhatī.'],
    mr: ['भारत', 'सप्तर्षी', 'आणि त्यातल्या एकाजवळ छोटी अरुंधती.'] },
  { en: ['America', 'A dipper', 'A big spoon with a long handle.'],
    mr: ['अमेरिका', 'मोठी डाव', 'लांब दांड्याची डाव.'] },
  { en: ['England', 'A plough', 'The same seven stars. Everybody sees something, nobody sees the same.'],
    mr: ['इंग्लंड', 'नांगर', 'तारे तेच सात. प्रत्येकाला काहीतरी दिसते, पण एकसारखे कोणालाच नाही.'] },
  { en: ['And you?', '“No thought without a word”', 'Try to think of something without any word, says Bhartṛhari. How far do you get?'],
    mr: ['आणि तुम्ही?', '‘शब्दाशिवाय विचार नाही’', 'भर्तृहरी म्हणतात, शब्दाशिवाय काही विचार करून पाहा. किती जमते?'] },
];

export default function SameSkyManyPictures() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg saptarshi-svg" viewBox="0 0 280 190" aria-hidden="true">
          <rect className="fg-night" x="4" y="4" width="272" height="182" rx="14" />
          {selected === 2 && <path className="saptarshi-l" d="M40 62L82 56L112 78L148 92L156 136L222 132L226 86L148 92" />}
          {selected === 3 && <g><path className="saptarshi-l" d="M40 62L82 56L112 78L148 92L156 136L222 132L226 86L148 92" /><path className="saptarshi-p" d="M156 136L188 168L222 132Z" /></g>}
          {selected === 1 && <g className="saptarshi-r">{[[40, 62], [82, 56], [112, 78], [148, 92], [156, 136], [222, 132], [226, 86]].map(([x, y]) => <path key={x} d={`M${x - 11} ${y + 26}C${x - 11} ${y + 10} ${x + 11} ${y + 10} ${x + 11} ${y + 26}ZM${x - 6} ${y + 5}a6 6 0 1 0 12 0a6 6 0 1 0 -12 0`} />)}</g>}
          <g className="saptarshi-s">{[[40, 62], [82, 56], [112, 78], [148, 92], [156, 136], [222, 132], [226, 86]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" />)}{selected === 1 && <circle cx="92" cy="47" r="2.5" />}</g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'स्वच्छ रात्री उत्तरेकडे पाहा.' : 'Look up on a clear night, to the north.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'नाव द्या' : 'Give it a name'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel saptarshi-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="saptarshi-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'उदाहरण आमचे. त्यामागचा प्रश्न भर्तृहरींचा (वाक्यपदीय १.१३१).'
          : 'Our example. The question behind it is Bhartṛhari’s (Vākyapadīya 1.131).'}
      </figcaption>
    </figure>
  );
}
