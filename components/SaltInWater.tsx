'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. In the evening', '“Put this salt in the water”', 'Uddālaka gives his son a lump of salt and sends him to bed.'],
    mr: ['१. संध्याकाळी', '‘हे मीठ पाण्यात टाक’', 'उद्दालक मुलाला मिठाचा खडा देतात, आणि झोपायला पाठवतात.'] },
  { en: ['2. In the morning', '“Bring me the salt back”', 'Śvetaketu gropes about in the water. There is none left. Is it gone?'],
    mr: ['२. सकाळी', '‘ते मीठ परत आण’', 'श्वेतकेतू पाण्यात चाचपडतो. मीठ सापडत नाही. गेले कुठे?'] },
  { en: ['3. Sip from the top', '“How is it?” – “Salty.”', 'The eyes say: there’s nothing there. The tongue knows better.'],
    mr: ['३. वरून घोट घे', '‘कसे आहे?’ ‘खारट.’', 'डोळे म्हणतात, इथे काहीच नाही. जिभेला मात्र कळते.'] },
  { en: ['4. Sip from the bottom', '“And here?” – “Salty.”', 'From the middle, from the bottom: salty everywhere. It has not gone. It is in every drop.'],
    mr: ['४. तळातून घोट घे', '‘आणि इथे?’ ‘खारट.’', 'मधून, तळातून, सगळीकडे खारट. ते गेलेले नाही. थेंबाथेंबात आहे.'] },
  { en: ['5. You too', '“You do not see it, but it is here”', '“That finest essence is the self of all this. That is the truth. You are that, Śvetaketu.”'],
    mr: ['५. तूसुद्धा', '‘तुला दिसत नाही, पण ते इथेच आहे’', '‘हे जे अतिसूक्ष्म, तोच या सगळ्याचा आत्मा. तेच सत्य. ते तूच आहेस, श्वेतकेतू.’'] },
];

export default function SaltInWater() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg khare-svg" viewBox="0 0 240 220" aria-hidden="true">
          <path className="fg-water" d="M58 70H182L170 200H70Z" />
          <path className="fg-line" d="M52 40L70 204H170L188 40" />
          {selected === 0 && <path className="fg-paper" d="M108 156L128 148L142 160L134 178L112 176Z" />}
          {selected === 1 && <path className="fg-line" d="M112 136C112 124 130 124 130 134C130 144 120 142 120 152M120 162V164" />}
          {selected === 2 && <circle className="fg-gold" cx="120" cy="84" r="11" />}
          {selected === 3 && <circle className="fg-gold" cx="120" cy="184" r="11" />}
          {selected === 4 && [[88, 90], [120, 84], [152, 92], [84, 120], [112, 116], [144, 122], [92, 152], [122, 148], [150, 156], [88, 182], [118, 180], [150, 184]].map(([x, y]) => <circle key={`${x}-${y}`} className="fg-gold" cx={x} cy={y} r="4" />)}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'मीठ जाते कुठे?' : 'Where does the salt go?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रयोग करून पाहा' : 'Do the experiment'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel khare-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="khare-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'छांदोग्य उपनिषद ६.१३. घरी करून पाहा. एक पेला आणि एक रात्र पुरते.'
          : 'After Chāndogya Upaniṣad 6.13. Try it at home: it takes one glass and one night.'}
      </figcaption>
    </figure>
  );
}
