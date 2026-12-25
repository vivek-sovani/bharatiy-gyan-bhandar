'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. Food', '“Is it food?”', 'All beings come from food and live by it. That is right. “Go on looking,” says his father.'],
    mr: ['१. अन्न', '‘ब्रह्म म्हणजे अन्न?’', 'सगळे जीव अन्नातून जन्मतात, अन्नावर जगतात. बरोबरच आहे. वडील म्हणतात, ‘आणखी शोध.’'] },
  { en: ['2. Breath', '“Is it breath?”', 'Without breath, the best food is of no use. “Go on looking.”'],
    mr: ['२. प्राण', '‘ब्रह्म म्हणजे प्राण?’', 'श्वास नसेल, तर पंचपक्वान्नेही व्यर्थ. ‘आणखी शोध.’'] },
  { en: ['3. Mind', '“Is it mind?”', 'Wishes, memories, fears. Now it is getting interesting. “Go on looking.”'],
    mr: ['३. मन', '‘ब्रह्म म्हणजे मन?’', 'इच्छा, आठवणी, भीती. आता गंमत वाढते आहे. ‘आणखी शोध.’'] },
  { en: ['4. Understanding', '“Is it understanding?”', 'That which decides and knows. Surely that’s it? “Go on looking.”'],
    mr: ['४. विज्ञान', '‘ब्रह्म म्हणजे जाणणे?’', 'जे ठरवते, जे समजते, ते. आता तरी झाले ना? ‘आणखी शोध.’'] },
  { en: ['5. Joy', '“It is joy.”', 'This time his father doesn’t send him away again. And the first thing Bhṛgu learns then? “Do not despise food.”'],
    mr: ['५. आनंद', '‘ब्रह्म म्हणजे आनंद.’', 'या वेळी वडील त्याला परत पाठवत नाहीत. आणि त्यानंतरचा पहिलाच नियम कोणता? ‘अन्नाची निंदा करू नये!’'] },
];

export default function BhriguKeepsAsking() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg bhrigu-svg" viewBox="0 0 240 220" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => <path key={i} className={i === selected ? 'fg-gold' : i < selected ? 'fg-dim' : 'fg-paper'} transform={`translate(120 208) scale(${1 - i * 0.18})`} d="M0 0C-70 0 -100 -46 -84 -92C-68 -140 -20 -160 0 -200C20 -160 68 -140 84 -92C100 -46 70 0 0 0Z" />)}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ब्रह्म म्हणजे काय? भृगू वडिलांना विचारतो. पाच वेळा.' : 'What is brahman? Bhṛgu asks his father. Five times.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'भृगूबरोबर चला' : 'Follow Bhṛgu'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel bhrigu-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="bhrigu-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'तैत्तिरीय उपनिषद, वल्ली ३. दुसऱ्या वल्लीत हेच पाच, एकाच्या आत एक असलेले कोश म्हणून येतात.'
          : 'After Taittirīya Upaniṣad 3. In chapter 2 the same five appear as sheaths, one within the other.'}
      </figcaption>
    </figure>
  );
}
