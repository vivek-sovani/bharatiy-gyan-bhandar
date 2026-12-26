'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { feet: [8, 8, 8], en: ['Gāyatrī · 24', 'Three light steps', 'Three feet of eight syllables. The very first verse of the Ṛgveda walks like this, and so does the famous Gāyatrī mantra.'],
    mr: ['गायत्री · २४', 'तीन हलकी पावले', 'आठ-आठ अक्षरांचे तीन पाद. ऋग्वेदाची पहिलीच ऋचा अशी चालते, आणि प्रसिद्ध गायत्री मंत्रही.'] },
  { feet: [8, 8, 12], en: ['Uṣṇih · 28', 'The last step is longer', 'Four more syllables, all in the last foot. As if someone were taking a jump at the end.'],
    mr: ['उष्णिह् · २८', 'शेवटचे पाऊल लांब', 'चार अक्षरे वाढली, तीही शेवटच्या पादात. जणू शेवटी कोणी उडीच मारली!'] },
  { feet: [8, 8, 8, 8], en: ['Anuṣṭubh · 32', 'Four equal steps', 'From this grew the śloka, in which the Rāmāyaṇa and most of the Mahābhārata and Gītā are composed.'],
    mr: ['अनुष्टुभ् · ३२', 'चार सारखी पावले', 'यातूनच पुढे श्लोक आला. रामायण, आणि महाभारत नि गीतेचा बराचसा भाग याच चालीत आहे.'] },
  { feet: [8, 8, 12, 8], en: ['Bṛhatī · 36', 'A long step in the middle', 'The third foot stretches to twelve. The name means “the great one”.'],
    mr: ['बृहती · ३६', 'मध्येच एक लांब पाऊल', 'तिसरा पाद बारा अक्षरांचा. बृहती म्हणजे मोठी.'] },
  { feet: [8, 8, 8, 8, 8], en: ['Paṅkti · 40', 'Five in a row', 'Five feet of eight. Today paṅkti also means a row, for instance of people sitting down to a meal.'],
    mr: ['पंक्ती · ४०', 'एका ओळीत पाच', 'आठ-आठचे पाच पाद. आज आपण पंक्ती म्हणतो ती जेवणाची. तीही ओळच!'] },
  { feet: [11, 11, 11, 11], en: ['Triṣṭubh · 44', 'The poets’ favourite', 'Eleven syllables to a foot, broad and strong. About four in ten verses of the Ṛgveda are in this metre.'],
    mr: ['त्रिष्टुभ् · ४४', 'कवींचा सर्वांत आवडता', 'एका पादात अकरा अक्षरे. भारदस्त चाल! ऋग्वेदातल्या दहांपैकी साधारण चार ऋचा याच छंदात आहेत.'] },
  { feet: [12, 12, 12, 12], en: ['Jagatī · 48', 'The longest stride', 'One syllable more than Triṣṭubh in each foot, and the verse gets a swing. Twice as long as the Gāyatrī.'],
    mr: ['जगती · ४८', 'सर्वांत लांब ढांग', 'त्रिष्टुभपेक्षा प्रत्येक पादात एकच अक्षर जास्त, आणि चालीला झोका येतो. गायत्रीच्या बरोबर दुप्पट.'] },
];

export default function FeetOfTheVerse() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg padya-svg" viewBox="0 0 280 190" aria-hidden="true">
          <g key={selected} transform={`translate(0 ${95 - item.feet.length * 17})`}>
            {item.feet.map((n, r) => (
              <g key={r} transform={`translate(0 ${r * 34})`}>
                {Array.from({ length: n }, (_, k) => <circle key={k} className={`padya-dot${k % 2 ? ' is-off' : ''}`} cx={24 + k * 21} cy="17" r="8" />)}
              </g>
            ))}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक ठिपका म्हणजे एक अक्षर, एक ओळ म्हणजे एक पाद. वेद कसा चालतो?' : 'Each dot is a syllable, each row a foot. How does the Veda walk?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'छंद निवडा' : 'Choose a metre'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel padya-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="padya-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'प्रत्येक पुढच्या छंदात बरोबर चार अक्षरे वाढतात. प्रत्यक्ष ऋचांत कधी एखादे अक्षर कमी किंवा जास्तही असते.'
          : 'From one metre to the next there are always four syllables more. In real verses a syllable is sometimes missing or left over.'}
      </figcaption>
    </figure>
  );
}
