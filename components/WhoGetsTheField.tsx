'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Mitākṣarā', 'Sons, from birth', 'Most of India. As soon as a son is born he has a share in the family land. Daughters get maintenance and a wedding.'],
    mr: ['मिताक्षरा', 'मुलगे, जन्मापासून', 'भारतात बहुतेक ठिकाणी ही पद्धत होती. मुलगा जन्मला, की घरच्या जमिनीत त्याला वाटा मिळे. मुलींना पोषण आणि लग्नाचा खर्च मिळे.'] },
  { en: ['Dāyabhāga', 'Only after father’s death', 'Bengal and Assam. As long as he lives, everything belongs to him. A widow without sons inherits.'],
    mr: ['दायभाग', 'वडिलांच्या मृत्यूनंतरच', 'बंगाल आणि आसाममधली पद्धत. वडील हयात असेपर्यंत सगळे त्यांचे. मुलगा नसलेल्या विधवेला वारसा मिळतो.'] },
  { en: ['1956', 'Daughters too, partly', 'The Hindu Succession Act gives them a share in what their father leaves. By birth the sons are still ahead.'],
    mr: ['१९५६', 'मुलींनाही थोडा वाटा', 'हिंदू उत्तराधिकार कायद्याने वडिलांनी मागे ठेवलेल्या वाट्यात मुलींना हक्क दिला. जन्मसिद्ध हक्क मात्र अजून मुलांनाच.'] },
  { en: ['2005', 'Equal, from birth', 'Daughters have the same share as sons, even if they’re married.'],
    mr: ['२००५', 'समान, जन्मापासून', 'मुलीला मुलाइतकाच वाटा, लग्न झाले असले तरी.'] },
];

export default function WhoGetsTheField() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vaatni-svg" viewBox="0 0 280 200" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <path key={i} className={['vaatni-a', 'vaatni-b', 'vaatni-a', 'vaatni-b'][i]} opacity={[[1, 1, 0.25, 0.25], [0.25, 0.25, 0.25, 0.25], [1, 1, 0.7, 0.7], [1, 1, 1, 1]][selected][i]} d={`M${12 + i * 64} 104H${76 + i * 64}V190H${12 + i * 64}Z`} />)}
          <path className="vaatni-g" d={[0, 1, 2, 3].map((i) => [0, 1, 2].map((k) => `M${20 + i * 64} ${122 + k * 24}q12 -10 24 0t24 0`).join('')).join('')} />
          {[0, 1].map((i) => <g key={i} className="fg-ink" transform={`translate(${44 + i * 64} 100)`} opacity={selected === 1 ? 0.4 : 1}><circle cy="-46" r="9" /><path d="M-13 0V-20C-13 -34 -8 -36 0 -36S13 -34 13 -20V0Z" /></g>)}
          {[2, 3].map((i) => <g key={i} className="fg-red" transform={`translate(${44 + i * 64} 100)`} opacity={[0.35, 0.35, 0.7, 1][selected]}><circle cy="-46" r="9" /><path d="M-18 0C-12 -24 -8 -36 0 -36S12 -24 18 0Z" /><path d="M7 -50C16 -44 14 -30 10 -24L6 -40Z" /></g>)}
          {selected === 1 && <g className="fg-gold" transform="translate(140 104)"><circle cy="-66" r="12" /><path d="M-22 0V-30C-22 -50 -12 -52 0 -52S22 -50 22 -30V0Z" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'वडील, दोन मुलगे, दोन मुली, एक शेत. ते कोणाला?' : 'A father, two sons, two daughters, one field. Who gets it?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'वाटणी करा' : 'Divide it'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vaatni-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vaatni-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'फार सोपे करून मांडले आहे. हा कायदेशीर सल्ला नाही.'
          : 'Greatly simplified. This isn’t legal advice.'}
      </figcaption>
    </figure>
  );
}
