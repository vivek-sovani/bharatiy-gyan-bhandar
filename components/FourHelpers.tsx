'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Somebody is ill', 'Āyurveda', 'Knowledge of life. It asks about food, sleep and season before it reaches for medicine.'],
    mr: ['कोणीतरी आजारी आहे', 'आयुर्वेद', 'आयुष्याचे ज्ञान. औषधाकडे वळण्याआधी ते विचारते: खाता काय, झोपता कसे, ऋतू कोणता?'] },
  { en: ['Enemies at the gate', 'Dhanurveda', 'Knowledge of the bow. How to stand, how to aim, how to arrange an army, and whom one must not strike.'],
    mr: ['दाराशी शत्रू', 'धनुर्वेद', 'धनुष्याचे ज्ञान. उभे कसे राहायचे, नेम कसा धरायचा, सैन्य कसे लावायचे, आणि कोणावर वार करायचा नाही.'] },
  { en: ['A festival tonight', 'Gāndharvaveda', 'Knowledge of music. Notes, beats, dance and the stage: how a gathering of people becomes one heart.'],
    mr: ['आज रात्री उत्सव', 'गांधर्ववेद', 'संगीताचे ज्ञान. स्वर, ताल, नृत्य, रंगभूमी. जमलेल्या माणसांचे एक मन कसे होते, ते.'] },
  { en: ['A house is needed', 'Sthāpatyaveda', 'Knowledge of building. Which ground, which side for the door, how thick the wall? And how to carve a figure.'],
    mr: ['घर बांधायचे आहे', 'स्थापत्यवेद', 'बांधण्याचे ज्ञान. जमीन कोणती, दार कोणत्या बाजूला, भिंत किती जाड? आणि मूर्ती कशी घडवायची, तेही.'] },
];
const HOUSES = [
  <path key="a" d="M-14 10c0 12 6 18 14 18s14-6 14-18zM-18 10H18M4 6L14 -14" />,
  <path key="b" d="M-8 -16C16 -8 16 20 -8 28M-8 -16V28M-14 6H18M12 1L18 6L12 11" />,
  <path key="c" d="M-12 -14V20a6 5 0 1 1 -4 -4M-12 -14L12 -18V15a6 5 0 1 1 -4 -4" />,
  <path key="d" d="M0 -18V8M-6 8H6L0 26ZM-16 -18H16" />,
];

export default function FourHelpers() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg gaav-svg" viewBox="0 0 280 210" aria-hidden="true">
          <path className="gaav-road" d="M0 108H280M140 0V210" />
          {HOUSES.map((h, i) => (
            <g key={i} className={i === selected ? 'gaav-house is-lit' : 'gaav-house'} transform={`translate(${i % 2 ? 210 : 70} ${i > 1 ? 172 : 62})`}>
              <path className="gaav-roof" d="M-46 -24L0 -52L46 -24Z" />
              <rect className="gaav-wall" x="-38" y="-24" width="76" height="58" />
              <g className="gaav-sign">{h}</g>
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक गाव, आणि चार प्रसंग. कोणाचे दार ठोठावाल?' : 'A village and four emergencies. At whose door do you knock?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'काय घडले ते निवडा' : 'Choose what has happened'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel gaav-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="gaav-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'रोजच्या जगण्यातल्या चार विद्या. परंपरेने त्या चार वेदांशी जोडल्या आहेत. गावाची कल्पना आमची.'
          : 'Four crafts of daily life that tradition placed beside the four Vedas. The village is ours.'}
      </figcaption>
    </figure>
  );
}
