'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Three legs', 'Dharma, artha, kāma', 'What is right, what one lives on, what gives joy. Together they are called trivarga, and the table stands.'],
    mr: ['तीन पाय', 'धर्म, अर्थ, काम', 'योग्य काय, जगायला काय लागते, आनंद कशात. तिघांना मिळून त्रिवर्ग म्हणतात, आणि टेबल उभे राहते.'] },
  { en: ['Without dharma', 'Rich and merry, for a while', 'Then nobody trusts anyone any more, and everything slides off the table.'],
    mr: ['धर्म काढला', 'पैसा आहे, मजाही आहे', 'पण कोणाचा कोणावर विश्वास उरत नाही, आणि सगळे घसरून खाली येते.'] },
  { en: ['Without artha', 'Good intentions, empty pot', 'Kauṭilya says it bluntly: dharma and kāma have their root in artha.'],
    mr: ['अर्थ काढला', 'हेतू चांगला, भांडे रिकामे', 'कौटिल्य रोखठोक सांगतात: धर्म आणि काम यांचे मूळ अर्थात आहे.'] },
  { en: ['Without kāma', 'Everything right, nothing beautiful', 'The table still stands but sags in the middle. Even Kauṭilya says: one should not live without pleasures.'],
    mr: ['काम काढला', 'सगळे बरोबर, पण रुक्ष', 'टेबल उभे आहे, पण मधोमध वाकले आहे. कौटिल्यही म्हणतात, सुखाशिवाय राहू नये.'] },
  { en: ['The lamp', 'Mokṣa', 'The fourth came later. It isn’t another leg. It asks who is sitting at the table.'],
    mr: ['दिवा', 'मोक्ष', 'चौथा नंतर आला. तो आणखी एक पाय नाही. तो विचारतो, टेबलाशी बसले आहे कोण?'] },
];

export default function TableAndLamp() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg mej-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-line" d="M10 184H270" />
          <clipPath id="mej-floor"><path d="M0 0H280V183H0Z" /></clipPath><g clipPath="url(#mej-floor)">
          <g transform={selected === 1 ? 'rotate(-15 220 184)' : selected === 2 ? 'rotate(15 60 184)' : ''}>
          {selected !== 1 && <path className="fg-red" d="M52 104H68V184H52Z" />}{selected !== 3 && <path className="fg-leaf" d="M132 104H148V184H132Z" />}{selected !== 2 && <path className="fg-gold" d="M212 104H228V184H212Z" />}
          <path className="fg-wood" d={selected === 3 ? 'M30 92H250V106Q140 150 30 106Z' : 'M30 92H250V106H30Z'} />
          {selected !== 4 && <g><path className="fg-ink" d="M70 92L64 70H100L94 92Z" /><circle className="fg-fire" cx="190" cy="82" r="10" /><circle className="fg-gold" cx="208" cy="84" r="8" /></g>}</g></g>
          {selected === 4 && <g><circle className="mej-glow" cx="140" cy="56" r="44" /><path className="fg-fire" d="M140 28C126 50 128 66 140 68S154 50 140 28Z" /><path className="fg-wood" d="M108 70H172C168 88 154 92 140 92S112 88 108 70Z" /></g>}
          <text className="fg-txt" x="60" y="198" textAnchor="middle">{selected === 1 ? '' : 'धर्म'}</text><text className="fg-txt" x="140" y="198" textAnchor="middle">{selected === 3 ? '' : 'काम'}</text><text className="fg-txt" x="220" y="198" textAnchor="middle">{selected === 2 ? '' : 'अर्थ'}</text>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'तीन पायांचे टेबल आणि एक दिवा. काहीतरी काढून पाहा.' : 'A table with three legs, and a lamp. Take something away.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'एक निवडा' : 'Choose one'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel mej-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="mej-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'टेबल हे आमचे चित्र. कौटिल्यांचे शब्द: अर्थशास्त्र १.७.'
          : 'The table is our picture. Kauṭilya’s words: Arthaśāstra 1.7.'}
      </figcaption>
    </figure>
  );
}
