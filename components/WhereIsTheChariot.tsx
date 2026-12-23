'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. A chariot', '“How did you come, King?”', '“By chariot.” “Then show me the chariot.”'],
    mr: ['१. रथ', '‘राजा, कसे आलास?’', '‘रथाने.’ ‘मग तो रथ दाखव.’'] },
  { en: ['2. The wheels', 'Is that the chariot?', 'No, those are wheels.'],
    mr: ['२. चाके', 'हा रथ का?', 'नाही, ही चाके आहेत.'] },
  { en: ['3. Axle, body, yoke', 'Or that?', 'No. Each is only a part. And there isn’t anything beyond them either.'],
    mr: ['३. आस, साटा, जू', 'मग हा?', 'नाही. प्रत्येक फक्त भाग आहे. आणि भागांपलीकडेही काही नाही.'] },
  { en: ['4. A name', '“Chariot” is what we call it', 'A useful name for parts that belong together. Nothing wrong with that, as long as one knows it.'],
    mr: ['४. एक नाव', '‘रथ’ हे आपण म्हणतो', 'एकत्र असलेल्या भागांना दिलेले सोयीचे नाव. त्यात चूक नाही, फक्त ते नाव आहे हे लक्षात हवे.'] },
  { en: ['5. And “I”?', '“Nāgasena is a name too”', 'Body, feeling, perception, habits, awareness. All of it flows. Nowhere a fixed owner.'],
    mr: ['५. आणि ‘मी’?', '‘नागसेन हेही एक नावच’', 'शरीर, वेदना, संज्ञा, संस्कार, विज्ञान. सगळे वाहते आहे. कायमचा मालक कुठेच नाही.'] },
];

export default function WhereIsTheChariot() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg rathkuthe-svg" viewBox="0 0 300 200" aria-hidden="true">
          {(selected === 0 || selected === 3) && <g opacity={selected === 3 ? 0.35 : 1}><path className="fg-wood" d="M70 92H190L204 136H80ZM196 124L286 104L288 112L200 134Z" /><path className="fg-red" d="M70 92C66 66 74 52 90 48L96 92Z" /></g>}
          {(selected < 2 || selected === 3) && <g opacity={selected === 3 ? 0.35 : 1}>{(selected === 1 ? [90, 210] : [112, 176]).map((x) => <g key={x}><circle className="fg-line" cx={x} cy="144" r="34" /><path className="fg-line" d={`M${x - 34} 144H${x + 34}M${x} 110V178M${x - 24} 120L${x + 24} 168M${x + 24} 120L${x - 24} 168`} /></g>)}</g>}
          {selected === 2 && <g><path className="fg-wood" d="M30 40H150L164 84H40ZM170 60L276 40L278 48L174 70ZM40 128H250V138H40Z" /><path className="fg-red" d="M30 180C28 158 34 148 48 146L56 180Z" /><path className="fg-line" d="M120 168H200M196 158V178" /></g>}
          {selected === 3 && <text className="fg-ask" x="146" y="60" textAnchor="middle">रथ</text>}
          {selected === 4 && <g>{[0, 1, 2, 3, 4].map((i) => <path key={i} className={['fg-redline', 'fg-line', 'rathkuthe-g', 'fg-redline', 'fg-line'][i]} d={`M10 ${72 + i * 18}Q60 ${44 + i * 24} 110 ${76 + i * 12}T200 ${78 + i * 14}T292 ${66 + i * 20}`} />)}<path className="fg-line" d="M150 28m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M124 174C118 110 124 44 150 44S182 110 176 174" strokeDasharray="4 6" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'राजा मिलिंद भिक्षू नागसेनांना विचारतो, तू कोण? भिक्षू उलट प्रश्न विचारतात.' : 'King Menander asks the monk Nāgasena who he is. The monk asks back.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'सुटा करून पाहा' : 'Take it apart'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel rathkuthe-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="rathkuthe-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मिलिंदपञ्ह २.१ नुसार. राजा म्हणजे इंडो-ग्रीक शासक मिनँडर (इ.स.पू. २रे शतक).'
          : 'After the Milinda-pañha 2.1. The king is the Indo-Greek ruler Menander (2nd century BCE).'}
      </figcaption>
    </figure>
  );
}
