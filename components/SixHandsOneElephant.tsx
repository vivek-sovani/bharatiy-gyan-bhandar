'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['The leg', '“A pillar!”', 'He’s right. There where he stands.'],
    mr: ['पाय', '‘खांब!’', 'त्याचे बरोबर आहे. तो जिथे उभा आहे, तिथून.'] },
  { en: ['The tail', '“A rope!”', 'Right too.'],
    mr: ['शेपूट', '‘दोरी!’', 'याचेही बरोबर.'] },
  { en: ['The trunk', '“A thick branch!”', 'It even moves.'],
    mr: ['सोंड', '‘जाड फांदी!’', 'ती हलतेही!'] },
  { en: ['The ear', '“A winnowing basket!”', 'You can feel the wind.'],
    mr: ['कान', '‘सूप!’', 'वाराही लागतो.'] },
  { en: ['The belly', '“A wall!”', 'Big and warm.'],
    mr: ['पोट', '‘भिंत!’', 'मोठी आणि उबदार.'] },
  { en: ['Step back', 'An elephant', 'All were right, and all were wrong when they said “only”. That is anekānta: many sides.'],
    mr: ['थोडे मागे सरा', 'हत्ती', 'सगळे बरोबर होते. चूक झाली ती ‘हत्ती म्हणजे फक्त एवढेच’ असे म्हणण्यात. हाच अनेकांत: एका गोष्टीला अनेक बाजू.'] },
];

export default function SixHandsOneElephant() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg hatti-svg" viewBox="0 0 300 200" aria-hidden="true">
          <path className="fg-line" d="M8 184H292" /><path className="hatti-body" opacity={selected === 5 ? 1 : 0.32} d="M52 184V104C52 62 92 48 140 48H176C186 34 214 30 232 42C258 56 262 84 262 108C262 134 270 152 284 150L286 160C260 168 246 146 244 118C240 124 232 128 222 128V184H190V140H104V184H72V128Z" />
          {selected === 5 && <g><path className="hatti-ear" d="M186 58C168 66 166 104 186 116C204 110 210 78 200 60Z" /><circle className="hatti-eye" cx="234" cy="72" r="4" /><path className="fg-line" d="M52 100C40 110 38 128 42 146" /></g>}
          {selected === 0 && <path className="fg-red" d="M190 134H222V184H190Z" />}{selected === 1 && <path className="hatti-tail" d="M54 98C38 110 36 130 42 152" />}{selected === 2 && <path className="fg-red" d="M250 72C262 84 262 98 262 108C262 134 270 152 284 150L286 160C260 168 246 146 244 118Z" />}{selected === 3 && <path className="fg-red" d="M186 58C168 66 166 104 186 116C204 110 210 78 200 60Z" />}{selected === 4 && <path className="fg-red" d="M100 72H168V136H100Z" />}
          {selected < 5 && <g className="fg-gold" transform={`translate(${[164, 14, 274, 140, 134][selected]} ${[184, 184, 184, 184, 184][selected]})`}><circle cy="-46" r="9" /><path d="M-12 0L-8 -28C-6 -36 6 -36 8 -28L12 0Z" /><path className="hatti-band" d="M-9 -49H9V-44H-9Z" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'आंधळे हत्तीला हात लावतात, आणि भांडतात.' : 'Blind people touch an elephant and quarrel.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'हात लावा' : 'Touch it'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel hatti-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="hatti-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'ही गोष्ट जैन, बौद्ध, हिंदू सगळेच सांगतात. सर्वांत जुनी लिखित आवृत्ती बौद्ध आहे (उदान ६.४).'
          : 'Jains, Buddhists and Hindus all tell this story. The oldest written version is Buddhist (Udāna 6.4).'}
      </figcaption>
    </figure>
  );
}
