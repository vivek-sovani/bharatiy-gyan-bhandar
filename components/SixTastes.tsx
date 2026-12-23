'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Sweet', 'Madhura · rice, milk, ghee', 'Nourishes and calms. Too much makes one heavy and sluggish.'],
    mr: ['गोड', 'मधुर · भात, दूध, तूप', 'पोषण देते, शांत करते. जास्त झाले, की जडपणा आणि सुस्ती.'] },
  { en: ['Sour', 'Amla · lemon, buttermilk, tamarind', 'Wakes up the appetite. Too much burns.'],
    mr: ['आंबट', 'अम्ल · लिंबू, ताक, चिंच', 'भूक जागवते. जास्त झाले, की जळजळ.'] },
  { en: ['Salty', 'Lavaṇa · salt', 'Brings out all the other tastes. Caraka warns expressly against eating too much of it.'],
    mr: ['खारट', 'लवण · मीठ', 'बाकी सगळ्या चवी खुलवते. जास्त खाऊ नका, असे चरक स्पष्ट बजावतात.'] },
  { en: ['Pungent', 'Kaṭu · ginger, pepper', 'Clears nose and head. Chilli isn’t in the old books: it only came with the Portuguese.'],
    mr: ['तिखट', 'कटु · आले, मिरे', 'नाक आणि डोके मोकळे करते. मिरची जुन्या ग्रंथांत नाही. ती पोर्तुगीजांबरोबर आली!'] },
  { en: ['Bitter', 'Tikta · neem, bitter gourd, fenugreek', 'Nobody’s favourite. But it brings the others back into balance.'],
    mr: ['कडू', 'तिक्त · कडुनिंब, कारले, मेथी', 'कोणालाच आवडत नाही. पण बाकीच्यांना तेच ताळ्यावर आणते.'] },
  { en: ['Astringent', 'Kaṣāya · pulses, betel nut, unripe banana', 'Draws the mouth together. The taste most languages forget to name.'],
    mr: ['तुरट', 'कषाय · डाळी, सुपारी, कच्चे केळे', 'तोंड आकसते. अनेक भाषांत या चवीला नीट नावही नाही.'] },
];

export default function SixTastes() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg chav-svg" viewBox="0 0 220 210" aria-hidden="true">
          <circle className="chav-plate" cx="110" cy="105" r="96" /><circle className="fg-line" cx="110" cy="105" r="88" />
          {[0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; const x = 110 + Math.cos(a) * 58; const y = 105 + Math.sin(a) * 58; return <g key={i}><circle className="fg-paper" cx={x} cy={y} r={i === selected ? 28 : 23} stroke="currentColor" strokeWidth={i === selected ? 3.5 : 1.2} /><circle className={`chav-${i}`} cx={x} cy={y} r={i === selected ? 23 : 18} /></g>; })}
          <circle className={`chav-${selected}`} cx="110" cy="105" r="20" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एका ताटात सहा चवी. तुमच्या ताटात कोणती नसते?' : 'Six tastes on one plate. Which one is missing from yours?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'चव निवडा' : 'Choose a taste'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel chav-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="chav-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'चरक, सूत्रस्थान २६ नुसार. हा इतिहास आहे, आहाराचा सल्ला नाही.'
          : 'After Caraka, Sūtra-sthāna 26. This is history, not dietary advice.'}
      </figcaption>
    </figure>
  );
}
