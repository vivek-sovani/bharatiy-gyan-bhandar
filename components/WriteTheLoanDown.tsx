'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. When and where', 'Year, month, half-moon, day', '“In the year so-and-so, in the town of …” Without a date a deed is only paper.'],
    mr: ['१. कधी आणि कुठे', 'वर्ष, मास, पक्ष, दिवस', '‘अमुक शके, अमुक गावी …’ तारखेशिवाय दस्त म्हणजे नुसता कागद.'] },
  { en: ['2. Who from whom', 'Names with father’s name', 'Not just “Rāma”. Which Rāma?'],
    mr: ['२. कोणाकडून कोणी', 'नाव, वडिलांच्या नावासह', 'नुसता ‘राम’ नाही. कोणता राम?'] },
  { en: ['3. How much, at what rate', 'Sum and interest', '1¼ per cent a month on security was thought fair.'],
    mr: ['३. किती, आणि व्याज', 'रक्कम आणि दर', 'तारण असेल, तर महिन्याला सव्वा टक्का रास्त मानत.'] },
  { en: ['4. Who saw it', 'Witnesses', 'Several, honest ones, who gain nothing from it.'],
    mr: ['४. कोणी पाहिले', 'साक्षीदार', 'एकाहून जास्त साक्षीदार हवेत, प्रामाणिक, आणि ज्यांना यातून काही मिळणार नाही असे.'] },
  { en: ['5. In one’s own hand', '“What’s written above is agreed by me”', 'Signature of the debtor and the scribe. Done!'],
    mr: ['५. स्वतःच्या हाताने', '‘वर लिहिलेले मला मान्य’', 'ऋणको आणि लेखकाची सही. झाले!'] },
];

export default function WriteTheLoanDown() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg rinpatra-svg" viewBox="0 0 260 220" aria-hidden="true">
          <path className="fg-paper" d="M40 12H220V206H40Z" /><g className="rinpatra-t">{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={i <= selected ? 1 : 0.13}><path className={i === selected ? 'rinpatra-now' : 'rinpatra-was'} d={`M56 ${22 + i * 37}H204V${50 + i * 37}H56Z`} /></g>)}</g>
          {selected >= 0 && <g className="rinpatra-i"><path d="M74 28a8 8 0 1 0 6 14a7 7 0 0 1 -6 -14Z" /><path d="M96 33H190V39H96Z" /></g>}
          {selected >= 1 && <g className="rinpatra-i"><circle cx="76" cy="68" r="5" /><path d="M67 84C67 72 85 72 85 84ZM96 70H140V76H96ZM150 70H190V76H150Z" /></g>}
          {selected >= 2 && <g className="rinpatra-i"><circle cx="76" cy="110" r="8" /><circle cx="94" cy="110" r="8" /><path d="M112 107H190V113H112Z" /></g>}
          {selected >= 3 && <g className="rinpatra-i">{[72, 92, 112].map((x) => <g key={x}><circle cx={x} cy="141" r="4.5" /><path d={`M${x - 8} 156C${x - 8} 145 ${x + 8} 145 ${x + 8} 156Z`} /></g>)}<path d="M132 144H190V150H132Z" /></g>}
          {selected >= 4 && <path className="rinpatra-s" d="M70 186C80 172 84 176 82 186S92 178 98 184S112 176 116 186S140 178 156 184S180 182 188 178" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'कोणीतरी तुमच्याकडून पैसे घेते आहे. पुढे भांडण नको, म्हणून लिहून ठेवा.' : 'Somebody borrows money from you. Write it down so that nobody quarrels later.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'लिहा' : 'Write'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel rinpatra-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="rinpatra-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'बृहस्पती, नारद, याज्ञवल्क्य यांच्यानुसार. दर मनू ८.१४० आणि याज्ञवल्क्य २.३७ मध्ये.'
          : 'After Bṛhaspati, Nārada and Yājñavalkya. The rate is in Manu 8.140 and Yājñavalkya 2.37.'}
      </figcaption>
    </figure>
  );
}
