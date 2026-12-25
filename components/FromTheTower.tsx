'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. Eighteen times', '“Not yet”', 'Rāmānuja walks to his teacher at Tirukkōṣṭiyūr again and again. He wants the great mantra. Each time he’s sent away.'],
    mr: ['१. अठरा वेळा', '‘अजून नाही’', 'महामंत्र मिळावा म्हणून रामानुज तिरुक्कोट्टियूरच्या गुरूंकडे पुन्हा पुन्हा चालत जातात. प्रत्येक वेळी परत पाठवले जाते.'] },
  { en: ['2. The secret', '“Whoever hears it is saved. Whoever betrays it goes to hell.”', 'At last he’s told it, under a promise of silence.'],
    mr: ['२. गुपित', '‘ऐकणारा तरतो. फोडणारा नरकात जातो.’', 'शेवटी मंत्र मिळतो, पण तो कोणाला सांगायचा नाही, या अटीवर.'] },
  { en: ['3. The tower', 'He climbs up and calls it out', 'To all, whoever is standing there.'],
    mr: ['३. गोपूर', 'ते वर चढतात आणि मोठ्याने सांगतात', 'खाली उभ्या असलेल्या सगळ्यांना, कोणीही असो.'] },
  { en: ['4. The answer', '“Then I’ll gladly go to hell”', '“If so many are saved for it.” The teacher embraces him.'],
    mr: ['४. उत्तर', '‘मग मी आनंदाने नरकात जाईन’', '‘एवढे लोक तरणार असतील, तर!’ गुरू त्यांना मिठी मारतात.'] },
];

export default function FromTheTower() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg gopur-svg" viewBox="0 0 280 210" aria-hidden="true">
          <path className="fg-line" d="M6 196H274" />
          <path className="gopur-stone" d="M164 196V150H256V196H226V166H194V196ZM170 146L176 112H244L250 146ZM180 108L186 80H234L240 108ZM190 76L195 54H225L230 76ZM196 50C196 38 224 38 224 50Z" />
          {selected === 0 && <g className="fg-red"><circle cx="70" cy="140" r="10" /><path d="M56 196L60 158C62 150 78 150 80 158L84 196Z" /><path className="fg-dimink" d="M20 190Q60 200 100 190T156 190" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" fill="none" /></g>}
          {selected === 1 && <g><g className="fg-gold"><circle cx="64" cy="134" r="11" /><path d="M48 196L53 154C55 146 73 146 75 154L80 196Z" /></g><g className="fg-red"><circle cx="112" cy="146" r="10" /><path d="M98 196L102 164C104 156 120 156 122 164L126 196Z" /></g><path className="fg-line" d="M84 128L98 136M86 120L102 126" /></g>}
          {selected >= 2 && <g><g className="fg-red"><circle cx="210" cy="20" r="8" /><path d="M200 42L203 32C205 28 215 28 217 32L220 42Z" /></g>{[20, 44, 68, 92, 116, 140].map((x) => <g key={x} className={x % 48 === 20 ? 'fg-leaf' : 'fg-gold'}><circle cx={x} cy="162" r="8" /><path d={`M${x - 10} 196L${x - 6} 176C${x - 4} 170 ${x + 4} 170 ${x + 6} 176L${x + 10} 196Z`} /></g>)}</g>}
          {selected === 2 && <path className="fg-redline" d="M192 22L156 14M192 30L150 38M194 40L158 62" />}
          {selected === 3 && <path className="gopur-heart" d="M80 132C46 108 52 78 70 80C78 80 80 90 80 90S82 80 90 80C108 78 114 108 80 132Z" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'रामानुजाचार्यांची गोष्ट. तमिळनाडूत लहान मुलांनाही माहीत आहे.' : 'A story about Rāmānuja that every child in Tamil Nadu knows.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'गोष्ट पाहा' : 'Follow the story'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel gopur-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="gopur-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'रामानुजांच्या पारंपरिक चरित्रांतून. इतिहासाचा पुरावा नाही.'
          : 'From the traditional lives of Rāmānuja. Not historically proven.'}
      </figcaption>
    </figure>
  );
}
