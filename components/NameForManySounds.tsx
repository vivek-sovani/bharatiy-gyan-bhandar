'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const SOUNDS: [string, string, number][] = [
  ['a', 'अ', 0], ['i', 'इ', 0], ['u', 'उ', 0], ['ṇ', 'ण्', 1], ['ṛ', 'ऋ', 0], ['ḷ', 'ऌ', 0], ['k', 'क्', 1], ['e', 'ए', 0],
  ['o', 'ओ', 0], ['ṅ', 'ङ्', 1], ['ai', 'ऐ', 0], ['au', 'औ', 0], ['c', 'च्', 1], ['ha', 'ह', 0], ['ya', 'य', 0], ['va', 'व', 0],
  ['ra', 'र', 0], ['ṭ', 'ट्', 1], ['la', 'ल', 0], ['ṇ', 'ण्', 1], ['ña', 'ञ', 0], ['ma', 'म', 0], ['ṅa', 'ङ', 0], ['ṇa', 'ण', 0],
  ['na', 'न', 0], ['m', 'म्', 1], ['jha', 'झ', 0], ['bha', 'भ', 0], ['ñ', 'ञ्', 1], ['gha', 'घ', 0], ['ḍha', 'ढ', 0], ['dha', 'ध', 0],
  ['ṣ', 'ष्', 1], ['ja', 'ज', 0], ['ba', 'ब', 0], ['ga', 'ग', 0], ['ḍa', 'ड', 0], ['da', 'द', 0], ['ś', 'श्', 1], ['kha', 'ख', 0],
  ['pha', 'फ', 0], ['cha', 'छ', 0], ['ṭha', 'ठ', 0], ['tha', 'थ', 0], ['ca', 'च', 0], ['ṭa', 'ट', 0], ['ta', 'त', 0], ['v', 'व्', 1],
  ['ka', 'क', 0], ['pa', 'प', 0], ['y', 'य्', 1], ['śa', 'श', 0], ['ṣa', 'ष', 0], ['sa', 'स', 0], ['r', 'र्', 1], ['ha', 'ह', 0],
  ['l', 'ल्', 1],
];
const ITEMS = [
  { from: 0, to: 12, en: ['ac', 'All the vowels', 'Begin at a, stop at the marker c, and say only the two ends: a-c. Nine sounds in a single syllable!'],
    mr: ['अच्', 'सगळे स्वर', '‘अ’पासून सुरू करा, ‘च्’ या खुणेपाशी थांबा, आणि म्हणा फक्त दोन टोके: अ-च्. एका अक्षरात नऊ ध्वनी!'] },
  { from: 13, to: 56, en: ['hal', 'All the consonants', 'From h to the last marker, l. In Marathi and Hindi we still call the stroke under a letter “halanta”: ending in a consonant.'],
    mr: ['हल्', 'सगळी व्यंजने', '‘ह’पासून अगदी शेवटच्या ‘ल्’ खुणेपर्यंत. अक्षराचा पाय मोडला, की आपण त्याला ‘हलन्त’ म्हणतो. तो शब्द इथलाच!'] },
  { from: 1, to: 6, en: ['ik', 'i, u, ṛ, ḷ', 'The list allows one to start in the middle too. These four have something in common, as the next button shows.'],
    mr: ['इक्', 'इ, उ, ऋ, ऌ', 'मधूनही सुरुवात करता येते. या चौघांत काहीतरी साम्य आहे. काय, ते पुढच्या बटणावर कळेल.'] },
  { from: 14, to: 19, en: ['yaṇ', 'y, v, r, l', 'Now a whole rule in three words: iko yaṇ aci. “i, u, ṛ, ḷ become y, v, r, l when a vowel follows.” So iti + ādi gives ityādi.'],
    mr: ['यण्', 'य, व, र, ल', 'आता तीन शब्दांत अख्खा नियम: इको यणचि. ‘पुढे स्वर आला, तर इ, उ, ऋ, ऌ यांचे य, व, र, ल होतात.’ म्हणून इति + आदि = इत्यादी!'] },
  { from: 33, to: 38, en: ['jaś', 'j, b, g, ḍ, d', 'The soft sounds without breath. A rule turns the hard ones into these: vāk + īśa gives vāgīśa, “lord of speech”.'],
    mr: ['जश्', 'ज, ब, ग, ड, द', 'हे मृदू ध्वनी. एका नियमाने कठोर ध्वनींचे हे होतात: वाक् + ईश = वागीश, म्हणजे वाणीचा स्वामी.'] },
];

export default function NameForManySounds() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <div className="pratya-sounds" aria-hidden="true">
          {SOUNDS.map((s, i) => (
            <span key={i} className={`pratya-sound${s[2] ? ' is-marker' : ''}${i >= item.from && i < item.to ? (s[2] ? ' is-between' : ' is-in') : i === item.to ? ' is-end' : ''}`}>{s[mr ? 1 : 0]}</span>
          ))}
        </div>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'संस्कृतचे सगळे ध्वनी, चौदा छोट्या गटांत. प्रत्येक गटाच्या शेवटी एक खूण आहे. आता एक छोटे नाव निवडा.' : 'The sounds of Sanskrit in fourteen little groups. After each stands a marker. Now try a short name.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'छोटे नाव निवडा' : 'Choose a short name'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel pratya-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="pratya-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'ही शिवसूत्रे. फिकट अक्षरे म्हणजे नुसत्या खुणा, त्यांना ध्वनी म्हणून मोजायचे नाही.'
          : 'These are the Śiva-sūtras. The pale letters are only markers and do not count as sounds.'}
      </figcaption>
    </figure>
  );
}
