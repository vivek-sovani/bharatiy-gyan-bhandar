'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. The king', 'gives it to the queen', 'A holy man gives him a fruit that keeps one young for ever. He loves the queen more than himself.'],
    mr: ['१. राजा', 'राणीला देतो', 'एक साधू राजाला फळ देतो. ते खाल्ले, की म्हातारपण नाही. राजाचे राणीवर स्वतःपेक्षा जास्त प्रेम.'] },
  { en: ['2. The queen', 'gives it to her lover', 'She thinks of another man, an officer of the court.'],
    mr: ['२. राणी', 'प्रियकराला देते', 'तिच्या मनात दुसराच कोणी. दरबारातला एक अधिकारी.'] },
  { en: ['3. The officer', 'gives it to a courtesan', 'And he in turn has someone else on his mind.'],
    mr: ['३. अधिकारी', 'एका गणिकेला देतो', 'आणि त्याच्या मनात आणखी तिसरीच.'] },
  { en: ['4. The courtesan', 'gives it to the king', '“What would I do with eternal life? Our good king should have it.” The circle is closed.'],
    mr: ['४. गणिका', 'राजाला देते', '‘मी अमर होऊन काय करू? आपल्या चांगल्या राजालाच मिळू दे.’ आणि फळ पुन्हा राजाच्या हाती येते.'] },
  { en: ['5. The king', 'puts down his crown', 'He looks at the fruit and understands. So the legend goes. A verse says it like this: “She of whom I always think does not care for me.”'],
    mr: ['५. राजा', 'मुकुट उतरवतो', 'तो फळाकडे पाहतो, आणि सगळे कळते. अशी ही आख्यायिका. श्लोकात ते असे येते: ‘जिचा मी सतत विचार करतो, तिला माझी पर्वाच नाही.’'] },
];

export default function TheFruitComesBack() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg amarfal-svg" viewBox="0 0 260 220" aria-hidden="true">
          <circle className="fg-line" cx="130" cy="112" r="74" strokeDasharray="5 7" />
          {[[130, 40], [204, 114], [130, 188], [56, 114]].map(([x, y], i) => <g key={i} className={i === selected % 4 ? 'fg-red' : 'fg-ink'} transform={`translate(${x} ${y})`}><circle cy="-14" r="9" /><path d="M-15 18C-15 0 -9 -4 0 -4S15 0 15 18Z" />{i === 0 && selected < 4 && <path className="fg-gold" d="M-10 -21L-12 -36L-5 -28L0 -38L5 -28L12 -36L10 -21Z" />}{i % 2 === 1 && i === 1 && <path className="fg-gold" d="M-9 -21C-6 -28 6 -28 9 -21Z" />}</g>)}
          <g transform={`translate(${[178, 178, 82, 82, 130][selected]} ${[62, 164, 164, 62, 112][selected]})`}><path className="fg-gold" d="M0 -11C14 -20 22 0 12 12C6 19 -6 19 -12 12C-22 0 -14 -20 0 -11Z" /><path className="fg-line" d="M0 -11V-20" /></g>
          {selected === 4 && <path className="fg-gold" d="M168 30L164 12L174 20L180 6L186 20L196 12L192 30Z" transform="rotate(24 180 20)" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'अमरफळ या हातातून त्या हातात जाते.' : 'A fruit of eternal life goes from hand to hand.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'फळाच्या मागे चला' : 'Follow the fruit'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel amarfal-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="amarfal-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'भर्तृहरीबद्दलची आख्यायिका. तिला ऐतिहासिक पुरावा नाही.'
          : 'A legend told about Bhartṛhari. There is no historical evidence for it.'}
      </figcaption>
    </figure>
  );
}
