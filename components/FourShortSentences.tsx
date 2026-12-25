'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. “Now, therefore”', 'athāto brahma-jijñāsā', 'Now the wish to know Brahman. Not a claim but a question opens the book.'],
    mr: ['१. ‘आता, म्हणून’', 'अथातो ब्रह्मजिज्ञासा', 'आता ब्रह्म जाणण्याची इच्छा. ग्रंथाची सुरुवात उत्तराने नाही, प्रश्नाने होते.'] },
  { en: ['2. “From which”', 'janmādy asya yataḥ', 'That from which this world comes, in which it lives, into which it returns.'],
    mr: ['२. ‘ज्यातून’', 'जन्माद्यस्य यतः', 'ज्यातून हे जग येते, ज्यात जगते, ज्यात परत जाते, ते.'] },
  { en: ['3. “Its source”', 'śāstra-yonitvāt', 'How do we know of it? Through the texts. You can’t see it as you see a tree.'],
    mr: ['३. ‘कळते कशातून’', 'शास्त्रयोनित्वात्', 'हे कळते कसे? शास्त्रातून. झाडासारखे ते डोळ्यांना दिसत नाही.'] },
  { en: ['4. “It all fits together”', 'tat tu samanvayāt', 'Many Upaniṣads, many voices. But all of them point to one thing.'],
    mr: ['४. ‘सगळे जुळते’', 'तत्तु समन्वयात्', 'उपनिषदे अनेक, त्यांतली वचनेही अनेक. पण सगळी एकाकडेच बोट दाखवतात.'] },
];

export default function FourShortSentences() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg charsutre-svg" viewBox="0 0 280 200" aria-hidden="true">
          {selected === 0 && <g><path className="fg-wood" d="M88 184V30H192V184H178V44H102V184Z" /><path className="charsutre-light" d="M102 44H178V184H102Z" /><path className="fg-red" d="M102 44L140 60V184H102Z" /><text className="fg-ask" x="160" y="122" textAnchor="middle">?</text></g>}
          {selected === 1 && <g><circle className="fg-gold" cx="140" cy="100" r="24" />{[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a} 140 100)`}><path className="fg-line" d="M140 70C120 40 160 40 140 14" /><circle className="fg-leaf" cx="140" cy="14" r="8" /></g>)}</g>}
          {selected === 2 && <g><path className="fg-paper" d="M40 82H240V104H40ZM46 110H246V132H46ZM40 138H240V160H40Z" stroke="currentColor" strokeWidth="2" /><path className="fg-line" d="M58 93H222M64 121H228M58 149H222M140 76V166" /><path className="fg-redline" d="M140 66V26M130 38L140 25L150 38" /></g>}
          {selected === 3 && <g>{[20, 60, 100, 140, 180, 220, 260].map((x) => <g key={x}><path className="fg-line" d={`M${x} 184C${x} 130 140 120 140 62`} /><circle className="fg-red" cx={x} cy="184" r="8" /></g>)}<circle className="fg-gold" cx="140" cy="44" r="24" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ब्रह्मसूत्र चार चिमुकल्या वाक्यांनी सुरू होते. त्यांवर भाष्यकारांनी पुस्तके लिहिली.' : 'The Brahma-sūtra begins with four tiny sentences. Commentators wrote whole books on them.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'चारही उघडा' : 'Open the four'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel charsutre-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="charsutre-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'ब्रह्मसूत्र १.१.१–४, सोप्या शब्दांत.'
          : 'Brahma-sūtra 1.1.1–4, freely rendered.'}
      </figcaption>
    </figure>
  );
}
