'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { gone: -1, en: ['All three', 'A union of trinity', 'Liberty, equality and fraternity hang together, said Ambedkar. To take one away is to defeat the very purpose of democracy.'],
    mr: ['तिन्ही', 'तिघांची एकजूट', 'स्वातंत्र्य, समता आणि बंधुता एकमेकांना धरून आहेत, असे आंबेडकर म्हणाले. एक काढले, की लोकशाहीचा हेतूच संपतो.'] },
  { gone: 1, en: ['Without equality', 'The few rule the many', 'Everyone may do what they like. But only those who have something can. “Supremacy of the few over the many,” he called it.'],
    mr: ['समता काढा', 'मूठभरांचे राज्य', 'सगळ्यांना सगळे करायची मुभा आहे. पण ज्यांच्याकडे साधने आहेत, तेच ते करू शकतात. थोड्यांची अनेकांवर सत्ता.'] },
  { gone: 0, en: ['Without liberty', 'Nobody stirs any more', 'All are equal, but nobody dares to do anything. Equality without liberty would kill individual initiative.'],
    mr: ['स्वातंत्र्य काढा', 'कोणी हालतच नाही', 'सगळे सारखे, पण काही करून पाहायची हिंमत कोणाचीच नाही. व्यक्तीची उमेदच मरते.'] },
  { gone: 2, en: ['Without fraternity', 'Then it takes a policeman', 'Laws stand in the book. But if we don’t feel for each other, it takes a constable to enforce them.'],
    mr: ['बंधुता काढा', 'मग पोलीसच लागतो', 'कायदे पुस्तकात राहतात. एकमेकांबद्दल आपलेपणा नसेल, तर ते पाळायला लावायला शिपाई उभा करावा लागतो.'] },
];
const LEGS = { en: ['Liberty', 'Equality', 'Fraternity'], mr: ['स्वातंत्र्य', 'समता', 'बंधुता'] };

export default function ThreeLegs() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg teenpaay-svg" viewBox="0 0 290 220" aria-hidden="true">
          <path className="teenpaay-floor" d="M10 196H280" />
          <g transform={item.gone === 0 ? 'rotate(-11 145 196)' : item.gone === 1 ? 'rotate(4 232 196)' : item.gone === 2 ? 'rotate(11 145 196)' : undefined}>
            {[0, 1, 2].map((i) => i !== item.gone && (
              <g key={i}>
                <path className={`teenpaay-leg is-${i + 1}`} d={`M${68 + i * 77 - 9} 84H${68 + i * 77 + 9}L${62 + i * 83 + 7} 196H${62 + i * 83 - 7}Z`} />
                <text className="teenpaay-name" x={64 + i * 81} y="146">{LEGS[mr ? 'mr' : 'en'][i]}</text>
              </g>
            ))}
            <rect className="teenpaay-seat" x="36" y="66" width="218" height="20" rx="6" />
            <path className="teenpaay-book" d="M104 40H186V66H104Z" />
            <text className="teenpaay-title" x="145" y="58">{mr ? 'लोकशाही' : 'Democracy'}</text>
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'तीन पायांचे स्टूल. एक पाय काढून पाहा!' : 'A stool with three legs. Take one away!'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'काय काढायचे ते निवडा' : 'Choose what is missing'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel teenpaay-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="teenpaay-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? '२५ नोव्हेंबर १९४९ च्या संविधान सभेतल्या भाषणावरून, आमच्या शब्दांत.'
          : 'After his speech in the Constituent Assembly on 25 November 1949, retold in our words.'}
      </figcaption>
    </figure>
  );
}
