'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Sunrise', 'Defence, income and expenses', 'First the accounts. Whoever doesn’t know the numbers is ruled by others.'],
    mr: ['सूर्योदय', 'संरक्षण, जमा आणि खर्च', 'आधी हिशेब. ज्याला आकडे माहीत नाहीत, त्याच्यावर दुसरेच राज्य करतात.'] },
  { en: ['Morning', 'People are waiting', '“Don’t let petitioners wait at the door.” Otherwise others decide in his place.'],
    mr: ['सकाळ', 'लोक वाट पाहत आहेत', '‘गाऱ्हाणे घेऊन आलेल्यांना दारात ताटकळत ठेवू नये.’ नाहीतर दुसरेच निर्णय घेतात.'] },
  { en: ['Late morning', 'Bath, food, study', 'Yes, study. Every day.'],
    mr: ['उशिरा सकाळी', 'स्नान, जेवण, अभ्यास', 'हो, अभ्यासही. रोज.'] },
  { en: ['From noon', 'Letters, councillors, reports', 'Then elephants, horses, army.'],
    mr: ['दुपारी', 'पत्रे, मंत्री, हेरांच्या बातम्या', 'मग हत्ती, घोडे, सैन्य.'] },
  { en: ['Night', 'Music, and about four and a half hours’ sleep', 'Then he wakes to music and thinks over the day to come.'],
    mr: ['रात्र', 'संगीत, आणि साडेचार तास झोप', 'मग वाद्यांच्या आवाजाने जाग, आणि येणाऱ्या दिवसाचा विचार.'] },
];

export default function AKingsDay() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg rajdin-svg" viewBox="0 0 240 230" aria-hidden="true">
          <circle className="rajdin-sky" cx="120" cy="116" r="100" /><path className="rajdin-night" d="M20 116A100 100 0 0 0 220 116Z" />
          {Array.from({ length: 16 }).map((_, i) => <path key={i} className="rajdin-t" d="M120 18V32" transform={`rotate(${i * 22.5} 120 116)`} />)}
          <g transform={`rotate(${[-79, -56, -34, 11, 169][selected]} 120 116)`}><path className="rajdin-h" d="M120 116V44" /><circle className={selected === 4 ? 'rajdin-moon' : 'rajdin-sun'} cx="120" cy="38" r="13" /></g>
          <circle className="fg-red" cx="120" cy="116" r="24" /><path className="rajdin-crown" d="M106 124V106L114 114L120 102L126 114L134 106V124Z" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'कौटिल्य राजाच्या दिवसाचे आणि रात्रीचे मिळून दीड-दीड तासांचे सोळा भाग करतात.' : 'Kauṭilya divides the king’s day and night into sixteen parts of one and a half hours.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'काटा फिरवा' : 'Turn the clock'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel rajdin-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="rajdin-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'अर्थशास्त्र १.१९, थोडक्यात. ‘किंवा आपल्या शक्तीनुसार यात बदल करावा.’'
          : 'Arthaśāstra 1.19, shortened. “Or he may arrange it according to his strength.”'}
      </figcaption>
    </figure>
  );
}
