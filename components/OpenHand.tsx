'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ART = [
  ['M112 180V150C96 140 92 124 96 108C98 88 112 82 126 84C142 78 166 80 178 92C190 104 188 130 176 144C170 150 168 154 168 180Z', 'M100 100C116 94 124 104 120 114M118 88C132 90 138 100 134 112M138 84C150 88 154 98 150 110M158 86C170 92 172 102 166 112'],
  ['M112 184V158C92 150 74 132 60 112C56 104 66 100 72 106L98 128C84 112 80 100 86 98C92 96 98 106 106 118L116 128H164L174 118C182 106 188 96 194 98C200 100 196 112 182 128L208 106C214 100 224 104 220 112C206 132 188 150 168 158V184Z', 'M140 52V34M112 62L100 48M168 62L180 48'],
  ['M96 186V156C82 146 80 124 90 114H150C164 118 164 146 148 156V186Z', 'M106 128H232M106 136H232M206 104H240V160H206ZM100 122H146M100 134H146M100 146H146'],
  ['M14 124H92L150 104C160 100 168 108 160 116L132 130H164C172 132 172 142 162 144L96 158H14Z', 'M266 92H214L166 104M266 134H204L172 142'],
];

const ITEMS = [
  { en: ['Close the fist', 'Mine!', 'Now nothing can get out. But nothing can get in either, and the hand grows tired.'],
    mr: ['मूठ बंद', 'माझे!', 'आता काही बाहेर जाणार नाही. पण आत काही येणारही नाही. आणि हात दुखायला लागतो, ते वेगळेच.'] },
  { en: ['Open the hand', 'Verse 1: let go, and enjoy', '“All this is pervaded by the Lord. Enjoy it by letting go. Do not covet: whose, after all, is wealth?”'],
    mr: ['हात उघडा', 'श्लोक १: सोडा, आणि उपभोग घ्या', '‘हे सगळे ईश्वराने व्यापले आहे. त्याग करून उपभोग घे. हाव धरू नको. धन कोणाचे असते?’'] },
  { en: ['Pick up your tools', 'Verse 2: a hundred years', 'Letting go doesn’t mean sitting idle. “Working here, one should wish to live a hundred years.” Such work does not cling to you.'],
    mr: ['काम हाती घ्या', 'श्लोक २: शंभर वर्षे', 'सोडणे म्हणजे हातावर हात ठेवून बसणे नाही. ‘कर्मे करत करतच शंभर वर्षे जगण्याची इच्छा धरावी.’ असे काम माणसाला चिकटत नाही.'] },
  { en: ['Give someone your hand', 'Verses 6 and 7: who is the stranger?', 'Whoever sees all beings in the self, and the self in all beings, no longer turns away from anyone. “What sorrow is there, for one who sees oneness?”'],
    mr: ['हात पुढे करा', 'श्लोक ६, ७: परका कोण?', 'ज्याला सगळे जीव आपल्यात दिसतात, आणि सगळ्यांत आपण दिसतो, तो कोणाचाच तिरस्कार करत नाही. ‘एकत्व पाहणाऱ्याला शोक कसला?’'] },
];

export default function OpenHand() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg onjal-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-line" d={ART[selected][1]} />
          <path className="fg-skin" d={ART[selected][0]} />
          {selected === 1 && <path className="fg-gold" d="M140 78m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक हात, आणि ईशोपनिषदातले श्लोक.' : 'One hand, four verses of the Īśa Upaniṣad.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'हाताने काय करायचे?' : 'Choose what the hand does'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel onjal-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="onjal-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'श्लोकांचा अर्थ थोडक्यात दिला आहे. ‘त्याग’ समजण्यासाठी हाताचे चित्र आमचे.'
          : 'The verses are given in short. The hand is our picture for “letting go”.'}
      </figcaption>
    </figure>
  );
}
