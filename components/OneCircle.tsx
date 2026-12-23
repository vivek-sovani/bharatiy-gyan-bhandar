'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['A day', 'Morning, noon, night', 'The sun rises, stands overhead and sets. Hunger and tiredness follow it.'],
    mr: ['एक दिवस', 'सकाळ, दुपार, रात्र', 'सूर्य उगवतो, डोक्यावर येतो, मावळतो. भूक आणि झोप त्याच्याच मागे चालतात.'] },
  { en: ['A year', 'Six seasons', 'The same circle, only slower. What does the body good in the heat harms it in the cold.'],
    mr: ['एक वर्ष', 'सहा ऋतू', 'तेच वर्तुळ, फक्त संथ. उन्हाळ्यात जे मानवते, ते थंडीत बाधते.'] },
  { en: ['A life', 'Four stages', 'Slower still. Learning has its time, a home has its time, letting go has its time.'],
    mr: ['एक आयुष्य', 'चार आश्रम', 'आणखी संथ. शिकण्याची वेळ असते, संसाराची असते, आणि सोडून देण्याचीही.'] },
  { en: ['And what for?', 'Four aims', 'A rhythm alone isn’t a goal. So the tradition asks what all this is for: dharma, artha, kāma, mokṣa.'],
    mr: ['आणि कशासाठी?', 'चार पुरुषार्थ', 'फक्त ताल सांभाळणे हे ध्येय नाही. म्हणून परंपरा विचारते, हे सगळे कशासाठी? धर्म, अर्थ, काम, मोक्ष.'] },
];

export default function OneCircle() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vartul-svg" viewBox="0 0 220 200" aria-hidden="true">
          <circle className="fg-line" cx="110" cy="100" r="82" />
          {Array.from({ length: [8, 6, 4, 4][selected] }).map((_, i, all) => { const a = (i / all.length) * Math.PI * 2 - Math.PI / 2; return <circle key={i} className={i % 2 ? 'fg-gold' : 'fg-red'} cx={110 + Math.cos(a) * 82} cy={100 + Math.sin(a) * 82} r={[6, 8, 11, 11][selected]} />; })}
          {selected === 0 && <g><circle className="fg-gold" cx="110" cy="100" r="22" /><path className="fg-line" d="M110 66V56M110 134V144M76 100H66M144 100H154M86 76L79 69M134 124L141 131M134 76L141 69M86 124L79 131" /></g>}
          {selected === 1 && <g><path className="fg-wood" d="M105 146L107 104H113L115 146Z" /><circle className="fg-leaf" cx="110" cy="86" r="32" /></g>}
          {selected === 2 && <g className="fg-red"><circle cx="110" cy="72" r="12" /><path d="M90 136C90 100 96 88 110 88S130 100 130 136Z" /></g>}
          {selected === 3 && <g><path className="fg-redline" d="M110 100V42M110 100H168M110 100V158M110 100H52" /><circle className="fg-gold" cx="110" cy="100" r="12" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एकच वर्तुळ, तीन वेग, आणि एक प्रश्न.' : 'One circle, three speeds, and a question.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'एक वर्तुळ निवडा' : 'Choose a circle'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vartul-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vartul-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'या भागातल्या चार विषयांसाठी आम्ही काढलेले चित्र.'
          : 'Our own picture for the four topics of this chapter.'}
      </figcaption>
    </figure>
  );
}
