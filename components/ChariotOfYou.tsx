'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['The horses', 'The senses', 'Strong and curious. One wants to go left, where something smells good, the other to the right.'],
    mr: ['घोडे', 'इंद्रिये', 'तगडे आणि उत्सुक. डावीकडून छान वास आला, की एक तिकडे ओढतो, दुसरा उजवीकडे.'] },
  { en: ['The road', 'What the senses want', 'Sounds, colours, tastes. There is nothing wrong with the road. The horses need one.'],
    mr: ['रस्ता', 'विषय', 'आवाज, रंग, चवी. रस्त्यात वाईट काही नाही. घोड्यांना तो लागतोच.'] },
  { en: ['The reins', 'The mind', 'It connects the driver with the horses. If it hangs loose, the driver can shout as much as he likes.'],
    mr: ['लगाम', 'मन', 'सारथी आणि घोडे यांना जोडणारा दुवा. तो सैल सुटला, तर सारथ्याने कितीही ओरडावे!'] },
  { en: ['The driver', 'Understanding, buddhi', 'He knows the way, if he is awake. If he falls asleep, the horses decide.'],
    mr: ['सारथी', 'बुद्धी', 'जागा असेल, तर वाट त्याला ठाऊक असते. त्याला डुलकी लागली, की घोडे ठरवतात.'] },
  { en: ['The chariot', 'The body', 'Take care of it, or you won’t get far. But you aren’t the chariot.'],
    mr: ['रथ', 'शरीर', 'त्याची काळजी घ्या, नाहीतर लांब जाता येणार नाही. पण तुम्ही म्हणजे रथ नाही.'] },
  { en: ['The one who rides', 'The self, ātman', 'He is so quiet that one forgets him. The journey is for his sake.'],
    mr: ['रथात बसलेला', 'आत्मा', 'तो इतका शांत असतो, की त्याचा विसरच पडतो. प्रवास मात्र त्याच्यासाठीच चालला आहे.'] },
];

export default function ChariotOfYou() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg rath-svg" viewBox="0 0 320 190" aria-hidden="true">
          <path className={selected === 1 ? 'fg-gold' : 'fg-dim'} d="M4 166H316V178H4Z" />
          <path className={selected === 4 ? 'fg-red' : 'fg-wood'} d="M30 92H128V124H30ZM30 92L20 40H28L40 92ZM128 112H196V118H128Z" />
          <path className={selected === 4 ? 'fg-redline' : 'fg-line'} d="M76 140m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0M76 114V166M50 140H102M58 122L94 158M94 122L58 158" />
          <g className={selected === 5 ? 'fg-red' : 'fg-ink'}><circle cx="56" cy="52" r="9" /><path d="M42 92C42 70 48 64 56 64S70 70 70 92Z" /></g>
          <g className={selected === 3 ? 'fg-red' : 'fg-ink'}><circle cx="106" cy="46" r="9" /><path d="M92 92C92 66 98 58 106 58S120 66 120 92ZM112 66L136 78L134 84L110 74Z" /></g>
          <path className={selected === 2 ? 'fg-redline' : 'fg-line'} d="M134 81C170 92 220 74 262 66M134 81C180 104 240 88 278 80" />
          <g className={selected === 0 ? 'fg-red' : 'fg-ink'}><path d="M196 100C214 90 236 96 248 90L262 58L272 52L290 66L286 76L270 74L262 104L266 164H258L250 122H214L206 164H198L200 122C194 116 192 106 196 100Z" /><path d="M196 102C186 110 186 124 190 134C180 122 182 104 196 98Z" /></g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'हा रथ तुमचाच आहे. एकेक भाग दाबून पाहा!' : 'Your own chariot. Tap a part!'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'भाग निवडा' : 'Choose a part'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel rath-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="rath-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'कठोपनिषद १.३.३–९. ग्रंथात घोडे अनेक आहेत, आम्ही एकच काढला आहे.'
          : 'After Kaṭha Upaniṣad 1.3.3–9. In the text the horses are many. We have drawn one.'}
      </figcaption>
    </figure>
  );
}
