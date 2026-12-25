'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['A stone', 'Break it', 'It breaks into pieces. And the pieces?'],
    mr: ['दगड', 'फोडा', 'तुकडे झाले. आता तुकड्यांचेही तुकडे करायचे?'] },
  { en: ['A grain', 'Grind it', 'Still parts. On and on?'],
    mr: ['कण', 'दळा', 'अजूनही भाग आहेतच. असेच चालू राहणार?'] },
  { en: ['A mote in the sunbeam', 'Look closely', 'The smallest thing that can still be seen. In the school’s reckoning it consists of six atoms.'],
    mr: ['उन्हातला धूलिकण', 'नीट बघा', 'डोळ्यांना दिसणारे सर्वांत लहान. या दर्शनाच्या हिशेबाने त्यात सहा अणू असतात.'] },
  { en: ['The atom', 'Paramāṇu', 'No parts, round, eternal. Nobody has seen it. It has been inferred.'],
    mr: ['परमाणू', 'आता भाग नाहीत', 'भाग नाही, गोल, नित्य. कोणी पाहिलेला नाही. तो अनुमानाने कळतो.'] },
  { en: ['Why stop?', 'Meru and the mustard seed', 'If division went on for ever, a mustard seed would have as many parts as Mount Meru. Then why isn’t it as big?'],
    mr: ['थांबायचे का?', 'मेरू आणि मोहरी', 'भाग पडतच राहिले, तर मोहरीत आणि मेरू पर्वतात सारखेच, अगणित भाग होतील. मग मोहरी मेरूएवढी का नाही?'] },
];

export default function HowSmall() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg kan-svg" viewBox="0 0 260 200" aria-hidden="true">
          {selected === 0 && <path className="kan-stone" d="M58 150L74 82L126 48L188 72L206 138L160 172H88Z" />}
          {selected === 1 && <g className="kan-stone">{[[60, 150], [86, 158], [112, 150], [140, 160], [168, 152], [196, 158], [98, 134], [128, 136], [156, 134], [120, 118], [144, 116]].map(([x, y]) => <path key={`${x}-${y}`} d={`M${x - 9} ${y + 6}L${x - 5} ${y - 8}L${x + 7} ${y - 6}L${x + 10} ${y + 6}Z`} />)}</g>}
          {selected === 2 && <g><rect className="kan-room" x="10" y="10" width="240" height="180" rx="8" /><path className="kan-beam" d="M40 24L84 24L250 150V190H190Z" />{[[100, 74], [128, 100], [150, 108], [176, 140], [120, 78], [194, 158], [164, 126]].map(([x, y]) => <circle key={x} className="kan-mote" cx={x} cy={y} r="3" />)}</g>}
          {selected === 3 && <g><circle className="fg-red" cx="130" cy="100" r="9" /><path className="fg-line" d="M130 60V40M130 140V160M90 100H70M170 100H190" /><circle className="fg-line" cx="130" cy="100" r="78" strokeDasharray="4 8" /></g>}
          {selected === 4 && <g><path className="fg-leaf" d="M10 176L96 28L182 176Z" /><path className="fg-paper" d="M96 28L74 66L88 60L98 72L108 60L118 66Z" /><circle className="fg-gold" cx="220" cy="170" r="6" /><path className="fg-line" d="M8 178H252" /><text className="fg-ask" x="220" y="140" textAnchor="middle">?</text></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक दगड घ्या आणि फोडत राहा. कधी शेवट येतो का?' : 'Take a stone and go on dividing. Do you ever come to an end?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'आणखी लहान' : 'Go smaller'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel kan-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="kan-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'सहा हा आकडा नंतरच्या ग्रंथांतला: दोन अणूंचे द्व्यणुक, तीन द्व्यणुकांचा एक धूलिकण.'
          : 'The figure six comes from later works of the school: two atoms make a pair, three pairs a mote.'}
      </figcaption>
    </figure>
  );
}
