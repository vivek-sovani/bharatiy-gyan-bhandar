'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. You', 'You’re listening', 'Perhaps to your grandmother, perhaps to a kīrtankār, perhaps right here.'],
    mr: ['१. तुम्ही', 'तुम्ही ऐकत आहात', 'आजीकडून, कीर्तनकारांकडून, किंवा इथेच.'] },
  { en: ['2. The forest of Naimiṣa', 'Ugraśravas tells it to the sages', 'He arrives at the end of the day. “Where do you come from? Tell us something!”'],
    mr: ['२. नैमिषारण्य', 'उग्रश्रवा ऋषींना सांगतात', 'ते संध्याकाळी येऊन पोहोचतात. ‘कुठून आलात? काहीतरी सांगा ना!’'] },
  { en: ['3. A king’s sacrifice', 'Vaiśampāyana tells it to King Janamejaya', 'The king wants to know: how did my forefathers come to destroy each other?'],
    mr: ['३. राजाचा यज्ञ', 'वैशंपायन राजा जनमेजयाला सांगतात', 'राजाला जाणून घ्यायचे असते, माझ्या पूर्वजांनी एकमेकांचा नाश कसा केला?'] },
  { en: ['4. Innermost', 'Vyāsa', 'He tells the story and is in it himself, as the grandfather of both sides.'],
    mr: ['४. सर्वांत आत', 'व्यास', 'गोष्ट सांगणारे व्यासच, आणि गोष्टीतही ते आहेत, दोन्ही बाजूंचे आजोबा म्हणून.'] },
  { en: ['And in the Rāmāyaṇa?', 'Two boys sing it to their father', 'Rāma listens to his own story. He doesn’t know yet that the singers, Lava and Kuśa, are his sons.'],
    mr: ['आणि रामायणात?', 'दोन मुले वडिलांनाच त्यांची गोष्ट गाऊन दाखवतात', 'राम स्वतःचीच गोष्ट ऐकतो. गाणारे लव आणि कुश आपलेच मुलगे आहेत, हे त्याला अजून माहीत नसते.'] },
];

export default function WhoIsTellingThis() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg kathaghar-svg" viewBox="0 0 280 210" aria-hidden="true">
          {selected < 4 && <g>{['kathaghar-a', 'kathaghar-b', 'kathaghar-c', 'kathaghar-d'].map((c, i) => <path key={c} className={c} opacity={i <= selected ? 1 : 0.25} d={`M${20 + i * 30} 200V${74 + i * 30}L140 ${10 + i * 34}L${260 - i * 30} ${74 + i * 30}V200Z`} />)}{selected >= 0 && <g className="kathaghar-w" transform={`translate(140 ${[38, 74, 112, 200][selected]})`}>{selected === 3 ? <g><circle cy="-50" r="10" /><path d="M-18 0C-18 -28 -10 -38 0 -38S18 -28 18 0Z" /></g> : <g><circle cx="-10" cy="2" r="6" /><path d="M-20 22C-20 10 -16 9 -10 9S0 10 0 22ZM4 -8H22V4H10L4 9Z" /></g>}</g>}</g>}
          {selected === 4 && <g><path className="fg-line" d="M8 190H272" /><g className="fg-gold"><circle cx="210" cy="92" r="14" /><path d="M184 190C184 134 196 112 210 112S236 134 236 190ZM198 80L202 64L210 74L218 64L222 80Z" /></g>{[54, 104].map((x) => <g key={x} className="fg-red"><circle cx={x} cy="126" r="11" /><path d={`M${x - 18} 190C${x - 18} 154 ${x - 10} 140 ${x} 140S${x + 18} 154 ${x + 18} 190Z`} /></g>)}<path className="fg-line" d="M66 172L128 148M116 172L166 146" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'महाभारत सांगतो कोण? एकेक पायरी आत जा.' : 'Who’s telling the Mahābhārata? Go in, house by house.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'आत जा' : 'Go in'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel kathaghar-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="kathaghar-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'महाभारत १.१ आणि रामायण, बालकांड ४ नुसार.'
          : 'After Mahābhārata 1.1 and Rāmāyaṇa, Bāla-kāṇḍa 4.'}
      </figcaption>
    </figure>
  );
}
