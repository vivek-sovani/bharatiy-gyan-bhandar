'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Sāma', 'Talk to him kindly', 'Always first. It costs nothing.'],
    mr: ['साम', 'गोड बोला', 'नेहमी आधी हेच. याला खर्च नाही.'] },
  { en: ['Dāna', 'Give him something', 'Often cheaper than a war.'],
    mr: ['दान', 'काहीतरी द्या', 'अनेकदा युद्धापेक्षा स्वस्त.'] },
  { en: ['Bheda', 'Separate him from his friends', 'Works only where there’s already a crack.'],
    mr: ['भेद', 'मित्रांपासून तोडा', 'आधीच तडा असेल, तिथेच चालते.'] },
  { en: ['Daṇḍa', 'Use force', 'Last of the four. The end of a battle nobody knows beforehand.'],
    mr: ['दंड', 'बळ वापरा', 'चारांत शेवटी. लढाईचा शेवट आधी कोणालाच माहीत नसतो.'] },
  { en: ['Māyā · Indrajāla', 'Deceive, bewilder', 'An army that isn’t there. A tent that’s empty.'],
    mr: ['माया · इंद्रजाल', 'फसवा, भुलवा', 'नसलेले सैन्य. रिकामा तंबू.'] },
  { en: ['Upekṣā', 'Look the other way', 'Not every provocation deserves an answer. That too is a way.'],
    mr: ['उपेक्षा', 'दुर्लक्ष करा', 'प्रत्येक चिथावणीला उत्तर द्यायचे नसते. हाही एक उपायच.'] },
];

export default function SevenWaysToWin() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg upay-svg" viewBox="0 0 280 180" aria-hidden="true">
          <path className="fg-line" d="M8 168H272" />
          <g className="fg-gold" transform={selected === 5 ? 'translate(86 0) scale(-1 1)' : undefined}><circle cx="44" cy="78" r="15" /><path d="M16 168C16 114 28 96 44 96S72 114 72 168ZM30 66L34 50L44 60L54 50L58 66Z" /><path d="M56 74L66 80L56 84Z" /></g><g className="fg-red" opacity={selected === 5 ? 0.45 : 1}><circle cx="236" cy="78" r="15" /><path d="M208 168C208 114 220 96 236 96S264 114 264 168ZM222 66L226 50L236 60L246 50L250 66Z" /></g>
          {selected === 0 && <path className="fg-leaf" d="M92 56H152C160 56 164 60 164 68V84C164 92 160 96 152 96H112L94 110L98 96H92C84 96 82 92 82 84V68C82 60 84 56 92 56Z" />}
          {selected === 1 && <g><path className="fg-wood" d="M112 128H168V164H112ZM108 116H172V130H108Z" /><path className="fg-gold" d="M118 116a8 8 0 1 1 16 0ZM132 116a8 8 0 1 1 16 0ZM146 116a8 8 0 1 1 16 0Z" /></g>}
          {selected === 2 && <g><g className="fg-ink"><circle cx="180" cy="108" r="9" /><path d="M166 168C166 132 172 120 180 120S194 132 194 168Z" /></g><path className="fg-redline" d="M206 62L198 92L210 112L200 138L208 166" /></g>}
          {selected === 3 && <path className="fg-line" d="M104 60L176 144M176 60L104 144M104 78L122 60M176 78L158 60" />}
          {selected === 4 && <g>{[96, 132, 168].map((x) => <path key={x} className="upay-tent" d={`M${x - 16} 168L${x} 112L${x + 16} 168Z`} />)}</g>}
          {selected === 5 && <path className="fg-line" d="M176 64L160 58M176 80H156M176 96L160 102" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'शेजारी त्रास देतो आहे. कामंदक काय सांगतात?' : 'A difficult neighbour. What does Kāmandaka advise?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'उपाय करून पाहा' : 'Try a way'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel upay-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="upay-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'चार पारंपरिक उपाय, आणि कामंदकांनी सांगितलेले आणखी तीन.'
          : 'The four classical means, and three more in Kāmandaka.'}
      </figcaption>
    </figure>
  );
}
