'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Ayodhyā', 'A crown for tomorrow. Exile today.', 'He goes calmly. Sītā: “I’m coming along.” Lakṣmaṇa: “So am I.”'],
    mr: ['अयोध्या', 'उद्या राज्याभिषेक. आज वनवास.', 'राम शांतपणे निघतो. सीता म्हणते, ‘मीही येते.’ लक्ष्मण म्हणतो, ‘मीही.’'] },
  { en: ['Citrakūṭa', 'Two sandals', 'Bharata doesn’t want a stolen throne. He puts Rāma’s sandals on it and waits.'],
    mr: ['चित्रकूट', 'दोन पादुका', 'भरताला असे राज्य नको असते. तो सिंहासनावर रामाच्या पादुका ठेवतो आणि वाट पाहतो.'] },
  { en: ['Pañcavaṭī', 'A golden deer', 'Too beautiful to be true. Sītā is carried off.'],
    mr: ['पंचवटी', 'सोन्याचे हरीण', 'खरे वाटू नये इतके सुंदर. सीतेचे अपहरण होते.'] },
  { en: ['Kiṣkindhā', 'Friendship', 'Rāma, who has lost everything, finds Hanumān.'],
    mr: ['किष्किंधा', 'मैत्री', 'सगळे काही गमावलेल्या रामाला हनुमान भेटतो.'] },
  { en: ['The sea', 'A bridge of stones', 'Everyone carries what they can.'],
    mr: ['समुद्र', 'दगडांचा सेतू', 'प्रत्येक जण जमेल तेवढे उचलतो.'] },
  { en: ['Laṅkā, and home', 'A victory that hurts', 'Sītā is free, but the questions begin. To this day the Uttara-kāṇḍa gives people no peace.'],
    mr: ['लंका, आणि घर', 'बोचणारा विजय', 'सीता मुक्त होते, पण प्रश्न सुरू होतात. उत्तरकांड आजही लोकांना स्वस्थ बसू देत नाही.'] },
];

export default function RoadToLanka() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg ramvaat-svg" viewBox="0 0 260 260" aria-hidden="true">
          <path className="ramvaat-land" d="M70 20C130 6 208 16 236 44C222 78 192 108 176 146C166 178 152 200 140 212C120 192 104 158 92 122C74 92 48 60 70 20Z" /><path className="ramvaat-isle" d="M168 222C182 216 192 230 188 244C178 256 164 246 164 234Z" />
          <path className="fg-line" d="M160 40L132 62L104 112L124 150L150 206L176 234" strokeDasharray="3 8" opacity=".5" />
          <path className="fg-redline" d={['M160 40', 'M160 40L132 62', 'M160 40L132 62L104 112', 'M160 40L132 62L104 112L124 150', 'M160 40L132 62L104 112L124 150L150 206', 'M160 40L132 62L104 112L124 150L150 206L176 234'][selected]} />
          {[[160, 40], [132, 62], [104, 112], [124, 150], [150, 206], [176, 234]].map(([x, y], i) => <circle key={x} className={i === selected ? 'fg-red' : 'fg-gold'} cx={x} cy={y} r={i === selected ? 10 : 6} />)}
          {selected === 1 && <path className="fg-gold" d="M206 66C214 58 222 66 220 80L216 104C214 112 204 112 204 104ZM230 66C238 58 246 66 244 80L240 104C238 112 228 112 228 104Z" />}
          {selected === 2 && <path className="fg-gold" d="M20 128L24 104L20 92L30 98L36 92L38 104L62 104L68 128H62L58 116H36L30 128Z" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'अयोध्येपासून लंकेपर्यंत, परंपरा सांगते तसे.' : 'From Ayodhyā to Laṅkā, as tradition tells it.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'बरोबर चाला' : 'Walk along'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel ramvaat-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="ramvaat-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'हा ढोबळ आराखडा आहे, नकाशा नाही. अनेक ठिकाणे आपल्याच भागात आहेत, असे एकाहून जास्त प्रदेशांतले लोक सांगतात.'
          : 'A rough sketch, not a map. Several places are claimed by more than one region.'}
      </figcaption>
    </figure>
  );
}
