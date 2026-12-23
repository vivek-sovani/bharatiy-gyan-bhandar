'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { row: [1, 2, 3], joined: true, en: ['Saṃhitā', 'As it is chanted', 'The words flow into each other: agnim īḷe purohitam. It sounds beautiful. But where does one word end?'],
    mr: ['संहिता', 'जसे म्हणतात तसे', 'शब्द एकमेकांत मिसळून वाहतात: अग्निमीळे पुरोहितम्. ऐकायला गोड. पण एक शब्द कुठे संपतो?'] },
  { row: [1, 0, 2, 0, 3], en: ['Pada', 'Word by word', 'Each word on its own, with a pause after it. Now nobody can cut it in the wrong place.'],
    mr: ['पद', 'शब्द सुटे करून', 'एकेक शब्द वेगळा, आणि प्रत्येकानंतर थांबा. आता चुकीच्या जागी तोडणे शक्यच नाही.'] },
  { row: [1, 2, 0, 2, 3], en: ['Krama', 'Always in pairs', 'One-two, two-three. Each word holds its neighbour by the hand, so the order cannot slip.'],
    mr: ['क्रम', 'जोडीजोडीने', 'एक-दोन, दोन-तीन. प्रत्येक शब्द शेजाऱ्याचा हात धरतो. म्हणजे क्रम चुकूच शकत नाही.'] },
  { row: [1, 2, 2, 1, 1, 2, 0, 2, 3, 3, 2, 2, 3], en: ['Jaṭā', 'Forward, back, forward', 'Like a plait: one-two, two-one, one-two. Whoever makes a slip going forward notices it coming back.'],
    mr: ['जटा', 'पुढे, मागे, पुढे', 'वेणीसारखे: एक-दोन, दोन-एक, एक-दोन. जाताना चूक झाली, तर परत येताना सापडतेच!'] },
  { row: [1, 2, 2, 1, 1, 2, 3, 3, 2, 1, 1, 2, 3], en: ['Ghana', 'The hardest of all', 'Thirteen words where three would do. A master of it bears the title ghanapāṭhī, and it takes years to become one.'],
    mr: ['घन', 'सर्वांत अवघड', 'तीन शब्दांच्या जागी तेरा! हे ज्याला येते त्याला ‘घनपाठी’ म्हणतात. त्यासाठी कित्येक वर्षे लागतात.'] },
];
const WORDS = { en: ['agnim', 'īḷe', 'purohitam'], mr: ['अग्निम्', 'ईळे', 'पुरोहितम्'] };

export default function WeaveTheWords() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <div className="vin-cloth" aria-hidden="true">
          <div key={selected} className={`vin-row${item.joined ? ' is-joined' : ''}`}>
            {item.row.map((w, i) => (w ? <span key={i} className={`vin-word is-${w}`} style={{ animationDelay: `${i * 0.12}s` }}>{WORDS[mr ? 'mr' : 'en'][w - 1]}</span> : <span key={i} className="vin-pause">|</span>))}
          </div>
        </div>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ऋग्वेदाच्या पहिल्याच ऋचेतले तीन शब्द. एक अक्षरही हरवू नये म्हणून ते कसे पाठ करायचे?' : 'Three words from the first verse of the Ṛgveda. How do you memorise them so that not a syllable goes missing?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पाठाची पद्धत निवडा' : 'Choose a way of reciting'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vin-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vin-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'इथे सोपे करून दाखवले आहे. प्रत्यक्ष पाठात दोन शब्द जोडताना संधी होतो, आणि स्वरही सांभाळावे लागतात.'
          : 'Shown simply. In real chanting the sounds change where two words meet, and the pitch must be right as well.'}
      </figcaption>
    </figure>
  );
}
