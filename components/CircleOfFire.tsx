'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. A glowing stick', 'One point', 'In the dark someone holds a burning stick. You see one red dot.'],
    mr: ['१. जळती काडी', 'एक ठिपका', 'अंधारात कोणीतरी जळती काडी धरली आहे. दिसतो एक लाल ठिपका.'] },
  { en: ['2. Whirl it', 'A wheel of fire!', 'Now there’s a circle, clear and round. You could swear to it.'],
    mr: ['२. गरगर फिरवा', 'आगीचे चक्र!', 'आता एक वर्तुळ दिसते, स्पष्ट आणि गोल. शपथेवर सांगाल!'] },
  { en: ['3. Stop', 'Where did it go?', 'Did it go away? Did it go back into the stick? Neither. It was never there.'],
    mr: ['३. थांबवा', 'ते गेले कुठे?', 'निघून गेले? काडीत परत शिरले? दोन्ही नाही. ते कधी नव्हतेच.'] },
  { en: ['4. And the world?', '“So too consciousness, when it moves”', 'Gauḍapāda says: it’s the same with all things that seem to arise and pass away.'],
    mr: ['४. आणि जग?', '‘चैतन्य हलले, की तसेच’', 'गौडपाद म्हणतात, उत्पन्न होताना आणि नाहीशी होताना दिसणाऱ्या सगळ्याच गोष्टींचे असेच आहे.'] },
];

export default function CircleOfFire() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg alat-svg" viewBox="0 0 240 200" aria-hidden="true">
          <rect className="fg-night" x="6" y="4" width="228" height="192" rx="14" />
          {(selected === 1 || selected === 3) && <circle className="alat-ring" cx="120" cy="96" r="62" />}
          {selected === 3 && <g className="alat-star">{[[84, 84], [104, 60], [138, 66], [156, 92], [140, 122], [104, 128], [120, 94]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" />)}</g>}
          {selected !== 3 && <g><path className="alat-stick" d="M120 186L176 74" /><circle className="alat-glow" cx="176" cy="72" r="14" /><circle className="fg-fire" cx="176" cy="72" r="7" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'अलातचक्र, म्हणजे आगीचे वर्तुळ. मोबाइलच्या टॉर्चने करून पाहा.' : 'Alāta-cakra, the circle of fire. You can try it with a torch.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'फिरवून पाहा' : 'Whirl it'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel alat-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="alat-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मांडूक्यकारिका ४.४७–५२ नुसार.'
          : 'After Māṇḍūkya-kārikā 4.47–52.'}
      </figcaption>
    </figure>
  );
}
