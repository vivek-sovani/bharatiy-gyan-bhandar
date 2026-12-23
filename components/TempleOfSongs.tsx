'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Foundation', 'Jñāndev laid the foundation', '“ज्ञानदेवे रचिला पाया”. He put the Gītā into Marathi. On this everything else stands.'],
    mr: ['पाया', 'ज्ञानदेवे रचिला पाया', 'त्यांनी गीता मराठीत आणली. पुढचे सगळे याच पायावर उभे आहे.'] },
  { en: ['Walls', 'Nāmdev, the servant, spread it out', '“नामा तयाचा किंकर, तेणे केला हा विस्तार”. With his kīrtan he carried the songs from village to village, as far as Punjab.'],
    mr: ['विस्तार', 'नामा तयाचा किंकर', '‘तेणे केला हा विस्तार.’ कीर्तन करत त्यांनी ही गाणी गावोगावी नेली, थेट पंजाबपर्यंत.'] },
  { en: ['Pillar', 'Eknāth gave the pillar', '“जनार्दन एकनाथ, खांब दिला भागवत”. In a troubled time he supported the building with his great book on the Bhāgavata.'],
    mr: ['खांब', 'खांब दिला भागवत', 'जनार्दनस्वामींच्या एकनाथांनी अवघड काळात या इमारतीला आधार दिला, तो भागवतावरच्या मोठ्या ग्रंथाचा.'] },
  { en: ['Finial', 'Tukā became the finial', '“तुका झालासे कळस”. It glitters from afar. But without the others there would be nothing for it to stand on.'],
    mr: ['कळस', 'तुका झालासे कळस', 'तो दुरूनही चमकतो. पण खालचे सगळे नसते, तर तो उभा कशावर राहिला असता?'] },
  { en: ['Flag', 'And Bahiṇābāī?', '“बहेणी फडकती ध्वजा”. She wrote this song, and gives herself the flag, fluttering at the very top. In some versions this line is missing.'],
    mr: ['ध्वजा', 'आणि बहिणाबाई?', 'हा अभंग त्यांचाच. ‘बहेणी फडकती ध्वजा’, म्हणजे वर फडफडणारी पताका त्या स्वतःला म्हणतात. काही पाठांत ही ओळ नाही.'] },
];

export default function TempleOfSongs() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg kalas-svg" viewBox="0 0 260 270" aria-hidden="true">
          {[
            <path key="a" d="M20 230H240V252H20ZM36 212H224V230H36Z" />,
            <path key="b" d="M52 142H78V212H52ZM182 142H208V212H182ZM46 130H214V142H46Z" />,
            <path key="c" d="M100 142H114V212H100ZM146 142H160V212H146ZM60 130C72 96 100 74 116 62H144C160 74 188 96 200 130Z" />,
            <path key="d" d="M114 62C108 50 118 44 130 44C142 44 152 50 146 62ZM126 44L130 24L134 44Z" />,
            <path key="e" d="M129 26V2H131V6L164 12L131 20V26Z" />,
          ].map((shape, i) => (
            <g key={i} className={i > selected ? 'kalas-part is-plan' : i === selected ? 'kalas-part is-now' : 'kalas-part'}>{shape}</g>
          ))}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'बहिणाबाईंच्या एका अभंगात संतांचे मंदिर उभे राहते. तुम्हीही बांधा!' : 'A song by Bahiṇābāī builds a temple out of poets. Build along!'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'मंदिराचा भाग निवडा' : 'Choose a part of the temple'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel kalas-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="kalas-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? '‘संतकृपा झाली, इमारत फळा आली.’ बहिणाबाई सतराव्या शतकातल्या. त्या तुकारामांना गुरू मानत.'
          : '“By the grace of the sants the building bore fruit.” Bahiṇābāī lived in the 17th century and called Tukārām her guru.'}
      </figcaption>
    </figure>
  );
}
