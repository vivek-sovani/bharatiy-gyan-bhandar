'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. Vaikharī', 'The word aloud', 'Breath, tongue, lips. Others can hear it.'],
    mr: ['१. वैखरी', 'उच्चारलेला शब्द', 'श्वास, जीभ, ओठ. इतरांना ऐकू येतो.'] },
  { en: ['2. Madhyamā', 'The word in the head', 'You’re reading this without a sound, and yet you “hear” it, word after word.'],
    mr: ['२. मध्यमा', 'मनातला शब्द', 'हे तुम्ही आवाज न करता वाचत आहात. तरीही मनात ‘ऐकू’ येते, शब्दामागून शब्द.'] },
  { en: ['3. Paśyantī', 'The word one sees', 'The thought is there, whole. Not yet any language, no before or after.'],
    mr: ['३. पश्यन्ती', 'दिसणारा शब्द', 'विचार आहे, अख्खा. अजून भाषा नाही, आधी-नंतर नाही.'] },
  { en: ['4. And down there?', 'Quiet', 'Here grammar becomes a yoga: from the word back to where it comes from.'],
    mr: ['४. आणि त्याखाली?', 'शांतता', 'इथे व्याकरणाचा योग होतो: शब्दापासून त्याच्या उगमापर्यंत परत जायचे.'] },
];

export default function LadderOfSpeech() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vachshidi-svg" viewBox="0 0 260 220" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <path key={i} className={['vachshidi-a', 'vachshidi-b', 'vachshidi-c', 'vachshidi-d'][i]} d={`M${10 + i * 26} ${16 + i * 48}H${250 - i * 26}V${64 + i * 48}H${10 + i * 26}Z`} opacity={i === selected ? 1 : 0.35} />)}
          <g opacity={selected === 0 ? 1 : 0.35}><path className="vachshidi-m" d="M62 40Q78 28 92 40Q78 54 62 40Z" /><path className="vachshidi-w" d="M112 28Q122 40 112 52M126 24Q140 40 126 56M142 20Q160 40 142 60" /></g>
          <g opacity={selected === 1 ? 1 : 0.35}>{[78, 108, 138, 168].map((x) => <rect key={x} className="vachshidi-m" x={x} y="80" width="22" height="16" rx="4" />)}</g>
          <circle className="vachshidi-m" cx="130" cy="136" r="13" opacity={selected === 2 ? 1 : 0.35} /><circle className="vachshidi-m" cx="130" cy="184" r="3" opacity={selected === 3 ? 1 : 0.35} />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'मोठ्या आवाजापासून शांततेपर्यंत: वाणीच्या तीन पायऱ्या.' : 'From loud to quiet: three steps of speech.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'खोल उतरा' : 'Go deeper'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vachshidi-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vachshidi-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'भर्तृहरी तीन पायऱ्या सांगतात. पुढे काश्मिरी आचार्य आणि मराठी संत त्याआधी चौथी ‘परा’ मानतात.'
          : 'Bhartṛhari names three steps. Later Kashmiri thinkers and the Marathi saints put a fourth, parā, before them.'}
      </figcaption>
    </figure>
  );
}
