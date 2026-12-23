'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Out of fear', '“Or else I’ll be scolded”', 'The yard gets clean. But the whole time the eyes are on the door.'],
    mr: ['भीतीने', '‘नाहीतर ओरडा बसेल’', 'अंगण स्वच्छ होते. पण सगळा वेळ लक्ष दाराकडे.'] },
  { en: ['For praise', '“I hope somebody sees me”', 'The yard gets clean. If nobody says anything, the day is spoilt.'],
    mr: ['कौतुकासाठी', '‘कोणी बघतेय ना?’', 'अंगण स्वच्छ होते. पण कोणी काही बोलले नाही, की दिवस खराब.'] },
  { en: ['For the reward', '“What do I get for it?”', 'The yard gets clean. Then the wind blows leaves into it, and everything seems to have been for nothing.'],
    mr: ['मोबदल्यासाठी', '‘मला काय मिळेल?’', 'अंगण स्वच्छ होते. मग वाऱ्याने पाने येऊन पडतात, आणि सगळे फुकट गेल्यासारखे वाटते.'] },
  { en: ['Because it needs doing', '“This is my work now”', 'The yard gets clean. The wind comes, and leaves fall. All right. The sweeping was good. That is karma-yoga.'],
    mr: ['करायचे म्हणून', '‘आत्ता हे माझे काम’', 'अंगण स्वच्छ होते. वारा येतो, पाने पडतात. असू दे. झाडणे छान झाले. हाच कर्मयोग.'] },
];

export default function SameBroom() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg zadu-svg" viewBox="0 0 300 200" aria-hidden="true">
          <path className="fg-line" d="M10 180H290" />
          <g className="fg-red"><circle cx="92" cy="86" r="11" /><path d="M76 180L80 112C82 100 102 100 104 112L110 180Z" /></g>
          <path className="fg-line" d="M100 116L134 126M84 118L118 140M146 96L112 152" /><path className="fg-wood" d="M112 148L122 154L108 182H84Z" transform="translate(6 -2)" />
          <path className="fg-paper" d="M160 14H282C288 14 292 18 292 24V84C292 90 288 94 282 94H160C154 94 150 90 150 84V24C150 18 154 14 160 14Z" /><circle className="fg-paper" cx="138" cy="84" r="6" /><circle className="fg-paper" cx="122" cy="80" r="4" />
          {selected === 0 && <path className="fg-line" d="M196 80V28H240V80M232 54h.1M212 40L204 34" strokeWidth="3" />}
          {selected === 1 && <path className="fg-gold" d="M180 60C184 46 214 46 218 60C214 72 184 72 180 60ZM228 60C232 46 262 46 266 60C262 72 232 72 228 60Z" />}
          {selected === 2 && <g><circle className="fg-gold" cx="200" cy="60" r="16" /><circle className="fg-gold" cx="224" cy="50" r="16" /><circle className="fg-gold" cx="244" cy="62" r="16" /></g>}
          {selected === 3 && <path className="fg-leaf" d="M176 60C190 40 210 44 214 58C198 70 184 70 176 60ZM228 44C240 34 256 38 260 50C246 58 234 54 228 44Z" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'तेच अंगण, तोच झाडू. फक्त मनातला विचार वेगळा.' : 'Same yard, same broom. Only the thought is different.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'विचार निवडा' : 'Choose a thought'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel zadu-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="zadu-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'गीता २.४७–४८ समजण्यासाठी आमचे उदाहरण.'
          : 'Our own example for Gītā 2.47–48.'}
      </figcaption>
    </figure>
  );
}
