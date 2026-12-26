'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. “Show me”', 'A wish', '“I would like to see your form, Lord.” So far Arjuna has only heard.'],
    mr: ['१. ‘दाखवा ना’', 'एक इच्छा', '‘देवा, मला तुमचे रूप पाहायचे आहे.’ आतापर्यंत अर्जुनाने फक्त ऐकले आहे.'] },
  { en: ['2. Other eyes', '“Not with these eyes”', 'Kṛṣṇa gives him divine sight. With ordinary eyes one would see only the charioteer.'],
    mr: ['२. वेगळे डोळे', '‘या डोळ्यांनी नाही’', 'श्रीकृष्ण त्याला दिव्य दृष्टी देतात. साध्या डोळ्यांनी दिसतो तो फक्त सारथी.'] },
  { en: ['3. Everything at once', '“A thousand suns”', 'Gods, worlds, all beings in one body, without beginning, middle or end.'],
    mr: ['३. सगळे एकदम', '‘हजार सूर्य’', 'देव, लोक, सगळे जीव एकाच शरीरात. सुरुवात नाही, मध्य नाही, शेवट नाही.'] },
  { en: ['4. Time', '“I am Time”', 'Then come the mouths. Friend and enemy stream into them, like moths into a flame.'],
    mr: ['४. काळ', '‘मी काळ आहे’', 'मग दिसतात ती मुखे. आपले आणि परके, सगळे त्यात शिरत आहेत, पतंग ज्योतीत झेपावतात तसे.'] },
  { en: ['5. “Please, as before”', 'A friend again', 'Arjuna trembles and asks for the familiar face. And he apologises for ever having called “Hey, friend!”'],
    mr: ['५. ‘पूर्वीसारखे व्हा’', 'पुन्हा सखा', 'अर्जुन कापतो, आणि ओळखीचा चेहरा मागतो. आणि ‘अरे सख्या!’ म्हणून हाक मारली होती, त्याची क्षमाही मागतो.'] },
];

export default function TooMuchToSee() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg virat-svg" viewBox="0 0 280 220" aria-hidden="true">
          <rect className={selected === 3 ? 'ommkar-night' : 'fg-paper'} x="4" y="4" width="272" height="212" rx="8" />
          {(selected === 2 || selected === 3) && <g className={selected === 3 ? 'virat-fire' : 'virat-sun'}>{Array.from({ length: 24 }, (_, i) => <path key={i} d="M140 92L134 8H146Z" transform={`rotate(${i * 15} 140 92)`} />)}</g>}
          {selected === 2 && [-2, -1, 1, 2].map((i) => <circle key={i} className="fg-gold" cx={140 + i * 24} cy={74 + Math.abs(i) * 5} r={17 - Math.abs(i) * 2} />)}
          {(selected === 2 || selected === 3) && <path className="virat-arms" d="M140 120L60 70M140 126L48 104M140 132L54 140M140 120L220 70M140 126L232 104M140 132L226 140" />}
          <circle className="fg-gold" cx="140" cy="74" r="20" /><path className="fg-gold" d="M106 178C106 118 118 98 140 98S174 118 174 178Z" />
          {selected === 3 && <ellipse className="virat-mouth" cx="140" cy="80" rx="12" ry="9" />}
          {selected === 1 && <path className="fg-redline" d="M36 116C50 98 84 98 98 116C84 134 50 134 36 116ZM67 116m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0" />}
          <g className="fg-red" transform="translate(52 204)"><circle cy="-34" r="8" /><path d="M-13 0C-13 -18 -8 -24 0 -24S13 -18 13 0Z" /></g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'काय पाहायचे आहे, ते विचार करूनच मागा.' : 'Be careful what you ask to see.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'अकरावा अध्याय' : 'Follow chapter 11'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel virat-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="virat-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'भगवद्गीता, अध्याय ११ वरून. विराट रूपाची आम्ही फक्त झलक दाखवली आहे. ते नजरेत मावत नाही, असे ग्रंथच सांगतो.'
          : 'After Bhagavad-gītā 11. We only hint at the great form. The text itself says it cannot be taken in.'}
      </figcaption>
    </figure>
  );
}
