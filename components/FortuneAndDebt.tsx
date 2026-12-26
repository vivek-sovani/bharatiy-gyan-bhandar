'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const SUMS = [
  { coins: 5, holes: 3,
    en: ['Own 5, owe 3', 'A fortune of 2', 'Three coins fall into three holes. Two are left, and they are yours.'],
    mr: ['जवळ ५, देणे ३', '२ धन', 'तीन नाणी तीन खड्ड्यांत जातात. दोन उरतात, ती तुमची.'] },
  { coins: 2, holes: 5,
    en: ['Own 2, owe 5', 'A debt of 3', 'The coins are gone and three holes are still open. Schoolbooks write −3.'],
    mr: ['जवळ २, देणे ५', '३ ऋण', 'नाणी संपली, आणि तीन खड्डे अजून उघडेच. शाळेत आपण −३ लिहितो ते हेच.'] },
  { coins: 4, holes: 4,
    en: ['Own 4, owe 4', 'Śūnya', 'Every hole is filled and no coin is left over. This too is a result, and it has a name of its own.'],
    mr: ['जवळ ४, देणे ४', 'शून्य', 'सगळे खड्डे भरले, आणि नाणेही उरले नाही. हेसुद्धा उत्तरच आहे, आणि त्याला स्वतःचे नाव आहे.'] },
  { coins: 0, holes: 5,
    en: ['Owe 2, owe 3 more', 'A debt of 5', 'Debt and debt make a bigger debt. Everyone who has ever borrowed knows this rule.'],
    mr: ['देणे २, आणखी ३', '५ ऋण', 'ऋणात ऋण मिळवले की ऋणच वाढते. उसने घेणाऱ्या प्रत्येकाला हा नियम पाठ असतो.'] },
  { coins: 3, holes: 0,
    en: ['A debt of 3 is cancelled', 'As good as a gift of 3', 'Someone takes three holes away from you. You are three better off. That is why “minus a minus” gives plus.'],
    mr: ['३चे देणे माफ', '३ मिळाल्यासारखेच', 'कोणीतरी तुमचे तीन खड्डे काढून नेले. म्हणजे तुमचा तीनचा फायदाच झाला. ऋणातून ऋण वजा केले की धन का होते, ते हे असे.'] },
];

export default function FortuneAndDebt() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const sum = SUMS[selected];
  const [, title, body] = mr ? sum.mr : sum.en;
  const x = (i: number) => 32 + i * 46;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dhan-svg" viewBox="0 0 250 180" aria-hidden="true">
          <path className="dhan-ground" d="M0 112h250v68H0z" />
          <g key={selected}>
            {Array.from({ length: sum.holes }, (_, i) => <circle key={i} className="dhan-hole" cx={x(i)} cy="140" r="18" />)}
            {Array.from({ length: sum.coins }, (_, i) => (
              <g key={i} className={i < sum.holes ? 'dhan-falls' : undefined} style={{ animationDelay: `${0.5 + i * 0.25}s` }}>
                <circle className="dhan-coin" cx={x(i)} cy={i < sum.holes ? 140 : 82} r="16" />
                <circle className="dhan-ring" cx={x(i)} cy={i < sum.holes ? 140 : 82} r="11" />
              </g>
            ))}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'नाणे म्हणजे धन, खड्डा म्हणजे ऋण. शेवटी काय उरेल?' : 'A coin is a fortune, a hole is a debt. What is left at the end?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'हिशेब निवडा' : 'Choose a sum'}>
            {SUMS.map((s, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? s.mr : s.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel dhan-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="dhan-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'धन आणि ऋण हे शब्द ब्रह्मगुप्तांचे. नाणी आणि खड्डे ही आमची कल्पना.'
          : '“Fortune” (dhana) and “debt” (ṛṇa) are Brahmagupta’s words. The coins and holes are our picture.'}
      </figcaption>
    </figure>
  );
}
