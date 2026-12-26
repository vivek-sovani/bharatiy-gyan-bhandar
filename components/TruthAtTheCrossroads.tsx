'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. The vow', '“I will always speak the truth”', 'Kauśika lives where rivers meet, and is famous for his vow.'],
    mr: ['१. व्रत', '‘मी नेहमी खरेच बोलेन’', 'कौशिक नद्यांच्या संगमाजवळ राहतो. या व्रतासाठी त्याची ख्याती आहे.'] },
  { en: ['2. They hide', 'People run past', 'Out of fear of robbers they flee into the wood, right before his eyes.'],
    mr: ['२. ते लपतात', 'काही लोक पळत येतात', 'दरोडेखोरांच्या भीतीने ते त्याच्या डोळ्यांदेखत झाडीत शिरतात.'] },
  { en: ['3. The question', '“Which way did they go?”', 'The robbers know: this man never lies.'],
    mr: ['३. प्रश्न', '‘ते कुठे गेले?’', 'दरोडेखोरांना माहीत आहे, हा माणूस कधी खोटे बोलत नाही.'] },
  { en: ['4. The answer', 'He tells the truth', 'He points to the wood. The people are found and killed.'],
    mr: ['४. उत्तर', 'तो खरे सांगतो', 'तो झाडीकडे बोट दाखवतो. ते लोक सापडतात, आणि मारले जातात.'] },
  { en: ['5. And dharma?', '“Dharma is subtle”', 'Kṛṣṇa tells this story to Arjuna and says: Kauśika had kept his vow and yet missed dharma. What sustains beings, that is dharma.'],
    mr: ['५. आणि धर्म?', '‘धर्म सूक्ष्म आहे’', 'ही गोष्ट श्रीकृष्ण अर्जुनाला सांगतात: कौशिकाने व्रत पाळले, तरी धर्म हुकला. जो सगळ्या जिवांना धारण करतो, तो धर्म.'] },
];

export default function TruthAtTheCrossroads() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg satya-svg" viewBox="0 0 300 200" aria-hidden="true">
          <path className="fg-line" d="M8 180H292" /><g className="fg-leaf"><circle cx="50" cy="126" r="32" /><circle cx="26" cy="146" r="24" /><circle cx="84" cy="144" r="28" /></g><path className="fg-wood" d="M46 180V146H56V180Z" />
          <g className="fg-red" transform="translate(176 180) scale(1.3)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g>
          {selected === 1 && <g className="fg-gold">{[104, 124, 144].map((x) => <g key={x}><circle cx={x} cy="140" r="6" /><path d={`M${x - 8} 180L${x - 3} 148H${x + 4}L${x + 9} 180Z`} /></g>)}</g>}
          {(selected === 2 || selected === 3) && <g className="fg-ink">{[228, 252, 276].map((x) => <g key={x}><circle cx={x} cy="112" r="8" /><path d={`M${x - 11} 180L${x - 7} 122H${x + 7}L${x + 11} 180Z`} /></g>)}<path className="fg-line" d="M240 96V160" /></g>}
          {selected === 2 && <text className="fg-ask" x="248" y="92" textAnchor="middle">?</text>}
          {selected === 3 && <path className="fg-redline" d="M160 128L104 108M116 104L104 108L112 118" />}
          {selected === 4 && <path className="fg-line" d="M176 34V104M134 44H218M134 44L120 72H148ZM218 44L204 72H232Z" />}
          {selected === 0 && <path className="fg-line" d="M176 112V84M150 118L132 98M202 118L220 98" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक माणूस कधीच खोटे बोलत नाही. मग दरोडेखोर येतात.' : 'A man never lies. Then robbers come.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'गोष्ट पाहा' : 'Follow the story'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel satya-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="satya-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'महाभारत, कर्णपर्व ६९ नुसार (क्रमांक वेगळे असू शकतात).'
          : 'After Mahābhārata, Karṇa-parva 69 (numbering varies).'}
      </figcaption>
    </figure>
  );
}
