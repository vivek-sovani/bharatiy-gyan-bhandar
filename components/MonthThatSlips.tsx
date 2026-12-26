'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { years: 1, en: ['After 1 year', 'The moon is 11 days early', 'Twelve moons take 354 days, the sun needs 365. So every festival comes eleven days sooner than last year.'],
    mr: ['१ वर्षानंतर', 'चंद्र ११ दिवस पुढे', 'बारा चांद्रमास ३५४ दिवसांत संपतात, सूर्याला लागतात ३६५. म्हणून प्रत्येक सण गेल्या वर्षीपेक्षा अकरा दिवस आधी येतो.'] },
  { years: 2, en: ['After 2 years', 'Now it is 22 days', 'The harvest feast is creeping toward a time when the grain is still green. The farmers are getting uneasy.'],
    mr: ['२ वर्षांनंतर', 'आता २२ दिवस', 'सुगीचा सण आता पीक हिरवे असतानाच येऊ लागला. शेतकऱ्यांची चुळबुळ सुरू!'] },
  { years: 3, en: ['After nearly 3 years', 'A whole month!', 'Now the gap is as wide as a full month. Time to do something.'],
    mr: ['जवळजवळ ३ वर्षांनंतर', 'अख्खा महिना!', 'आता अंतर झाले एका पूर्ण महिन्याएवढे. काहीतरी करायलाच हवे.'] },
  { years: 3, extra: true, en: ['Add a month', 'Both level again', 'An extra month, adhika māsa, is slipped in, and sun and moon start side by side once more. We still do it today.'],
    mr: ['एक महिना घाला', 'पुन्हा दोघे बरोबर', 'मध्ये एक अधिक महिना घातला, की सूर्य आणि चंद्र पुन्हा खांद्याला खांदा लावून निघतात. अधिक मास आपण आजही पाळतो!'] },
  { years: 16, en: ['If nobody did anything', 'Diwali in summer', 'After about sixteen years the festivals would have slipped by half a year. That is why months were being added even in Vedic times.'],
    mr: ['काहीच केले नाही, तर?', 'दिवाळी ऐन उन्हाळ्यात', 'साधारण सोळा वर्षांत सण अर्ध्या वर्षाने सरकले असते. म्हणूनच वेदकाळापासून महिना वाढवत आले आहेत.'] },
];

export default function MonthThatSlips() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;
  const years = item.years;
  const gap = years > 3 ? 95 : years * 14;
  const days = years > 3 ? (mr ? '६ महिने' : '6 months') : years === 3 ? (mr ? '१ महिना' : '1 month') : (mr ? `${years === 1 ? '११' : '२२'} दिवस` : `${years * 11} days`);

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg mahina-svg" viewBox="0 0 280 170" aria-hidden="true">
          <circle className="mahina-sun" cx="24" cy="50" r="13" />
          <path className="mahina-moon" d="M30 106a14 14 0 1 0 0 26 11 11 0 0 1 0-26z" />
          <g key={selected}>
            <rect className="mahina-year" x="46" y="38" width="190" height="24" rx="4" />
            <rect className="mahina-lunar" x="46" y="107" width={190 - gap} height="24" rx="4" />
            {years > 1 && years < 4 && Array.from({ length: years - 1 }, (_, i) => (
              <path key={i} className="mahina-mark" d={`M${46 + (190 * (i + 1)) / years} 38v24M${46 + ((190 - gap) * (i + 1)) / years} 107v24`} />
            ))}
            {item.extra
              ? <rect className="mahina-extra" x={236 - gap} y="107" width={gap} height="24" rx="4" />
              : <path className="mahina-gap" d={`M236 66V104M${236 - gap} 66V104M${236 - gap} 85H236`} />}
            {!item.extra && <text className="mahina-num" x={236 - gap / 2} y="156">{days}</text>}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'वर सूर्याचे वर्ष, खाली चंद्राचे. दोघांची साथ कशी सुटते ते पाहा.' : 'The sun’s year above, the moon’s below. Watch them drift apart.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'किती वर्षे झाली ते निवडा' : 'Choose how much time has passed'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel mahina-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="mahina-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'अंतर नीट दिसावे म्हणून थोडे मोठे काढले आहे. नेमका फरक वर्षाला अकरा दिवसांहून किंचित कमी आहे.'
          : 'The gap is drawn larger than it is, so that it can be seen. The exact difference is a little under eleven days a year.'}
      </figcaption>
    </figure>
  );
}
