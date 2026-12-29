'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. The Veda', 'Śruti', 'Ask here first. But the Veda says little about how to divide a field.'],
    mr: ['१. वेद', 'श्रुती', 'आधी इथे विचारा. पण शेत कसे वाटायचे, हे वेद फारसे सांगत नाही.'] },
  { en: ['2. The law books', 'Smṛti', 'What the sages remembered: Manu, Yājñavalkya, Nārada. They don’t always agree.'],
    mr: ['२. धर्मग्रंथ', 'स्मृती', 'ऋषींनी स्मरणातून रचलेले ग्रंथ: मनू, याज्ञवल्क्य आणि नारद यांच्या स्मृती. या स्मृतींचे एकमेकींशी नेहमीच पटते असे नाही.'] },
  { en: ['3. Good people', 'Sadācāra', 'How do decent people around you do it? Custom counts, and it varies by region.'],
    mr: ['३. चांगली माणसे', 'सदाचार', 'आजूबाजूची सज्जन माणसे काय करतात? रीतीलाही मान असतो, आणि ती प्रदेशानुसार बदलते.'] },
  { en: ['4. Your own heart', 'Ātmanas tuṣṭi', 'What leaves you at peace with yourself. Only if the first three say nothing, many commentators add.'],
    mr: ['४. तुमचे मन', 'आत्मनस्तुष्टी', 'जे केल्यावर मनाला समाधान मिळते, ते. पण पहिली तिन्ही गप्प असतील तरच, असे अनेक टीकाकार म्हणतात.'] },
];

export default function FourPlacesToAsk() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg chaarmool-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-line" d="M8 188H272" />
          <g opacity={selected === 0 ? 1 : 0.3}><path className="fg-gold" d="M12 128H72V142H12ZM16 146H76V160H16ZM12 164H72V178H12Z" /><path className="chaarmool-l" d="M42 128V178" /></g>
          <g opacity={selected === 1 ? 1 : 0.3}><path className="fg-paper" d="M90 90H132V178H90Z" /><path className="fg-line" d="M98 106H124M98 120H124M98 134H124M98 148H114" /><path className="fg-wood" d="M84 82H138V92H84ZM84 176H138V186H84Z" /></g>
          <g className="fg-leaf" opacity={selected === 2 ? 1 : 0.3}>{[158, 180, 202].map((x, i) => <g key={x}><circle cx={x} cy={i === 1 ? 104 : 116} r="9" /><path d={`M${x - 12} 188V${i === 1 ? 132 : 144}C${x - 12} ${i === 1 ? 118 : 130} ${x + 12} ${i === 1 ? 118 : 130} ${x + 12} ${i === 1 ? 132 : 144}V188Z`} /></g>)}</g>
          <path className="fg-red" opacity={selected === 3 ? 1 : 0.3} d="M246 180C212 156 216 128 234 128C244 128 246 138 246 138S248 128 258 128C276 128 280 156 246 180Z" />
          <path className="fg-redline" d={`M${[42, 111, 180, 246][selected]} 26V${[112, 68, 82, 112][selected]}M${[42, 111, 180, 246][selected] - 8} ${[102, 58, 72, 102][selected]}L${[42, 111, 180, 246][selected]} ${[112, 68, 82, 112][selected]}L${[42, 111, 180, 246][selected] + 8} ${[102, 58, 72, 102][selected]}`} />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'योग्य काय, हे कसे कळायचे? मनू चार ठिकाणे सांगतात.' : 'How do I know what’s right? Manu names four places to ask.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'विचारा' : 'Ask'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel chaarmool-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="chaarmool-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मनुस्मृती २.६ आणि २.१२.'
          : 'Manusmṛti 2.6 and 2.12.'}
      </figcaption>
    </figure>
  );
}
