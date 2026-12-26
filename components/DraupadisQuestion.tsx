'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['The game', 'He loses everything', 'Gold, cattle, kingdom. One throw after another.'],
    mr: ['खेळ', 'युधिष्ठिर सगळे हरतो', 'सोने, गाई, राज्य. एकामागून एक डाव.'] },
  { en: ['And then', 'The brothers, one by one. Then himself.', 'Yudhiṣṭhira stakes himself, and loses.'],
    mr: ['आणि मग', 'एकेक भाऊ. मग स्वतः.', 'युधिष्ठिर स्वतःलाच पणाला लावतो, आणि हरतो.'] },
  { en: ['Last of all', 'Draupadī', '“You still have your wife,” says Śakuni.'],
    mr: ['सगळ्यांत शेवटी', 'द्रौपदी', '‘अजून तुझी बायको आहे,’ शकुनी म्हणतो.'] },
  { en: ['Her question', '“Whom did you lose first, yourself or me?”', 'If he was already a slave, what right had he to stake her?'],
    mr: ['तिचा प्रश्न', '‘आधी कोणाला हरलास, स्वतःला की मला?’', 'तो आधीच दास झाला होता, तर तिला पणाला लावायचा त्याला काय अधिकार?'] },
  { en: ['The answer', 'Silence', 'Bhīṣma says: “Dharma is subtle.” Only young Vikarṇa speaks up for her. The war begins in this hall.'],
    mr: ['उत्तर', 'शांतता', 'भीष्म म्हणतात, ‘धर्म सूक्ष्म आहे.’ फक्त तरुण विकर्ण तिच्या बाजूने बोलतो. युद्धाची सुरुवात याच सभेत होते.'] },
];

export default function DraupadisQuestion() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dyut-svg" viewBox="0 0 280 210" aria-hidden="true">
          {selected < 3 && <g><path className="fg-wood" d="M110 20H170V76H226V136H170V192H110V136H54V76H110Z" /><path className="dyut-g" d="M130 20V192M150 20V192M54 96H226M54 116H226M110 38H170M110 57H170M110 155H170M110 174H170M72 76V136M91 76V136M189 76V136M208 76V136" /><rect className="fg-paper" x="110" y="76" width="60" height="60" />{[0, 1].map((i) => <g key={i} transform={`translate(${124 + i * 14} ${88 + i * 18}) rotate(${i ? 18 : -12})`}><rect className="fg-ink" x="-10" y="-5" width="32" height="11" rx="2" /><circle className="fg-paper" cx="0" cy="0" r="2" /><circle className="fg-paper" cx="12" cy="0" r="2" /></g>)}
          {selected === 0 && <g className="fg-gold">{[20, 32, 26].map((x, i) => <circle key={i} cx={x} cy={180 - i * 12} r="10" />)}</g>}{selected === 1 && <g className="fg-ink">{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${22 + (i > 2 ? 212 : 0) + (i > 2 ? (i - 3) * 24 : i * 24)} 206)`}><circle cy="-32" r="7" /><path d="M-9 0C-9 -18 -5 -24 0 -24S9 -18 9 0Z" /></g>)}</g>}{selected === 2 && <g className="fg-red" transform="translate(244 206)"><circle cy="-50" r="10" /><path d="M-20 0C-14 -30 -10 -38 0 -38S14 -30 20 0Z" /></g>}</g>}
          {selected >= 3 && <g><path className="fg-line" d="M8 194H272" />{[20, 48, 76, 204, 232, 260].map((x) => <g key={x} className="dyut-old" transform={`translate(${x} 194)`}><circle cy="-66" r="10" /><path d="M-13 0V-34C-13 -50 -8 -54 0 -54S13 -50 13 -34V0Z" />{selected === 4 && <path className="dyut-band" d="M-9 -69H9V-64H-9Z" />}</g>)}<g className="fg-red"><circle cx="140" cy="88" r="14" /><path d="M110 194C118 130 126 106 140 106S162 130 170 194ZM126 80C124 100 118 120 112 136C108 118 114 82 140 72Z" /></g>{selected === 3 && <text className="fg-ask" x="140" y="56" textAnchor="middle">?</text>}</g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'द्यूताची सभा, पाहणारा अख्खा दरबार, आणि ज्याचे उत्तर कोणीच दिले नाही, असा एक प्रश्न.' : 'A gaming hall, a whole court looking on, and a question that nobody answers.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'डाव पाहा' : 'Follow the game'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel dyut-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="dyut-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'महाभारत, सभापर्व. थोडक्यात.'
          : 'Mahābhārata, Sabhā-parva. Shortened.'}
      </figcaption>
    </figure>
  );
}
