'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Śiva', 'The trident', 'The gods are beaten. From their anger comes a light, and the light becomes a woman.'],
    mr: ['शिव', 'त्रिशूळ', 'देव हरले आहेत. त्यांच्या क्रोधातून तेज निघते, आणि त्या तेजातून एक स्त्री प्रकट होते.'] },
  { en: ['Viṣṇu', 'The discus', 'Each gives her a copy of what he does best.'],
    mr: ['विष्णू', 'चक्र', 'प्रत्येक देव आपल्या सर्वांत प्रभावी शस्त्राची प्रतिकृती तिला देतो.'] },
  { en: ['Vāyu', 'The bow', 'And two quivers full of arrows.'],
    mr: ['वायू', 'धनुष्य', 'आणि बाणांनी भरलेले दोन भाते.'] },
  { en: ['Indra', 'Thunderbolt and bell', 'The bell comes from his elephant.'],
    mr: ['इंद्र', 'वज्र आणि घंटा', 'घंटा ऐरावताची.'] },
  { en: ['The Himālaya', 'A lion', 'The mountain sends her something to ride on.'],
    mr: ['हिमालय', 'सिंह', 'पर्वत तिला वाहन देतो.'] },
  { en: ['Together', 'Now nobody can beat her', 'What none of them could do alone, she does. Mahiṣa, the buffalo, falls.'],
    mr: ['सगळे एकत्र', 'आता तिला कोणी हरवू शकत नाही', 'कोणा एका देवाला जे जमले नाही, ते ती करते. महिषासुर मारला जातो.'] },
];

export default function EveryGodGaveSomething() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg shastra-svg" viewBox="0 0 280 230" aria-hidden="true">
          <circle className="shastra-glow" cx="140" cy="116" r={selected === 5 ? 100 : 62} />
          <g className="fg-red"><circle cx="140" cy="78" r="16" /><path d="M104 178C112 126 124 98 140 98S168 126 176 178Z" /><path className="shastra-crown" d="M124 68L126 48L134 58L140 42L146 58L154 48L156 68Z" /></g>
          {(selected === 0 || selected === 5) && <path className="shastra-m" d="M60 200V60M44 40V62Q44 74 60 74T76 62V40M60 74V30" />}
          {(selected === 1 || selected === 5) && <g className="shastra-m"><circle cx="222" cy="58" r="22" /><path d="M222 30V86M194 58H250M202 38L242 78M242 38L202 78" /></g>}
          {(selected === 2 || selected === 5) && <path className="shastra-m" d="M212 104C262 124 262 176 212 198M212 104V198" />}
          {(selected === 3 || selected === 5) && <path className="fg-gold" d="M84 150C84 126 88 118 96 118S108 126 108 150L112 156H80ZM96 156a5 5 0 1 0 .1 0Z" />}
          {(selected === 4 || selected === 5) && <g><path className="shastra-lion" d="M70 224V198C70 184 84 178 100 178H170C176 164 196 160 206 172C218 176 218 194 208 200L198 204V224H186V208H92V224Z" /><path className="shastra-tail" d="M72 192C52 190 50 172 58 164" /><circle className="fg-paper" cx="200" cy="184" r="2.5" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'देवीला शस्त्रे कशी मिळाली? देवीमाहात्म्य हा मार्कंडेयपुराणाचा भाग आहे.' : 'How the goddess gets her arms. The Devī-māhātmya is part of the Mārkaṇḍeya-purāṇa.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'कोणी काय दिले?' : 'Who gives what?'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel shastra-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="shastra-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'देवीमाहात्म्य, अध्याय २. निवडक.'
          : 'Devī-māhātmya, chapter 2. A selection.'}
      </figcaption>
    </figure>
  );
}
