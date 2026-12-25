'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Puruṣa', 'Sees, but can’t walk', 'Consciousness: awake, silent, a pure witness. It does nothing.'],
    mr: ['पुरुष', 'दिसते, पण चालता येत नाही', 'चैतन्य: जागे, शांत, फक्त साक्षी. ते काहीच करत नाही.'] },
  { en: ['Prakṛti', 'Walks, but can’t see', 'Nature: strong, restless, never still. It doesn’t know itself.'],
    mr: ['प्रकृती', 'चालते, पण दिसत नाही', 'निसर्ग: बलवान, अस्वस्थ, कधी न थांबणारा. त्याला स्वतःची जाणीव नाही.'] },
  { en: ['Together', 'One carries, one shows the way', 'So the world begins: mind, senses, body, earth. And the one on top believes that he is walking.'],
    mr: ['दोघे मिळून', 'एक वाहतो, एक वाट दाखवतो', 'असे जग सुरू होते: बुद्धी, इंद्रिये, शरीर, पृथ्वी. आणि वर बसलेल्याला वाटते, चालतो आहे मीच!'] },
  { en: ['Arrived', 'They part', 'When the difference is seen, there is nothing more to do. That is kaivalya, freedom.'],
    mr: ['पोहोचले', 'दोघे वेगळे होतात', 'दोघांतला फरक कळला, की काम संपले. हेच कैवल्य, हीच मुक्ती.'] },
];

export default function BlindAndLame() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg andh-svg" viewBox="0 0 300 200" aria-hidden="true">
          <path className="fg-line" d="M8 182H292" /><path className="fg-leaf" d="M34 182V138M34 150C18 146 16 132 18 124C30 126 36 136 34 150ZM34 142C50 138 52 122 50 114C38 118 34 130 34 142Z" /><path className="fg-wood" d="M250 182V84H258V96H286V84H294V182H284V108H260V182Z" />
          {selected === 0 && <g className="fg-gold" transform="translate(140 180) scale(1.6)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g>}
          {selected === 1 && <g className="fg-red"><circle cx="140" cy="86" r="14" /><path d="M120 144C120 116 126 104 140 104S160 116 160 144ZM126 144H138L132 182H120ZM144 144H156L164 182H152Z" /><path className="fg-line" d="M160 120L186 182" /><path className="andh-band" d="M127 82H153V89H127Z" /></g>}
          {selected === 2 && <g><g className="fg-red"><circle cx="140" cy="96" r="13" /><path d="M122 148C122 122 128 112 140 112S158 122 158 148ZM126 148H138L132 182H120ZM144 148H156L164 182H152Z" /></g><path className="andh-band" d="M128 92H152V99H128Z" /><g className="fg-gold"><circle cx="138" cy="34" r="12" /><path d="M122 82C120 56 126 48 138 48S156 56 154 82L160 104H150L140 84L128 104H116Z" /></g><path className="fg-redline" d="M156 58L196 50M186 44L197 50L188 58" /></g>}
          {selected === 3 && <g><g className="fg-gold" transform="translate(200 180) scale(1.3)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g><g className="fg-red" opacity=".45"><circle cx="96" cy="100" r="12" /><path d="M80 150C80 124 84 114 96 114S112 124 112 150ZM84 150H94L88 182H78ZM98 150H108L114 182H104Z" /></g><path className="fg-line" d="M120 132H170" strokeDasharray="4 6" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एकाला दिसते, दुसऱ्याला चालता येते. मध्ये जंगल, आणि घर लांब.' : 'One can see, the other can walk. A forest, and a long way home.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'दोघांबरोबर चला' : 'Follow the two'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel andh-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="andh-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'सांख्यकारिका २१ मध्ये हीच उपमा आहे.'
          : 'After Sāṅkhya-kārikā 21, which uses exactly this comparison.'}
      </figcaption>
    </figure>
  );
}
