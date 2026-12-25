'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const COMERS: { id: string; stops: boolean; name: Text; title: Text; text: Text; art: ReactNode }[] = [
  { id: 'guest', stops: false, name: { en: 'A guest', mr: 'पाहुणा' }, title: { en: '“You were expected”', mr: '“तुमचीच वाट पाहत होतो”' }, text: { en: 'A fresh drawing says that somebody is up, that all is well, and that you are welcome. In some places no kolam before the door means there is mourning in the house.', mr: 'ताजी रांगोळी सांगते: घर जागे आहे, सगळे ठीक आहे, या. काही ठिकाणी दारात कोलम नसेल, तर घरात दुःख आहे असे समजतात.' }, art: <path className="umbar-figure" d="M0 -58 a11 11 0 1 1 0.1 0 M-15 -34 H15 L19 6 H-19 Z M-9 6 V44 M9 6 V44 M-15 -28 L-26 2 M15 -28 L26 -8 M26 -8 h12 v14 h-12 Z" /> },
  { id: 'lakshmi', stops: false, name: { en: 'Lakṣmī', mr: 'लक्ष्मी' }, title: { en: '“This way, please”', mr: '“या वाटेने आत ये”' }, text: { en: 'She is said to come where it is clean and bright. The lines are her carpet, and the footprints show her the way.', mr: 'जिथे स्वच्छता आणि उजेड असतो तिथे ती येते, असे म्हणतात. रेषा हा तिचा गालिचा, आणि पावले म्हणजे वाट.' }, art: <><path className="umbar-figure" d="M0 -58 a10 10 0 1 1 0.1 0 M-9 -82 L0 -92 L9 -82 M-14 -36 H14 L22 38 H-22 Z M-14 -32 L-28 -52 M14 -32 L28 -52" /><circle className="umbar-gold" cx={-28} cy={-58} r={6} /><circle className="umbar-gold" cx={28} cy={-58} r={6} /></> },
  { id: 'ant', stops: false, name: { en: 'An ant', mr: 'मुंगी' }, title: { en: '“Breakfast is served”', mr: '“नाश्ता तयार आहे”' }, text: { en: 'Provided it is rice flour. With stone powder she goes away hungry. The first meal of the day goes to the smallest guest.', mr: 'पण पीठ तांदळाचे हवे. दगडाची भुकटी असेल तर बिचारी उपाशी जाते. दिवसातले पहिले जेवण सर्वांत छोट्या पाहुण्याला.' }, art: <path className="umbar-figure" d="M-16 34 a8 7 0 1 1 0.1 0 M0 34 a6 5 0 1 1 0.1 0 M18 34 a10 8 0 1 1 0.1 0 M-4 34 l-6 10 M0 34 v10 M5 34 l7 10 M-22 21 l-8 -8 M-18 19 l-4 -9" /> },
  { id: 'envy', stops: true, name: { en: 'The evil eye', mr: 'वाईट नजर' }, title: { en: '“You will have to find the way first”', mr: '“आधी वाट शोध!”' }, text: { en: 'Many believe that a line without a beginning confuses what is evil. It follows the loops round and round and never reaches the door.', mr: 'सुरुवातच सापडत नाही अशी रेघ वाईट नजरेला चकवते, असे अनेक मानतात. ती नजर त्या वळणांतच फिरत राहते, आणि दारापर्यंत पोचतच नाही.' }, art: <><path className="umbar-figure" d="M-34 -10 Q0 -44 34 -10 Q0 24 -34 -10 Z" /><circle className="umbar-pupil" cy={-10} r={9} /></> },
  { id: 'day', stops: false, name: { en: 'The new day', mr: 'नवा दिवस' }, title: { en: '“Let us begin”', mr: '“चला, सुरुवात करूया”' }, text: { en: 'Yesterday’s drawing has been swept away with yesterday’s dust. For a few minutes there is only the hand, the powder and the quiet.', mr: 'कालची रांगोळी कालच्या धुळीबरोबर गेली. काही मिनिटे फक्त हात असतो, भुकटी असते आणि शांतता.' }, art: <><circle className="umbar-gold" cy={-20} r={20} /><path className="umbar-figure" d="M0 -50 V-60 M30 -20 H40 M-30 -20 H-40 M21 -41 L28 -48 M-21 -41 L-28 -48 M21 1 L28 8 M-21 1 L-28 8" /></> },
];

export default function WhoIsAtTheDoor() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = COMERS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg umbar-svg" viewBox="0 0 320 230" aria-hidden="true">
          <rect className="umbar-out" width={176} height={230} />
          <rect className="umbar-in" x={176} width={144} height={230} />
          <path className="umbar-post" d="M170 20 H190 V178 H170 Z M170 20 H310 V34 H170 Z" />
          <path className="umbar-sill" d="M164 178 H196 V190 H164 Z" />
          <path className="umbar-lamp" d="M240 150 H276 Q272 166 258 166 Q244 166 240 150 Z" />
          <path className="umbar-gold" d="M258 122 C266 134 264 144 258 146 C252 144 250 134 258 122 Z" />
          <path className="umbar-line" d="M60 206 q12 -12 24 0 q12 12 24 0 q12 -12 24 0 q12 12 24 0 M60 206 q12 12 24 0 q12 -12 24 0 q12 12 24 0 q12 -12 24 0" />
          <g key={now.id} transform="translate(72 130)">{now.art}</g>
          <path className={`umbar-way${now.stops ? ' is-stopped' : ''}`} d={now.stops ? 'M118 110 C150 84 156 140 130 138 C108 136 118 96 146 104' : 'M118 118 H222 M212 108 L224 118 L212 128'} />
          <text className="umbar-label" x={14} y={20}>{mr ? 'बाहेर' : 'outside'}</text>
          <text className="umbar-label" x={306} y={54} textAnchor="end">{mr ? 'आत' : 'inside'}</text>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'दारात कोण आले आहे? रांगोळी प्रत्येकाला वेगळे सांगते.' : 'Who is at the door? The rangoli tells each of them something different.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'येणारा निवडा' : 'Choose who comes'}>
            {COMERS.map((c, i) => (
              <button key={c.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{c.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel umbar-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="umbar-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr ? 'रांगोळीचे बोलणे आम्ही शब्दांत मांडले आहे. समजुती मात्र लोकांच्याच.' : 'We have put the rangoli’s speech into words. The beliefs are those of the people.'}
      </figcaption>
    </figure>
  );
}
