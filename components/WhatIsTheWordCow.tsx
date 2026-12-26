'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['The animal?', '“What has a dewlap, a tail, a hump, hooves and horns, is that the word?”', 'No, says Patañjali. That is the thing.'],
    mr: ['तो प्राणी?', '‘गळ्याखालची पोळी, शेपूट, वशिंड, खूर, शिंगे असलेले ते म्हणजे शब्द का?’', 'पतंजली म्हणतात, नाही. ती वस्तू झाली.'] },
  { en: ['The movement?', 'Walking, blinking?', 'No. That is an action.'],
    mr: ['हालचाल?', 'चालणे, डोळे मिचकावणे?', 'नाही. ती क्रिया.'] },
  { en: ['The colour?', 'White, dark, brown?', 'No. That is a quality.'],
    mr: ['रंग?', 'पांढरा, काळा, तपकिरी?', 'नाही. तो गुण.'] },
  { en: ['What all cows share?', 'Cow-ness?', 'No. That is the form, the class.'],
    mr: ['सगळ्या गायींत सारखे असते ते?', 'गाय-पण?', 'नाही. ती आकृती, जात.'] },
  { en: ['What then?', '“That by whose utterance we grasp the thing with dewlap and tail”', 'Or simply: the sound that means something.'],
    mr: ['मग काय?', '‘जे उच्चारताच गळ्याखालची पोळी आणि शेपूट असलेली वस्तू कळते, ते’', 'किंवा सरळ सांगायचे, तर अर्थ देणारा ध्वनी.'] },
];

export default function WhatIsTheWordCow() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg gauh-svg" viewBox="0 0 280 200" aria-hidden="true">
          {selected < 3 && <g><path className={['fg-wood', 'fg-wood', 'gauh-w'][selected]} d="M60 172V96C60 82 72 78 88 78L104 66L122 78H176L194 60L206 74L232 82L228 100L206 106L200 126L188 116V172H172V128H80V172Z" /><path className="fg-line" d="M194 60L186 44M204 66L212 48M60 92Q42 104 46 138" />{selected === 2 && <path className="fg-wood" d="M100 92Q124 84 126 104Q112 120 100 108ZM146 96Q164 90 166 106Q154 116 146 108Z" />}</g>}
          {selected === 1 && <path className="fg-redline" d="M20 60H48M14 84H40M20 156H42" />}
          {selected === 3 && <g>{[0, 1, 2].map((i) => <path key={i} className={['fg-wood', 'gauh-w', 'fg-ink'][i]} d="M60 172V96C60 82 72 78 88 78L104 66L122 78H176L194 60L206 74L232 82L228 100L206 106L200 126L188 116V172H172V128H80V172Z" transform={`translate(${-10 + i * 92} ${30 + (i % 2) * 14}) scale(.42)`} />)}<circle className="fg-line" cx="140" cy="92" r="88" strokeDasharray="4 7" /></g>}
          {selected === 4 && <g><text className="gauh-t" x="104" y="122" textAnchor="middle">गौः</text><path className="fg-redline" d="M172 72Q190 100 172 128M192 58Q218 100 192 142M212 44Q246 100 212 156" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'कोणीतरी म्हणते, ‘गौः’. यात ‘शब्द’ नेमका कोणता?' : '“Gauḥ”, says someone. What exactly in it is the word?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'ओळखा' : 'Guess'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel gauh-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="gauh-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'महाभाष्याची सुरुवात, इ.स.पू. २रे शतक.'
          : 'The opening of the Mahābhāṣya, 2nd century BCE.'}
      </figcaption>
    </figure>
  );
}
