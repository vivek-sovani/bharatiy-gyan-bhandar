'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. The egg', 'A clear fluid', 'Break it open: no blue, no green, no feathers.'],
    mr: ['१. अंडे', 'पारदर्शक रस', 'फोडून पाहिले, तर निळा नाही, हिरवा नाही, पिसे नाहीत.'] },
  { en: ['2. The peacock', 'All the colours!', 'And yet it all came from the egg. Everything was there, only not apart.'],
    mr: ['२. मोर', 'सगळे रंग!', 'पण मोर आला तो त्या अंड्यातूनच. त्यात सगळे होतेच, फक्त वेगवेगळे नव्हते.'] },
  { en: ['3. Before you speak', 'Everything at once', 'You know what you want to say. But there are no words yet, no order.'],
    mr: ['३. बोलण्याआधी', 'सगळे एकदम', 'काय सांगायचे ते माहीत असते. पण शब्द नसतात, क्रमही नसतो.'] },
  { en: ['4. As you speak', 'Word after word', 'Now the one thought spreads its tail.'],
    mr: ['४. बोलताना', 'शब्दामागून शब्द', 'आता त्या एका विचाराचा पिसारा फुलतो.'] },
];

export default function PeacockEgg() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg morande-svg" viewBox="0 0 280 210" aria-hidden="true">
          {(selected === 0 || selected === 2) && <g><path className="fg-paper" d="M140 30C186 30 206 92 206 126C206 164 178 188 140 188S74 164 74 126C74 92 94 30 140 30Z" />{selected === 2 && <g><circle className="morande-a" cx="122" cy="110" r="13" /><circle className="morande-b" cx="152" cy="98" r="13" /><circle className="fg-gold" cx="142" cy="132" r="13" /></g>}</g>}
          {selected === 1 && <g>{Array.from({ length: 13 }).map((_, i) => <g key={i} transform={`rotate(${-84 + i * 14} 140 170)`}><path className="morande-q" d="M140 170V56" /><ellipse className="morande-b" cx="140" cy="54" rx="12" ry="17" /><circle className="fg-gold" cx="140" cy="50" r="8" /><circle className="morande-a" cx="140" cy="50" r="4.5" /></g>)}<path className="morande-a" d="M116 190C112 160 128 146 132 122C134 106 148 106 150 120C152 146 170 160 164 190Z" /><circle className="morande-a" cx="141" cy="108" r="11" /><path className="fg-gold" d="M150 104L164 110L150 113Z" /></g>}
          {selected === 3 && <g>{['morande-a', 'morande-b', 'fg-gold', 'fg-red', 'fg-leaf'].map((c, i) => <rect key={c} className={c} x={14 + i * 52} y={104 - (i % 2) * 14} width="44" height="30" rx="8" />)}<path className="fg-line" d="M14 160H262M250 152L264 160L250 168" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'भर्तृहरींच्या परंपरेतली आवडती उपमा: मोराच्या अंड्यातला रस.' : 'Bhartṛhari’s followers love this picture: the fluid in a peacock’s egg.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'उबवा' : 'Hatch it'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel morande-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="morande-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मयूराण्डरस. वाक्यपदीयाच्या जुन्या वृत्तीतही ही उपमा येते.'
          : 'Mayūrāṇḍa-rasa. Already in the old commentary on the Vākyapadīya.'}
      </figcaption>
    </figure>
  );
}
