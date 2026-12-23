'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Hotṛ', 'He calls', 'With verses from the Ṛgveda he invites the gods: “I praise Agni.” The very first word of the Veda is the name of this fire.'],
    mr: ['होता', 'बोलावतो', 'ऋग्वेदातल्या ऋचा म्हणून तो देवांना बोलावतो: ‘अग्निमीळे’, मी अग्नीची स्तुती करतो. वेदाचा पहिला शब्दच या अग्नीचे नाव आहे.'] },
  { en: ['Adhvaryu', 'He does the work', 'Measuring, pouring, laying the bricks. While his hands are busy he murmurs the formulas of the Yajurveda.'],
    mr: ['अध्वर्यू', 'काम करतो', 'मोजणे, आहुती देणे, विटा रचणे. हात कामात असतात, आणि ओठांवर यजुर्वेदातले मंत्र.'] },
  { en: ['Udgātṛ', 'He sings', 'He takes verses, most of them from the Ṛgveda, and stretches them into melody. That is the Sāmaveda.'],
    mr: ['उद्गाता', 'गातो', 'बहुतेक ऋग्वेदातल्याच ऋचा घेऊन तो त्यांना सुरांत ताणतो, लांबवतो. तोच सामवेद.'] },
  { en: ['Brahman', 'He keeps silent', 'He sits and watches. If the others make a mistake, he puts it right. Later the Atharvaveda became his Veda.'],
    mr: ['ब्रह्मा', 'गप्प बसतो', 'तो बसून लक्ष ठेवतो. कोणाचे काही चुकले, तर तो ते सावरतो. पुढे अथर्ववेद त्याचा मानला गेला.'] },
];

export default function OneFireFourPriests() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg yadnya-svg" viewBox="0 0 300 210" aria-hidden="true">
          <path className="fg-wood" d="M110 118H190L180 142H120Z" />
          <path className="fg-fire" d="M150 118C128 104 134 88 146 76C146 88 154 88 152 66C168 80 176 104 150 118Z" />
          <g className={selected === 0 ? 'fg-red' : 'fg-dim'}><g className="" transform="translate(40 90) scale(1)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g></g>
          <g className={selected === 1 ? 'fg-red' : 'fg-dim'}><g className="" transform="translate(260 90) scale(1)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g></g>
          <g className={selected === 2 ? 'fg-red' : 'fg-dim'}><g className="" transform="translate(40 196) scale(1)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g></g>
          <g className={selected === 3 ? 'fg-red' : 'fg-dim'}><g className="" transform="translate(260 196) scale(1)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g></g>
          {selected === 0 && <path className="fg-line" d="M66 46C72 50 72 56 66 60M74 40C84 48 84 58 74 66M82 34C96 46 96 60 82 72" />}
          {selected === 1 && <path className="fg-line" d="M238 76L186 92M186 92m-8 0a8 5 0 1 0 16 0a8 5 0 1 0 -16 0" />}
          {selected === 2 && <path className="fg-line" d="M66 160C78 140 88 176 100 156S122 168 132 152" />}
          {selected === 3 && <path className="fg-line" d="M200 160C210 148 226 148 234 160C226 172 210 172 200 160M217 160m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक अग्नी, चार ऋत्विज. कोण काय करतो?' : 'One fire, four priests. What does each one do?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'ऋत्विज निवडा' : 'Choose a priest'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel yadnya-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="yadnya-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मोठ्या सोमयज्ञाचे हे साधे चित्र. प्रत्यक्षात चौघांनाही मदतनीस असत.'
          : 'A simple sketch of the great Soma sacrifice. In reality each of the four had helpers.'}
      </figcaption>
    </figure>
  );
}
