'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Matter', 'The stone sleeps', 'It lies there and doesn’t know that it is lying there. But something is asleep in it, thinks Aurobindo. Otherwise nothing could ever wake up.'],
    mr: ['जडवस्तू', 'दगड झोपलेला आहे', 'तो पडून आहे, आणि आपण पडून आहोत हेही त्याला माहीत नाही. पण त्याच्यात काहीतरी झोपलेले आहे, असे अरविंदांना वाटते. नाहीतर पुढे जाग कोणाला आली असती?'] },
  { en: ['Life', 'The plant stretches', 'It turns to the light. It wants something, although it cannot say what.'],
    mr: ['जीवन', 'रोप हातपाय पसरते', 'ते उजेडाकडे वळते. त्याला काहीतरी हवे आहे, पण काय, ते सांगता येत नाही.'] },
  { en: ['Feeling', 'The deer listens', 'It is afraid and glad, it knows its young. Life has begun to notice.'],
    mr: ['जाणीव', 'हरीण कान टवकारते', 'त्याला भीती वाटते, आनंद होतो, आपले पाडस ओळखता येते. जीवनाला जाग येऊ लागली आहे.'] },
  { en: ['Mind', 'The human being asks', 'Who am I, and why? Mind can ask, compare, doubt. But it always sees only pieces.'],
    mr: ['मन', 'माणूस प्रश्न विचारतो', 'मी कोण? कशासाठी? मन विचारू शकते, तुलना करू शकते, शंका घेऊ शकते. पण त्याला दिसतात ते नेहमी तुकडेच.'] },
  { en: ['And then?', 'The step that is missing', 'He calls it “supermind”: a consciousness that sees the whole. “Man is a transitional being,” he writes. It is his vision, not a finding of biology.'],
    mr: ['आणि पुढे?', 'अजून न आलेली पायरी', 'तिला ते ‘अतिमानस’ म्हणतात: सगळे एकदम पाहणारी जाणीव. ‘माणूस हा मधला टप्पा आहे,’ असे ते लिहितात. ही त्यांची दृष्टी आहे, जीवशास्त्राचा शोध नाही.'] },
];
const SHAPES = [
  'M-18 0C-20 -12 -8 -18 2 -16C14 -16 20 -8 18 0Z',
  'M0 0V-28M0 -10C-14 -10 -16 -22 -14 -24C-4 -24 0 -16 0 -10M0 -18C12 -18 16 -30 14 -34C4 -34 0 -26 0 -18',
  'M-16 0V-14M-10 0V-14M6 0V-14M12 0V-14M-18 -14H12V-22H-18ZM10 -20L18 -34L26 -30L16 -18M18 -34L14 -44M18 -34L24 -46M22 -42L28 -44',
  'M0 -38A6 6 0 1 0 0.1 -38M0 -26V-12L-8 0M0 -12L8 0M-10 -14L0 -22L10 -30',
  'M0 -16L4 -26L14 -30L4 -34L0 -44L-4 -34L-14 -30L-4 -26Z',
];

export default function UnfinishedLadder() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg pudhe-svg" viewBox="0 0 290 220" aria-hidden="true">
          {SHAPES.map((d, i) => (
            <g key={i} className={`pudhe-step${i === selected ? ' is-now' : ''}${i === 4 ? ' is-open' : ''}`}>
              <path className="pudhe-block" d={`M${10 + i * 54} ${184 - i * 28}H${64 + i * 54}V212H${10 + i * 54}Z`} />
              <path className="pudhe-being" d={d} transform={`translate(${37 + i * 54} ${182 - i * 28})`} />
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'दगडापासून आपल्यापर्यंत यायला फार काळ लागला. शिडी इथेच संपते का?' : 'From the stone to us it took a long time. Is the ladder finished?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पायरी निवडा' : 'Choose a step'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel pudhe-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="pudhe-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? '‘द लाइफ डिव्हाइन’मधल्या एका विचाराचे सोपे केलेले चित्र.'
          : 'A simplified picture of a thought from The Life Divine.'}
      </figcaption>
    </figure>
  );
}
