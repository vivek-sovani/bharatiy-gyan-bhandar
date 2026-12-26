'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Daytime', '“The sun”', '“By what light does a person live?” asks King Janaka. “By the sun,” says Yājñavalkya. By it we sit, walk, work and come home.'],
    mr: ['दिवस', '‘सूर्य’', '‘माणूस कोणत्या प्रकाशात जगतो?’ राजा जनक विचारतात. ‘सूर्याच्या,’ याज्ञवल्क्य म्हणतात. त्याच्याच प्रकाशात आपण बसतो, चालतो, काम करतो, घरी येतो.'] },
  { en: ['The sun sets', '“Then the moon”', '“And when the sun has set?” The king doesn’t let go.'],
    mr: ['सूर्य मावळला', '‘मग चंद्र’', '‘आणि सूर्य मावळल्यावर?’ राजा एवढ्यावर थांबत नाही, पुढे विचारतोच.'] },
  { en: ['The moon sets', '“Then the fire”', 'A small light, but enough for one room.'],
    mr: ['चंद्रही मावळला', '‘मग अग्नी’', 'छोटासाच उजेड, पण एका खोलीपुरता पुरेसा.'] },
  { en: ['The fire goes out', '“Then the voice”', 'When you can’t see your own hand, somebody calls, and you go towards the voice.'],
    mr: ['अग्नी विझला', '‘मग आवाज’', 'स्वतःचा हातही दिसत नसतो, तेव्हा कोणीतरी हाक मारते, आणि आपण त्या आवाजाच्या दिशेने जातो.'] },
  { en: ['Silence', '“Then the self”', 'No sun, no moon, no fire, no voice. And yet there is a light by which you even see your dreams.'],
    mr: ['सगळे शांत', '‘मग आत्माच’', 'सूर्य नाही, चंद्र नाही, अग्नी नाही, आवाजही नाही. तरी एक प्रकाश असतो, ज्यात तुम्हाला स्वप्नेसुद्धा दिसतात.'] },
];

export default function LightsGoOut() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg deep-svg" viewBox="0 0 280 200" aria-hidden="true">
          <rect className={`deep-sky deep-sky-${selected}`} x="4" y="4" width="272" height="192" rx="8" />
          {selected === 0 && <circle className="deep-sun" cx="214" cy="52" r="24" />}
          {selected === 1 && <path className="deep-light" d="M220 32A24 24 0 1 0 236 72A20 20 0 1 1 220 32Z" />}
          {selected === 2 && <path className="fg-fire" d="M206 170C182 156 190 138 202 124C202 138 212 138 208 112C232 130 238 156 206 170Z" />}
          {selected === 3 && <path className="deep-voice" d="M176 118C184 126 184 138 176 146M190 108C206 122 206 142 190 156M204 98C228 118 228 146 204 166" />}
          <g className={selected === 4 ? 'deep-self' : 'deep-man'} transform="translate(100 176) scale(1.4)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g>
          {selected === 4 && <circle className="deep-halo" cx="100" cy="140" r="62" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एकेक दिवा विझवत जा. शेवटी काय उरते?' : 'Put out one light after another. What is left?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पुढचा दिवा विझवा' : 'Put out the next light'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel deep-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="deep-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'बृहदारण्यक उपनिषद ४.३.२–६. याज्ञवल्क्य आणि राजा जनक यांचा संवाद.'
          : 'After Bṛhadāraṇyaka Upaniṣad 4.3.2–6, a conversation between Yājñavalkya and King Janaka.'}
      </figcaption>
    </figure>
  );
}
