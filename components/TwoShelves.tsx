'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { x: 44, y: 28, en: ['Ṛgveda', 'Upper shelf: heard', 'Nobody signs these hymns as author. The ṛṣis saw or heard them, says the tradition. So nobody may change a syllable.'],
    mr: ['ऋग्वेद', 'वरचा कप्पा: ऐकलेले ग्रंथ (श्रुती)', 'या सूक्तांखाली लेखक म्हणून कोणाची सही नाही. ऋषींना ती दिसली, ऐकू आली, असे परंपरा मानते. म्हणून एक अक्षरही बदलायचे नाही.'] },
  { x: 96, y: 28, en: ['Kaṭha Upaniṣad', 'Upper shelf: heard', 'A boy talks with Death. It reads like a story, but it belongs to the Veda, and so it stands up here.'],
    mr: ['कठोपनिषद', 'वरचा कप्पा: ऐकलेले ग्रंथ (श्रुती)', 'एक मुलगा यमाशी बोलतो. वाटते गोष्टीसारखे, पण कठोपनिषद हा वेदाचा भाग आहे. म्हणून त्याची जागा वरच्या कप्प्यात आहे.'] },
  { x: 96, y: 118, en: ['Manusmṛti', 'Lower shelf: remembered', 'A book of rules, linked with the name of Manu. Rules belong to their time. Later authors said other things, and people challenged it.'],
    mr: ['मनुस्मृती', 'खालचा कप्पा: आठवणीतून सांगितलेले ग्रंथ (स्मृती)', 'मनूंच्या नावाने ओळखला जाणारा नियमांचा ग्रंथ. नियम त्या त्या काळाचे असतात. पुढच्या लेखकांनी वेगळे सांगितले, आणि लोकांनी त्याला विरोधही केला.'] },
  { x: 148, y: 118, en: ['Rāmāyaṇa', 'Lower shelf: remembered', 'Vālmīki’s poem was told anew in every language. Nobody minded: this shelf is meant for retelling.'],
    mr: ['रामायण', 'खालचा कप्पा: आठवणीतून सांगितलेले ग्रंथ (स्मृती)', 'वाल्मीकींची ही कथा प्रत्येक भाषेत नव्याने सांगितली गेली. त्याला कोणाची हरकत नव्हती. खालच्या कप्प्यातले ग्रंथ पुन्हा पुन्हा नव्याने सांगण्यासाठीच असतात.'] },
  { x: 200, y: 64, en: ['Bhagavad-gītā', 'Lower shelf, but with one hand on the upper', 'It is part of the Mahābhārata, so it is smṛti. Yet each chapter calls itself an Upaniṣad, and people honour it like one.'],
    mr: ['भगवद्गीता', 'खालच्या कप्प्यात, पण मान वरच्या कप्प्याचा', 'ती महाभारतात आहे, म्हणजे स्मृती. पण प्रत्येक अध्याय स्वतःला उपनिषद म्हणवतो, आणि लोकही तिला तसाच मान देतात.'] },
];

export default function TwoShelves() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg phali-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-wood" d="M20 82H260V92H20ZM20 172H260V182H20Z" />
          {[0, 1, 2, 3].map((i) => <rect key={i} className="fg-paper" x={44 + i * 52} y={28} width="34" height="54" />)}
          {[0, 1, 2, 3].map((i) => <rect key={i} className="fg-paper" x={44 + i * 52} y={118} width="34" height="54" />)}
          <rect className="fg-gold" x={item.x} y={item.y} width="34" height="54" />
          <path className="fg-line" d={`M${item.x + 8} ${item.y + 14}h18M${item.x + 8} ${item.y + 22}h18`} />
          <text className="fg-txt" x="104" y="20">{mr ? 'ऐकलेले · श्रुती' : 'Heard · śruti'}</text>
          <text className="fg-txt" x="104" y="110">{mr ? 'आठवलेले · स्मृती' : 'Remembered · smṛti'}</text>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'या कपाटाला दोन कप्पे आहेत. कोणता ग्रंथ कोणत्या कप्प्यात ठेवाल?' : 'Two shelves. Where does each book belong?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'ग्रंथ निवडा' : 'Choose a book'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel phali-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="phali-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'कपाटाचे हे चित्र आम्ही कल्पिले आहे. श्रुती आणि स्मृती ही वर्गवारी मात्र परंपरेनेच केलेली आहे.'
          : 'The shelves are our picture. The sorting is the tradition’s own.'}
      </figcaption>
    </figure>
  );
}
