'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { moon: [212, 100], seen: 'red', en: ['Full moon, in the shadow', 'Eclipse of the moon', 'The earth stands between them and its shadow falls on the moon. Whoever has night can see it, half the world at once.'],
    mr: ['पौर्णिमा, सावलीत', 'चंद्रग्रहण', 'पृथ्वी मध्ये येते आणि तिची सावली चंद्रावर पडते. जिथे रात्र असते तिथल्या, म्हणजे निम्म्या जगातल्या, सगळ्यांना ते एकाच वेळी दिसते.'] },
  { moon: [212, 58], seen: 'full', en: ['Full moon, above it', 'Just a full moon', 'The moon’s path is a little tilted. Most months it slips past above or below the shadow, and nothing happens.'],
    mr: ['पौर्णिमा, सावलीच्या वर', 'नुसतीच पौर्णिमा', 'चंद्राची वाट थोडी कललेली आहे. म्हणून बहुतेक महिन्यांत तो सावलीच्या वरून किंवा खालून निघून जातो, आणि काहीच घडत नाही.'] },
  { moon: [118, 100], seen: 'ring', en: ['New moon, in line', 'Eclipse of the sun', 'Now the moon is in front of the sun. Its shadow is small and touches only a narrow strip of the earth. Day turns to dusk there for a few minutes.'],
    mr: ['अमावास्या, अगदी रेषेत', 'सूर्यग्रहण', 'आता चंद्र सूर्याच्या पुढे आला. त्याची सावली लहान असते, आणि पृथ्वीच्या एका चिंचोळ्या पट्ट्यावरच पडते. तिथे काही मिनिटे भर दिवसा संधिप्रकाश होतो.'] },
  { moon: [118, 142], seen: 'sun', en: ['New moon, below it', 'An ordinary day', 'The moon goes past below the sun. Its shadow misses the earth, and nobody notices a thing.'],
    mr: ['अमावास्या, रेषेच्या खाली', 'नेहमीसारखा दिवस', 'चंद्र सूर्याच्या खालून निघून जातो. त्याची सावली पृथ्वीला लागतच नाही, आणि कोणाच्या लक्षातही येत नाही.'] },
];

export default function ShadowPlay() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg chhaya-svg" viewBox="0 0 280 230" aria-hidden="true">
          <rect className="chhaya-sky" width="280" height="230" />
          <path className="chhaya-shade" d="M165 85L262 95V105L165 115Z" />
          {item.seen === 'ring' && <path className="chhaya-shade" d="M118 95L152 99.5V100.5L118 105Z" />}
          <circle className="chhaya-sun" cx="34" cy="100" r="28" />
          <circle className="chhaya-earth" cx="165" cy="100" r="15" />
          <circle className={`chhaya-moon${item.seen === 'red' ? ' is-red' : ''}`} cx={item.moon[0]} cy={item.moon[1]} r="6" />
          <path className="chhaya-frame" d="M0 180H280" />
          <g transform="translate(140 205)">
            {item.seen === 'red' && <circle className="chhaya-moon is-red" r="17" />}
            {item.seen === 'full' && <circle className="chhaya-moon" r="17" />}
            {(item.seen === 'sun' || item.seen === 'ring') && <circle className={item.seen === 'ring' ? 'chhaya-corona' : 'chhaya-sun'} r="17" />}
            {item.seen === 'ring' && <circle className="chhaya-black" r="16" />}
          </g>
          <text className="chhaya-label" x="16" y="209">{mr ? 'आकाशात दिसते:' : 'In the sky:'}</text>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'सूर्य, पृथ्वी आणि चंद्र. चंद्राची जागा बदला, आणि सावली कधी पडते ते पाहा.' : 'Sun, earth and moon. Move the moon, and see when a shadow falls.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'चंद्राची जागा निवडा' : 'Choose where the moon is'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel chhaya-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="chhaya-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'चित्र प्रमाणात नाही. खरा सूर्य याहून कितीतरी मोठा आणि दूर आहे. चंद्राची वाट सूर्याच्या वाटेला जिथे छेदते, त्या दोन जागांना ज्योतिषी राहू आणि केतू म्हणतात.'
          : 'Not to scale: the real sun is far bigger and far further away. The two places where the moon’s path crosses the sun’s are what astronomers call Rāhu and Ketu.'}
      </figcaption>
    </figure>
  );
}
