'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Gauḍapāda', '“There never were two”', 'Nothing has truly come into being. The question itself belongs to the dream.'],
    mr: ['गौडपाद', '‘दोन कधी नव्हतेच’', 'खऱ्या अर्थाने काही जन्मलेच नाही. हा प्रश्नही स्वप्नातलाच.'] },
  { en: ['Śaṅkara', '“You are that”', 'Take away what is only added on, and one remains. That is Advaita.'],
    mr: ['शंकराचार्य', '‘ते तूच आहेस’', 'वरून चिकटलेले काढून टाका, एकच उरते. हे अद्वैत.'] },
  { en: ['Rāmānuja', '“You are his body”', 'You are real, and God lives in you as you live in your body. That is Viśiṣṭādvaita.'],
    mr: ['रामानुजाचार्य', '‘तू त्याचे शरीर आहेस’', 'तू खरा आहेस, आणि तू जसा तुझ्या शरीरात, तसा देव तुझ्यात. हे विशिष्टाद्वैत.'] },
  { en: ['Madhva', '“You are not that”', 'He splits the Sanskrit words differently: atat tvam asi. God is God, and you are you. That is Dvaita.'],
    mr: ['मध्वाचार्य', '‘ते तू नाहीस’', 'ते संस्कृत शब्द वेगळे तोडतात: अतत् त्वम् असि. देव तो देव, तू तो तू. हे द्वैत.'] },
  { en: ['Nimbārka, Caitanya', '“Both”', 'Like the sun and its light: not the same, and not to be separated. That is Bhedābheda.'],
    mr: ['निंबार्क, चैतन्य', '‘दोन्ही’', 'सूर्य आणि त्याचा प्रकाश. एकही नाहीत, आणि वेगळेही करता येत नाहीत. हे भेदाभेद.'] },
];

export default function TwoCirclesOneSentence() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vartule-svg" viewBox="0 0 280 190" aria-hidden="true">
          {selected === 0 && <circle className="fg-line" cx="140" cy="95" r="70" strokeDasharray="4 9" />}
          {selected === 1 && <circle className="fg-gold" cx="140" cy="95" r="70" />}
          {selected === 2 && <g><circle className="fg-gold" cx="140" cy="95" r="76" /><circle className="fg-red" cx="160" cy="112" r="26" /></g>}
          {selected === 3 && <g><circle className="fg-gold" cx="86" cy="95" r="66" /><circle className="fg-red" cx="224" cy="95" r="26" /></g>}
          {selected === 4 && <g>{Array.from({ length: 12 }).map((_, i) => <path key={i} className="fg-redline" d="M170 95H222" transform={`rotate(${i * 30} 140 95)`} />)}<circle className="fg-gold" cx="140" cy="95" r="42" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? '‘तत् त्वम् असि.’ छांदोग्यातले तीन शब्द. सोनेरी म्हणजे ब्रह्म, लाल म्हणजे तुम्ही.' : '“Tat tvam asi.” Three words from the Chāndogya. Gold is Brahman, red is you.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'आचार्य निवडा' : 'Choose a teacher'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vartule-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vartule-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'फार सोपे करून मांडले आहे. गौडपादांची ओळ मांडूक्यकारिका २.३२ वरून.'
          : 'Greatly simplified. Gauḍapāda’s line follows Māṇḍūkya-kārikā 2.32.'}
      </figcaption>
    </figure>
  );
}
