'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['The weak one', 'attacked by someone stronger', 'He counts the steps outside the door.'],
    mr: ['दुबळा', 'बलवानाने घेरलेला', 'दाराबाहेरची पावले मोजत राहतो.'] },
  { en: ['The one without means', 'a task and nothing to do it with', 'He goes over it again and again, and it is never enough.'],
    mr: ['साधने नसलेला', 'काम आहे, पण हातात काही नाही', 'पुन्हा पुन्हा हिशेब करतो. पुरतच नाही.'] },
  { en: ['The one who has lost everything', 'his possessions are gone', 'The hand reaches in the dark for what isn’t there any more.'],
    mr: ['सर्वस्व गमावलेला', 'धन गेलेला', 'अंधारात हात चाचपडतो, जे आता नाहीच, त्यासाठी.'] },
  { en: ['The one in love', 'full of longing', 'Three o’clock at night, and that one face.'],
    mr: ['प्रेमात पडलेला', 'ओढ लागलेला', 'रात्रीचे तीन, आणि डोळ्यांसमोर तोच चेहरा.'] },
  { en: ['The thief', 'for professional reasons', 'He works at night. That was a joke, even two thousand years ago.'],
    mr: ['चोर', 'धंदाच रात्रीचा!', 'तो रात्रीच काम करतो. दोन हजार वर्षांपूर्वीचा हा विनोद.'] },
  { en: ['“And you, king?”', 'Vidura asks', '“Surely none of these has come over you? Or are you coveting what belongs to others?” Dhṛtarāṣṭra knows very well what he means.'],
    mr: ['‘आणि तू, राजा?’', 'विदुर विचारतात', '‘यातले काही तुला झालेले नाही ना? की दुसऱ्याच्या धनाची हाव सुटली आहे?’ धृतराष्ट्राला अर्थ बरोबर कळतो.'] },
];

export default function WhoCannotSleep() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg jaag-svg" viewBox="0 0 280 200" aria-hidden="true">
          <rect className="ommkar-night" x="4" y="4" width="272" height="192" rx="8" /><path className="deep-light" d="M232 22A18 18 0 1 0 244 52A15 15 0 1 1 232 22Z" />
          <path className="fg-wood" d="M40 150H232V160H40ZM46 160H54V180H46ZM218 160H226V180H218ZM36 118H44V160H36Z" /><path className="dori-pale" d="M46 134H76V150H46Z" /><path className="fg-red" d="M84 150C84 128 104 124 130 126C170 122 226 126 226 150Z" /><circle className="fg-skin" cx="72" cy="128" r="13" /><path className="fg-line" d="M70 126h.1M78 126h.1" strokeWidth="4" stroke="#222" />
          <g className="jaag-dream" transform="translate(130 66)">
          {selected === 0 && <path d="M-26 28L-8 -34L10 28ZM18 28L26 2L34 28Z" />}
          {selected === 1 && <path d="M-30 0H30L24 28H-24ZM-30 0C-30 -34 30 -34 30 0H24C24 -26 -24 -26 -24 0Z" />}
          {selected === 2 && <path d="M-34 -14H34V28H-34ZM-34 -20L-24 -44H44L34 -20Z" />}
          {selected === 3 && <path d="M0 28C-46 0 -30 -34 0 -14C30 -34 46 0 0 28Z" />}
          {selected === 4 && <path d="M-34 -12H34V8C22 16 10 14 4 0H-4C-10 14 -22 16 -34 8Z" />}
          {selected === 5 && <path d="M-32 26L-38 -24L-16 -2L0 -34L16 -2L38 -24L32 26Z" />}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'मध्यरात्र. राजा धृतराष्ट्राला झोप नाही. आणखी कोणाला झोप लागत नाही?' : 'Midnight. King Dhṛtarāṣṭra can’t sleep. Who else is awake?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'जागे कोण, ते निवडा' : 'Choose who is awake'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel jaag-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="jaag-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'विदुरनीतीच्या सुरुवातीवरून (महाभारत, उद्योगपर्व). टिपण्या आमच्या.'
          : 'After the opening of the Vidura-nīti (Mahābhārata, Udyoga-parva). The remarks are ours.'}
      </figcaption>
    </figure>
  );
}
