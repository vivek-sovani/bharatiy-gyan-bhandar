'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. First of all', 'Poison', 'Nobody wants it. Śiva drinks it and keeps it in his throat.'],
    mr: ['१. सर्वांत आधी', 'विष', 'ते कोणालाच नको असते. शिव ते पितात, आणि गळ्यातच धरून ठेवतात.'] },
  { en: ['2. Then', 'A cow, a horse, an elephant, a tree', 'Kāmadhenu, Uccaiḥśravas, Airāvata, Pārijāta. Everyone grabs something.'],
    mr: ['२. मग', 'गाय, घोडा, हत्ती, झाड', 'कामधेनू, उच्चैःश्रवा, ऐरावत, पारिजात. ज्याला जे हवे, ते तो उचलतो.'] },
  { en: ['3. And then', 'Lakṣmī', 'She looks round, and chooses for herself.'],
    mr: ['३. आणि मग', 'लक्ष्मी', 'ती सगळीकडे पाहते, आणि स्वतःच निवड करते.'] },
  { en: ['4. Last of all', 'Amṛta', 'Dhanvantari brings it. The quarrel begins at once.'],
    mr: ['४. शेवटी', 'अमृत', 'धन्वंतरी ते घेऊन येतात. आणि लगेच भांडण सुरू!'] },
  { en: ['And today?', 'Whoever churns gets poison first', 'That’s how people use the story: in every big undertaking the bitter comes before the good.'],
    mr: ['आणि आज?', 'घुसळले, की आधी विषच येते', 'लोक आजही या गोष्टीचा असा दाखला देतात: मोठ्या कामात आधी कडू अनुभव येतात, चांगले फळ नंतर मिळते.'] },
];

export default function WhatTheSeaGaveUp() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg manthan-svg" viewBox="0 0 300 210" aria-hidden="true">
          <path className="fg-water" d="M4 142C40 128 70 152 104 140S176 128 208 142S268 150 296 138V206H4Z" />
          <path className="manthan-hill" d="M124 142L134 40L150 22L166 40L176 142Z" /><path className="manthan-snake" d="M14 92C60 84 96 92 126 98C142 106 160 88 176 96C210 104 250 84 286 90" /><circle className="manthan-head" cx="288" cy="90" r="9" />
          <path className="manthan-tort" d="M104 172C112 146 188 146 196 172Z" /><circle className="manthan-tort" cx="206" cy="166" r="8" />
          <g className="fg-gold">{[26, 52].map((x) => <g key={x}><circle cx={x} cy="66" r="9" /><path d={`M${x - 11} 124C${x - 11} 90 ${x - 6} 78 ${x} 78S${x + 11} 90 ${x + 11} 124Z`} /></g>)}</g><g className="fg-red">{[232, 258].map((x) => <g key={x}><circle cx={x} cy="66" r="9" /><path d={`M${x - 11} 124C${x - 11} 90 ${x - 6} 78 ${x} 78S${x + 11} 90 ${x + 11} 124Z`} /></g>)}</g>
          {selected === 0 && <path className="manthan-poison" d="M66 40C60 18 84 10 92 22C104 12 122 26 110 42C104 54 74 54 66 40Z" />}
          {selected === 1 && <g><path className="fg-paper" d="M76 178V158L82 150H102L108 142L114 152L108 158V178H102V166H84V178Z" /><path className="fg-leaf" d="M228 178H234V160C218 160 218 138 232 140C246 136 248 160 236 160V178Z" /></g>}
          {selected === 2 && <g><path className="manthan-lotus" d="M74 186C60 176 62 164 72 162C76 152 92 152 96 162C108 164 108 176 94 186Z" /><path className="fg-red" d="M84 162C70 150 72 128 84 128S98 150 84 162Z" /><circle className="fg-red" cx="84" cy="118" r="8" /></g>}
          {selected === 3 && <path className="fg-gold" d="M70 154H98L94 160C110 172 104 192 84 192S58 172 74 160ZM74 146H94V152H74Z" />}
          {selected === 4 && <g><path className="manthan-poison" d="M60 186m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0" /><path className="fg-redline" d="M84 186H212M202 178L214 186L202 194" /><circle className="fg-gold" cx="236" cy="186" r="14" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'देव आणि असुर क्षीरसागर घुसळतात. डोंगराची रवी, सापाची दोरी.' : 'Gods and asuras churn the ocean of milk. The mountain is the stick, the snake the rope.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'घुसळा' : 'Churn'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel manthan-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="manthan-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'महाभारत, विष्णुपुराण, भागवत आणि इतरत्र. क्रम बदलतो.'
          : 'Told in the Mahābhārata, the Viṣṇu- and Bhāgavata-purāṇa and elsewhere. The order varies.'}
      </figcaption>
    </figure>
  );
}
