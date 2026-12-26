'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. The complaint', '“He owes me ten kārṣāpaṇas.”', 'Clear, brief, in writing. Who, what, how much, since when?'],
    mr: ['१. फिर्याद', '‘याच्याकडे माझे दहा कार्षापण आहेत.’', 'स्पष्ट, थोडक्यात, लेखी. कोण, काय, किती, कधीपासून?'] },
  { en: ['2. The answer', '“I’ve paid it back.”', 'Admit, deny, bring an objection, or: that’s been decided before. Silence isn’t an answer.'],
    mr: ['२. उत्तर', '‘मी ते फेडले आहेत.’', 'कबूल करा, नाकारा, आक्षेप घ्या, किंवा म्हणा, हा निकाल आधीच लागला आहे. गप्प बसणे चालत नाही.'] },
  { en: ['3. The proof', 'Deed, use, witnesses', 'Whoever says “I paid” has to show it.'],
    mr: ['३. पुरावा', 'दस्त, भोग, साक्षीदार', '‘फेडले’ म्हणणाऱ्याने ते दाखवून द्यायचे.'] },
  { en: ['4. The decision', 'In writing, for the winner', 'Jayapatra, a “letter of victory”. So that the quarrel doesn’t start all over again.'],
    mr: ['४. निर्णय', 'जिंकणाऱ्याला लेखी', 'जयपत्र. म्हणजे तेच भांडण पुन्हा उभे राहत नाही.'] },
];

export default function FourFeetOfATrial() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg khatla-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="khatla-body" d="M44 96V74C44 60 56 54 72 54H196C200 42 214 34 228 40L250 48C258 54 256 66 246 68L226 72V96Z" /><path className="fg-line" d="M44 70Q24 80 28 112M224 40L220 24M234 42L242 28" /><circle className="fg-paper" cx="230" cy="54" r="3" />
          {[0, 1, 2, 3].map((i) => <path key={i} className={i === selected ? 'fg-red' : i < selected ? 'fg-gold' : 'khatla-body'} opacity={i <= selected ? 1 : 0.3} d={`M${50 + i * 48} 94H${78 + i * 48}V184H${50 + i * 48}Z`} />)}
          <path className="fg-line" d="M10 186H272" />
          <g className="khatla-w">{selected >= 0 && <path d="M57 118H71V140H57Z" />}{selected >= 1 && <path d="M104 118H120V132H112L106 140V132H104Z" />}{selected >= 2 && <path d="M160 116a8 8 0 1 0 .1 0ZM158 134H164V148H158Z" />}{selected >= 3 && <path d="M199 129L203 125L207 130L214 116L218 119L207 139Z" />}</g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'खटला चार पायांवर चालतो, असे धर्मशास्त्र म्हणते. एक पाय नसेल, तर लंगडतो.' : 'A lawsuit goes on four feet, say the law books. If one is missing, it limps.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'खटल्याची पायरी निवडा' : 'Let it walk'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel khatla-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="khatla-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'स्मृतींत व्यवहाराला ‘चतुष्पाद’ म्हणतात. चार पाय मात्र सगळीकडे तेच नसतात.'
          : 'Vyavahāra is called “four-footed” in the smṛtis, not always with the same feet.'}
      </figcaption>
    </figure>
  );
}
