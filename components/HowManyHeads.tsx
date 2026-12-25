'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { n: 10, en: ['Ten', 'The great gods', 'Viṣṇu and Śiva are measured with ten. No living person has such proportions, and that is just the point.'],
    mr: ['दहा', 'मोठे देव', 'विष्णू आणि शिव दहा तालांचे. जिवंत माणूस कधीच इतका उंच-सडपातळ नसतो. म्हणूनच तर देवांना हे माप!'] },
  { n: 9, en: ['Nine', 'Heavenly beings', 'Nine face-lengths, slim and graceful: for many gods, yakṣas and the figures on temple walls.'],
    mr: ['नऊ', 'स्वर्गातले', 'नऊ ताल, सडपातळ आणि डौलदार. अनेक देवता, यक्ष, आणि देवळाच्या भिंतीवरच्या आकृत्या.'] },
  { n: 8, en: ['Eight', 'People like us', 'So the books say. Take a ruler: how often does your head, from crown to chin, fit into your height? With most of us it is seven to eight times.'],
    mr: ['आठ', 'तुमच्या-आमच्यासारखी माणसे', 'ग्रंथ असे सांगतात. आता पट्टी घ्या: टाळूपासून हनुवटीपर्यंतचे तुमचे डोके तुमच्या उंचीत किती वेळा बसते? बहुतेकांचे सात ते आठ वेळा.'] },
  { n: 5, en: ['Five', 'Gaṇeśa', 'Big head, round belly, short legs. This is why he looks so lovable: his proportions are a child’s.'],
    mr: ['पाच', 'गणपती', 'डोके मोठे, पोट गोल, पाय आखूड. म्हणूनच तो इतका लाडका दिसतो. त्याची मापे लहान मुलाची आहेत!'] },
  { n: 4, en: ['Four', 'Dwarfs and merry goblins', 'Śiva’s gaṇas, who dance along the base of the temple and hold up the beams.'],
    mr: ['चार', 'बुटके गण', 'शिवाचे गमती गण. देवळाच्या पायथ्याशी नाचतात, आणि तुळया खांद्यावर घेतात.'] },
];

export default function HowManyHeads() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg taalman-svg" viewBox="0 0 260 226" aria-hidden="true">
          <g key={selected}>
            {(() => {
              const u = item.n > 7 ? 20 : 32;
              const top = 214 - item.n * u;
              const w = item.n > 7 ? 15 : 25;
              const hip = top + item.n * u * (item.n > 7 ? 0.5 : 0.68);
              return (
                <>
                  {Array.from({ length: item.n + 1 }, (_, k) => <path key={k} className="taalman-rule" d={`M60 ${top + k * u}H200`} />)}
                  {Array.from({ length: item.n }, (_, k) => <text key={k} className="taalman-num" x="46" y={top + k * u + u / 2 + 4}>{mr ? String(k + 1).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : k + 1}</text>)}
                  <ellipse className="taalman-body" cx="130" cy={top + u / 2} rx={item.n > 7 ? 7.5 : 15} ry={u / 2} />
                  <path className="taalman-body" d={`M${130 - w} ${top + u * 1.45}Q130 ${top + u * 1.05} ${130 + w} ${top + u * 1.45}Q${130 + w * (item.n > 7 ? 0.45 : 1.35)} ${(top + hip) / 2 + 14} ${130 + w * 0.9} ${hip}H${130 - w * 0.9}Q${130 - w * (item.n > 7 ? 0.45 : 1.35)} ${(top + hip) / 2 + 14} ${130 - w} ${top + u * 1.45}Z`} />
                  <path className="taalman-limb" d={`M${130 - w} ${top + u * 1.6}Q${130 - w * 1.9} ${(top + hip) / 2 + 8} ${130 - w * 1.25} ${hip + 6}M${130 + w} ${top + u * 1.6}Q${130 + w * 1.9} ${(top + hip) / 2 + 8} ${130 + w * 1.25} ${hip + 6}M${130 - w * 0.5} ${hip}V212H${130 - w * 0.5 - 7}M${130 + w * 0.5} ${hip}V212H${130 + w * 0.5 + 7}`} />
                </>
              );
            })()}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'शिल्पकार चेहऱ्याने मोजतो. मूर्ती किती चेहऱ्यांएवढी उंच?' : 'The sculptor measures with a face. How many faces tall is the figure?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'माप निवडा' : 'Choose a measure'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel taalman-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="taalman-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'या मापाला ‘ताल’ म्हणतात. कोणाला किती ताल, यावर ग्रंथांत फरक आहेत.'
          : 'The unit is called tāla. The books differ about who gets which number.'}
      </figcaption>
    </figure>
  );
}
