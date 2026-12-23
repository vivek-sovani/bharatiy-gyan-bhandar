'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Snake and coil', 'Which of the two is it?', 'Coiled up it’s a ring, stretched out a line. Always the same snake. The Brahma-sūtra itself uses this comparison (3.2.27).'],
    mr: ['साप आणि वेटोळे', 'दोघांपैकी काय?', 'वेटोळे घातले, की गोल. ताणला, की सरळ. साप तोच. ही उपमा ब्रह्मसूत्रातच आहे (३.२.२७).'] },
  { en: ['Sun and light', 'Can you separate them?', 'The light isn’t the sun. But without the sun there’s no light.'],
    mr: ['सूर्य आणि प्रकाश', 'वेगळे करता येतात का?', 'प्रकाश म्हणजे सूर्य नाही. पण सूर्याशिवाय प्रकाश नाही.'] },
  { en: ['Sea and wave', 'One or many?', 'Every wave has its own shape and its own moment. And it’s nothing but sea.'],
    mr: ['समुद्र आणि लाट', 'एक की अनेक?', 'प्रत्येक लाटेचा आपला आकार, आपला क्षण. आणि ती समुद्रच.'] },
  { en: ['And how can both be true?', 'acintya', 'Caitanya’s followers say: that can’t be thought out. But it can be loved.'],
    mr: ['दोन्ही खरे कसे?', 'अचिंत्य', 'चैतन्यांचे अनुयायी म्हणतात: विचाराने ते कळत नाही. प्रेमाने कळते.'] },
];

export default function SnakeAndItsCoil() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vetole-svg" viewBox="0 0 280 190" aria-hidden="true">
          {selected === 0 && <g><path className="vetole-snake" d="M104 96a22 22 0 1 0 -44 0a34 34 0 1 0 68 0a46 46 0 0 0 -46 -46" /><path className="vetole-snake" d="M154 130C172 106 188 150 206 124S236 108 252 118" /><circle className="fg-red" cx="82" cy="50" r="9" /><circle className="fg-red" cx="254" cy="118" r="9" /></g>}
          {selected === 1 && <g>{Array.from({ length: 16 }).map((_, i) => <path key={i} className="vetole-ray" d="M184 95H224" transform={`rotate(${i * 22.5} 140 95)`} />)}<circle className="fg-gold" cx="140" cy="95" r="38" /></g>}
          {selected === 2 && <path className="fg-water" d="M10 184V118C30 84 56 74 78 92C62 92 62 110 84 116C104 84 138 66 164 88C146 88 146 108 168 114C188 92 212 82 234 98C222 98 222 112 270 118V184Z" />}
          {selected === 3 && <path className="fg-red" d="M140 164C62 116 72 48 110 50C130 50 140 72 140 72S150 50 170 50C208 48 218 116 140 164Z" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'वेगळे, आणि तरी वेगळे नाही. तीन चित्रे.' : 'Different and yet not different. Three pictures.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'चित्र निवडा' : 'Choose a picture'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vetole-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vetole-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'वेगवेगळे संप्रदाय वेगवेगळ्या उपमांवर भर देतात.'
          : 'Different schools stress different comparisons.'}
      </figcaption>
    </figure>
  );
}
