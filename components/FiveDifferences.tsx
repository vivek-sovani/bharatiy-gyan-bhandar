'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['God and soul', 'īśvara – jīva', 'You aren’t God. You may love him, precisely for that reason.'],
    mr: ['देव आणि जीव', 'ईश्वर – जीव', 'तुम्ही देव नाही. म्हणूनच तर त्याच्यावर प्रेम करता येते.'] },
  { en: ['God and things', 'īśvara – jaḍa', 'He made the mountain, but he isn’t the mountain.'],
    mr: ['देव आणि वस्तू', 'ईश्वर – जड', 'डोंगर त्याने घडवला, पण तो म्हणजे डोंगर नाही.'] },
  { en: ['Soul and soul', 'jīva – jīva', 'Your joy isn’t my joy. No two are the same, not even twins.'],
    mr: ['जीव आणि जीव', 'जीव – जीव', 'तुमचा आनंद तो माझा नाही. कोणी दोघे सारखे नसतात, जुळेही नाहीत.'] },
  { en: ['Soul and things', 'jīva – jaḍa', 'You aren’t your body and not your house.'],
    mr: ['जीव आणि वस्तू', 'जीव – जड', 'तुम्ही म्हणजे तुमचे शरीर नाही, आणि तुमचे घरही नाही.'] },
  { en: ['Thing and thing', 'jaḍa – jaḍa', 'A stone isn’t a tree. Not even one leaf is quite like another.'],
    mr: ['वस्तू आणि वस्तू', 'जड – जड', 'दगड म्हणजे झाड नाही. एक पानही दुसऱ्या पानासारखे नसते.'] },
];

export default function FiveDifferences() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg bhed-svg" viewBox="0 0 280 210" aria-hidden="true">
          {[['M140 46L62 150'], ['M140 46L214 150'], ['M40 160H88'], ['M84 158H192'], ['M190 160H240']].map(([d], i) => <path key={i} className={i === selected ? 'fg-redline' : 'fg-line'} d={d} opacity={i === selected ? 1 : 0.3} />)}
          <circle className="fg-gold" cx="140" cy="42" r="28" />
          <g className="fg-red"><circle cx="44" cy="140" r="11" /><path d="M28 188C28 164 34 154 44 154S60 164 60 188Z" /><circle cx="84" cy="140" r="11" /><path d="M68 188C68 164 74 154 84 154S100 164 100 188Z" /></g>
          <g><path className="bhed-stone" d="M170 188L176 160L196 152L212 166L214 188Z" /><path className="fg-wood" d="M238 188V158H246V188Z" /><circle className="fg-leaf" cx="242" cy="146" r="19" /></g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'मध्वाचार्यांचे पंचभेद. प्रत्येक भेद खरा, आणि कायमचा.' : 'Madhva’s five differences. Each one is real, and stays so for ever.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'एक भेद निवडा' : 'Choose a difference'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel bhed-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="bhed-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'उदाहरणे आमची.'
          : 'The examples are ours.'}
      </figcaption>
    </figure>
  );
}
