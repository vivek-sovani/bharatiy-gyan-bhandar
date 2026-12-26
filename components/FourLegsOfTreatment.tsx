'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const LEGS = [{ x: 62, en: 'physician', mr: 'वैद्य' }, { x: 106, en: 'medicine', mr: 'औषध' }, { x: 154, en: 'nurse', mr: 'सेवक' }, { x: 198, en: 'patient', mr: 'रोगी' }];
const ITEMS = [
  { missing: -1, tilt: 0, en: ['All four', 'The bed stands', 'Physician, medicine, nurse and patient, each with four good qualities: sixteen in all. Then, says Caraka, an illness that can be cured will be cured.'],
    mr: ['चौघेही आहेत', 'खाट उभी आहे', 'वैद्य, औषध, सेवक आणि रोगी. प्रत्येकाचे चार गुण, मिळून सोळा. मग बरा होण्यासारखा रोग बरा होतोच, असे चरक म्हणतात.'] },
  { missing: 0, tilt: -9, en: ['No good physician', 'Who is in charge?', 'He should have learnt well, seen much, be skilful and clean. Without him the other three are like clay, stick and wheel without a potter.'],
    mr: ['चांगला वैद्य नाही', 'मग ठरवणार कोण?', 'त्याचे शिक्षण पक्के हवे, अनुभव दांडगा हवा, हात कुशल आणि स्वच्छ हवा. तो नसेल, तर बाकीचे तिघे म्हणजे कुंभाराशिवाय माती, काठी आणि चाक!'] },
  { missing: 1, tilt: -5, en: ['No good medicine', 'Bare hands', 'It should be available in plenty, fit the illness, be usable in many forms and not be spoilt.'],
    mr: ['चांगले औषध नाही', 'रिकामे हात', 'औषध भरपूर मिळायला हवे, रोगाला लागू पडायला हवे, अनेक प्रकारे देता यायला हवे, आणि खराब झालेले नको.'] },
  { missing: 2, tilt: 5, en: ['No good nurse', 'And at night?', 'The physician goes home. The nurse stays. Knowing how to care, being handy, fond of the patient and clean: so important was this to Caraka.'],
    mr: ['चांगला सेवक नाही', 'आणि रात्री काय?', 'वैद्य घरी जातो, सेवक थांबतो. त्याला सेवा कळायला हवी, हात चलाख हवा, रोग्याबद्दल माया हवी, आणि स्वच्छता हवी. चरक सेवकालाही इतके महत्त्व देतात.'] },
  { missing: 3, tilt: 9, en: ['The patient won’t join in', 'You are the fourth leg', 'Remember what was said, stick to it, don’t lose heart, and describe the complaint honestly. No one else can do that for you.'],
    mr: ['रोगीच साथ देत नाही', 'चौथा पाय तुम्हीच', 'सांगितलेले लक्षात ठेवा, ते पाळा, धीर सोडू नका, आणि त्रास मोकळेपणाने सांगा. हे तुमच्यासाठी दुसरे कोणी करू शकत नाही.'] },
];

export default function FourLegsOfTreatment() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg khat-svg" viewBox="0 0 260 200" aria-hidden="true">
          <path className="khat-floor" d="M20 160H240" />
          {LEGS.map((l, i) => (
            <g key={i} className={i === item.missing ? 'khat-leg is-missing' : 'khat-leg'}>
              <rect x={l.x - 7} y="100" width="14" height="60" rx="3" />
              <text x={l.x} y={i % 2 ? 194 : 178}>{mr ? l.mr : l.en}</text>
            </g>
          ))}
          <g className="khat-bed" style={{ transform: `rotate(${item.tilt}deg)` }}>
            <rect className="khat-frame" x="40" y="88" width="180" height="14" rx="5" />
            <rect className="khat-pillow" x="46" y="72" width="34" height="16" rx="7" />
            <circle className="khat-head" cx="68" cy="64" r="12" />
            <path className="khat-sheet" d="M78 88C80 62 110 60 140 64C176 68 206 66 212 88Z" />
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'उपचार चार पायांवर उभे असतात. एक काढून पाहा.' : 'Treatment stands on four legs. Take one away.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'कोणता पाय नाही ते निवडा' : 'Choose which leg is missing'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel khat-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="khat-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'चरकांच्या ‘चतुष्पाद’ उपचारांच्या अध्यायातून. खाटेचे चित्र आमचे.'
          : 'From Caraka’s chapter on the “four-footed” treatment. The bed is our picture for it.'}
      </figcaption>
    </figure>
  );
}
