'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { mr: ['चुकीपासून अडवतो', '‘गाडी चालवू नकोस, मी सोडतो’', 'ऐकायला गोड नसले तरी तो बोलतो, कारण त्याला तुमची काळजी असते.'],
    en: ['Holds you back from wrong', '“Don’t drive. I’ll take you home.”', 'He says it even when it is not pleasant to hear, because he cares about you.'] },
  { mr: ['भल्याकडे वळवतो', '‘तपासणी उद्याच करून घे, मी येतो’', 'नुसता सल्ला देऊन तो थांबत नाही, पहिले पाऊल उचलायला सोबत करतो.'],
    en: ['Turns you towards good', '“Get that check-up tomorrow. I’ll come along.”', 'He does not stop at advice. He keeps you company for the first step.'] },
  { mr: ['गुपित जपतो', '‘ते तुझ्या-माझ्यातच राहील’', 'भांडण झाले तरी तो जुन्या गोष्टी बाहेर काढत नाही.'],
    en: ['Keeps your secret', '“That stays between us.”', 'Even after a quarrel he does not bring out what you once told him.'] },
  { mr: ['गुण सांगतो', '‘हे तिने एकटीने केले आहे’', 'तुम्ही समोर नसतानाही तो तुमच्याविषयी चांगले बोलतो.'],
    en: ['Speaks of your good side', '“She did all of this on her own.”', 'He speaks well of you even when you are not in the room.'] },
  { mr: ['संकटात थांबतो', '‘मी इथेच आहे’', 'सगळे निघून गेल्यावरही तो दवाखान्याच्या बाकावर बसलेला असतो.'],
    en: ['Stays when there is trouble', '“I’m right here.”', 'When everyone else has gone, he is still on the hospital bench.'] },
  { mr: ['वेळेला देतो', '‘आत्ता लागतील ना? घे’', 'मागायची वेळ येण्याआधीच त्याला कळते. वेळ निघून गेल्यावर दिलेली मदत तेवढी उपयोगी पडत नाही.'],
    en: ['Gives in time', '“You need it now, don’t you? Take it.”', 'He knows before you have to ask. Help that comes too late is not worth as much.'] },
];

export default function SixMarks() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const [, title, body] = ITEMS[selected][lang];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg" viewBox="0 0 240 220" aria-hidden="true">
          {ITEMS.map((_, i) => (
            <path key={i} className={i === selected ? 'fg-gold' : 'fg-paper'} transform={`rotate(${i * 60} 120 110)`} d="M120 92C98 74 100 40 120 18C140 40 142 74 120 92Z" />
          ))}
          <circle className="fg-line" cx="120" cy="110" r="13" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ही सहा लक्षणे रोजच्या जगण्यात कशी दिसतात?' : 'What do the six marks look like in daily life?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'खऱ्या मित्राची लक्षणे' : 'Marks of a true friend'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{it[lang][0]}</button>
            ))}
          </div>
          <div className="wheel-panel" aria-live="polite">
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
