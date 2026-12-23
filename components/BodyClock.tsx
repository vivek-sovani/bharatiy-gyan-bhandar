'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['5 a.m.', 'Before the sun', 'Get up, rinse the mouth, clean teeth and tongue. The texts call this time brāhma-muhūrta.'],
    mr: ['पहाट ५', 'सूर्याच्या आधी', 'उठा, चूळ भरा, दात आणि जीभ साफ करा. या वेळेला ग्रंथ ब्राह्ममुहूर्त म्हणतात.'] },
  { en: ['7 a.m.', 'Half your strength', 'Rub in oil, then move. But stop at half your strength: when the forehead sweats and you breathe through the mouth.'],
    mr: ['सकाळ ७', 'अर्धी ताकद', 'अंगाला तेल लावा, मग व्यायाम. पण निम्म्या ताकदीलाच थांबा: कपाळावर घाम आला आणि तोंडाने श्वास सुरू झाला, की पुरे.'] },
  { en: ['Noon', 'The big meal', 'The digestive fire is strongest now. Fill two parts of the stomach with food, one with drink, and leave one empty.'],
    mr: ['दुपार १२', 'मुख्य जेवण', 'अग्नी आता सर्वांत प्रखर. पोटाचे दोन भाग अन्नाने, एक भाग पाण्याने भरा, आणि एक रिकामा ठेवा.'] },
  { en: ['Dusk', 'Slower', 'A pause for the evening prayer. Afterwards only something light to eat.'],
    mr: ['संध्याकाळ', 'आता संथ', 'संध्येसाठी थोडे थांबा. नंतर हलकेच काहीतरी खा.'] },
  { en: ['10 p.m.', 'Sleep', 'Caraka counts sleep among the three supports of life, next to food and a measured life of the senses.'],
    mr: ['रात्र १०', 'झोप', 'चरक झोपेला जीवनाच्या तीन आधारांपैकी एक मानतात. दुसरे दोन: आहार आणि संयम.'] },
];

export default function BodyClock() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg ghadi-svg" viewBox="0 0 220 210" aria-hidden="true">
          <path className="ghadi-day" d="M22 105A88 88 0 0 1 198 105Z" /><path className="ghadi-night" d="M22 105A88 88 0 0 0 198 105Z" />
          <circle className="fg-line" cx="110" cy="105" r="88" />
          {Array.from({ length: 24 }).map((_, i) => <path key={i} className={i > 6 && i < 18 ? 'fg-line' : 'ghadi-tick'} d={i % 6 ? 'M110 20V27' : 'M110 20V34'} transform={`rotate(${(i - 12) * 15} 110 105)`} />)}
          <circle className="fg-gold" cx="110" cy="54" r="10" /><path className="ghadi-moon" d="M114 146A12 12 0 1 0 122 166A15 15 0 0 1 114 146Z" />
          <path className="ghadi-hand" d="M107 112L110 32L113 112Z" transform={`rotate(${([5, 7, 12, 18.5, 22][selected] - 12) * 15} 110 105)`} /><circle className="fg-red" cx="110" cy="105" r="8" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'वर दुपार, खाली मध्यरात्र. काटा फिरवा.' : 'Noon at the top, midnight at the bottom. Turn the hand.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'वेळ निवडा' : 'Choose a time'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel ghadi-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="ghadi-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'अष्टांगहृदय आणि चरकानुसार. घड्याळाच्या वेळा आमच्या. हा इतिहास आहे, वैद्यकीय सल्ला नाही.'
          : 'After Aṣṭāṅga-hṛdaya and Caraka. The clock times are ours. This is history, not medical advice.'}
      </figcaption>
    </figure>
  );
}
