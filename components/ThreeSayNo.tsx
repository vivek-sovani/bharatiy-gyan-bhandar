'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['The Veda’s authority?', 'No, no, no', 'That is what the word nāstika means here. On nothing else do the three agree so completely.'],
    mr: ['वेद हे प्रमाण?', 'नाही, नाही, नाही', 'इथे नास्तिक या शब्दाचा अर्थ एवढाच. बाकी कशावरच तिघांचे इतके एकमत नाही.'] },
  { en: ['A God who made the world?', 'No, no, no', 'But the Jains honour the Jinas, and Buddhists know many heavenly beings.'],
    mr: ['जग निर्माण करणारा देव?', 'नाही, नाही, नाही', 'पण जैन जिनांना पूजतात, आणि बौद्धांकडे अनेक देवता आहेत.'] },
  { en: ['Karma and rebirth?', 'No · yes · yes', 'For the Cārvākas everything ends in ashes. Buddhists and Jains arrange their whole life around it.'],
    mr: ['कर्म आणि पुनर्जन्म?', 'नाही · हो · हो', 'चार्वाकांसाठी सगळे राखेत संपते. बौद्ध आणि जैनांचे तर सारे जीवन याभोवतीच.'] },
  { en: ['A lasting self?', 'No · no · yes', 'The Buddha finds only a stream. The Jains find a jīva in every ant.'],
    mr: ['कायमचा आत्मा?', 'नाही · नाही · हो', 'बुद्धांना फक्त प्रवाह सापडतो. जैनांना प्रत्येक मुंगीतही जीव दिसतो.'] },
  { en: ['Rely on perception alone?', 'Yes · no · no', 'For the Cārvākas what you see counts. The other two infer as well.'],
    mr: ['डोळ्यांना दिसेल तेवढेच खरे?', 'हो · नाही · नाही', 'चार्वाक दिसेल ते मानतात. बाकीचे दोघे अनुमानही मानतात.'] },
];

export default function ThreeSayNo() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg nahi-svg" viewBox="0 0 300 190" aria-hidden="true">
          {[50, 150, 250].map((x, i) => { const yes = [[0, 0, 0], [0, 0, 0], [0, 1, 1], [0, 0, 1], [1, 0, 0]][selected][i]; return <g key={x}><circle className={yes ? 'fg-leaf' : 'fg-red'} cx={x} cy="52" r="32" /><path className="nahi-mark" d={yes ? `M${x - 14} 54L${x - 3} 66L${x + 16} 40` : `M${x - 12} 40L${x + 12} 64M${x + 12} 40L${x - 12} 64`} /></g>; })}
          <path className="fg-line" d="M12 172H288" /><path className="fg-wood" d="M28 134H72C72 158 66 168 50 168S28 158 28 134Z" /><path className="nahi-ghee" d="M30 134C34 122 66 122 70 134Z" />
          <path className="fg-line" d="M150 142m-28 0a28 28 0 1 0 56 0a28 28 0 1 0 -56 0M122 142H178M150 114V170M130 122L170 162M170 122L130 162" />
          <path className="fg-gold" d="M240 168V126C240 120 246 120 246 126V112C246 106 252 106 252 112V110C252 104 258 104 258 110V116C258 110 264 110 264 116V146C268 140 276 142 272 150C266 164 262 168 256 168Z" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'चार्वाक, बौद्ध, जैन. तिघांनाही पाच प्रश्न.' : 'Cārvāka, Buddhist, Jain. Five questions to all three.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'विचारा' : 'Ask them'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel nahi-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="nahi-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'डावीकडून: तुपाचे भांडे, धर्मचक्र, अभयहस्त. सोपे करून मांडले आहे.'
          : 'From left to right: a pot of ghee, the wheel, the raised hand. Simplified.'}
      </figcaption>
    </figure>
  );
}
