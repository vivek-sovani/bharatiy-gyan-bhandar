'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['The order', '“Guard the curd from the crows!”', 'Mother says it and goes out. You stay with the pot. Simple, isn’t it?'],
    mr: ['हुकूम', '‘कावळ्यांपासून दही सांभाळ!’', 'आई सांगते आणि बाहेर जाते. तुम्ही मडक्यापाशी बसता. सोपे आहे, नाही का?'] },
  { en: ['A crow', '“Shoo!”', 'You chase it off. That’s what she said.'],
    mr: ['कावळा', '‘हाड!’', 'तुम्ही त्याला हाकलता. तसेच तर सांगितले होते.'] },
  { en: ['A cat', 'She said nothing about cats', 'Do you let it eat? Then you have followed the words and missed the meaning.'],
    mr: ['मांजर', 'मांजरीबद्दल काही सांगितले नव्हते', 'खाऊ द्यायचे? मग शब्द पाळले, आणि अर्थ हुकला.'] },
  { en: ['The meaning', 'Everything that spoils curd', '“Crow” stands here for a whole group. That is called upalakṣaṇa. Judges still ask this about laws.'],
    mr: ['अर्थ', 'दही बिघडवणारे सगळेच', 'इथे ‘कावळा’ म्हणजे एक अख्खा गट. याला उपलक्षण म्हणतात. कायदा वाचताना न्यायाधीश आजही हेच विचारतात.'] },
];

export default function CurdAndCrows() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dahi-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-line" d="M10 182H270" /><path className="dahi-pot" d="M104 104H176C176 112 192 122 192 144C192 168 170 180 140 180S88 168 88 144C88 122 104 112 104 104Z" /><ellipse className="dahi-curd" cx="140" cy="104" rx="36" ry="9" />
          {selected === 0 && <g><path className="fg-paper" d="M66 18H214A10 10 0 0 1 224 28V60A10 10 0 0 1 214 70H156L140 88L134 70H66A10 10 0 0 1 56 60V28A10 10 0 0 1 66 18Z" stroke="currentColor" strokeWidth="2" /><path className="fg-ink" d="M110 50C118 32 136 30 146 38L158 40L148 46C146 58 128 60 118 54L104 60Z" /></g>}
          {(selected === 1 || selected === 3) && <g><path className="fg-ink" d="M20 94C32 66 60 62 74 76L94 80L76 88C72 106 46 110 34 102L12 112Z" /><circle className="dahi-eye" cx="66" cy="78" r="2.5" /></g>}
          {(selected === 2 || selected === 3) && <g><path className="dahi-cat" d="M216 180C208 150 214 128 232 124L228 106L238 114H248L258 106L256 126C266 142 266 164 262 180ZM216 176C196 176 196 150 206 144C202 158 208 166 216 166Z" /><circle className="dahi-eye" cx="238" cy="122" r="2.5" /><circle className="dahi-eye" cx="249" cy="122" r="2.5" /></g>}
          {selected === 3 && <path className="fg-redline" d="M24 66C50 6 226 6 254 98" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक वाक्य, एक दह्याचे मडके. अर्थ काय होता?' : 'One sentence, one pot of curd. What was meant?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'दही सांभाळा' : 'Guard the curd'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel dahi-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="dahi-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? '‘काकेभ्यो दधि रक्ष्यताम्’ हे संस्कृत परंपरेतले प्रसिद्ध उदाहरण आहे.'
          : 'The sentence “kākebhyo dadhi rakṣyatām” is a classic example of the Sanskrit tradition.'}
      </figcaption>
    </figure>
  );
}
