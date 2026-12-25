'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. The visitor', '“Who is that?”', 'The gods have won a battle and are proud of themselves. Suddenly a strange being stands there. Nobody knows it. It lays down a blade of grass.'],
    mr: ['१. पाहुणा', '‘हा कोण?’', 'देवांनी लढाई जिंकली आहे, आणि ते स्वतःवर खूश आहेत. अचानक समोर एक अनोळखी यक्ष उभा राहतो. तो गवताची एक काडी खाली ठेवतो.'] },
  { en: ['2. Fire', '“I can burn everything on earth!”', '“Then burn this,” says the being. Agni rushes at it with all his might. The blade stays green.'],
    mr: ['२. अग्नी', '‘पृथ्वीवरचे सगळे मी जाळू शकतो!’', '‘मग हे जाळ,’ यक्ष म्हणतो. अग्नी सगळी शक्ती एकवटून धावतो. काडी हिरवीच राहते.'] },
  { en: ['3. Wind', '“I can carry off everything on earth!”', '“Then carry this.” Vāyu blows and blows. The blade doesn’t even tremble.'],
    mr: ['३. वायू', '‘पृथ्वीवरचे सगळे मी उडवू शकतो!’', '‘मग हे उडव.’ वायू जोर लावतो, आणखी लावतो. काडी थरथरतही नाही.'] },
  { en: ['4. Indra', 'Gone!', 'Indra himself comes. The being vanishes. He could go home now. He stays where he is, and wonders.'],
    mr: ['४. इंद्र', 'नाहीसा!', 'आता स्वतः इंद्र येतो, आणि यक्ष दिसेनासा होतो. इंद्र परत जाऊ शकला असता. पण तो विचार करत तिथेच थांबतो.'] },
  { en: ['5. Umā', '“That was brahman”', 'A radiant woman, Umā Haimavatī, tells him: the victory was never yours. Because he waited, Indra was the first to understand.'],
    mr: ['५. उमा', '‘ते ब्रह्म होते’', 'तेजस्वी उमा हैमवती त्याला सांगते: तो विजय तुमचा नव्हताच. इंद्र थांबला, म्हणून त्यालाच हे आधी कळले.'] },
];

export default function BladeOfGrass() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg gavat-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-line" d="M10 180H270" />
          {selected < 3 && <g><path className="fg-dim" d="M140 24C170 24 176 60 172 96C200 110 204 150 200 166H80C76 150 80 110 108 96C104 60 110 24 140 24Z" /><path className="fg-line" d="M128 62h.1M152 62h.1" strokeWidth="7" strokeLinecap="round" /></g>}
          {selected === 1 && <path className="fg-fire" d="M58 180C20 156 34 128 52 108C52 128 66 124 62 92C96 116 104 156 58 180Z" />}
          {selected === 2 && <path className="fg-line" d="M16 120H92C112 120 112 96 96 98M10 138H112M22 156H98C116 156 116 176 100 174" />}
          {selected === 3 && <g><g className="fg-ink" transform="translate(74 180) scale(1)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g></g>}
          {selected === 4 && <g><g className="fg-ink" transform="translate(74 180) scale(1)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g><path className="fg-gold" d="M214 40a15 15 0 1 0 .1 0M192 180C190 130 200 74 214 74S240 130 238 180Z" /><path className="fg-line" d="M214 26V10M184 40L170 32M244 40L258 32" /></g>}
          <path className="fg-leaf" d="M134 180C134 150 142 134 158 124C150 142 146 160 144 180Z" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'देवांना गवताची एक काडी हलवता येईल का?' : 'Can the gods move one blade of grass?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'गोष्ट पुढे न्या' : 'Follow the story'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel gavat-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="gavat-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'केनोपनिषद, खंड ३ आणि ४. गोष्ट थोडक्यात सांगितली आहे.'
          : 'After Kena Upaniṣad 3 and 4, retold briefly.'}
      </figcaption>
    </figure>
  );
}
