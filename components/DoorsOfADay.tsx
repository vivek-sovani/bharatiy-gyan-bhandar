'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const DOORS: { id: string; at: number; name: Text; icon: string; title: Text; text: Text }[] = [
  { id: 'breath', at: 0.04, name: { en: 'Waking up', mr: 'जाग येताना' }, icon: 'M130 176 C142 158 154 158 164 176 M196 176 C206 194 218 194 230 176 M172 176 H188', title: { en: 'The turn of the breath', mr: 'श्वास वळतो तिथे' }, text: { en: 'The breath has come in and has not yet gone out. For a moment it is neither. Do not hold it. Only notice that it turns.', mr: 'श्वास आत आला, अजून बाहेर गेलेला नाही. क्षणभर तो कुठलाच नसतो. तो रोखून धरू नका. वळतो आहे, एवढेच लक्षात घ्या.' } },
  { id: 'sweet', at: 0.2, name: { en: 'Breakfast', mr: 'न्याहारी' }, icon: 'M140 176 C140 206 220 206 220 176 Z M156 170 A10 10 0 0 1 176 170 M176 170 A10 10 0 0 1 196 170 M166 154 A10 10 0 0 1 186 154', title: { en: 'The first bite', mr: 'पहिला घास' }, text: { en: 'Something sweet is melting on your tongue. Leave the phone alone. Let the pleasure spread until there is only that, and nobody who is eating.', mr: 'जिभेवर गोड काहीतरी विरघळते आहे. फोन बाजूला ठेवा. ती गोडी पसरू द्या, इतकी की फक्त तीच उरेल, खाणारा उरणार नाही.' } },
  { id: 'sneeze', at: 0.36, name: { en: 'A sneeze', mr: 'शिंक' }, icon: 'M180 158 V140 M196 164 L208 152 M202 178 H220 M196 192 L208 204 M180 198 V214 M164 192 L152 204 M158 178 H140 M164 164 L152 152', title: { en: 'Just before “achoo”', mr: 'आऽऽ… आणि च्छी!' }, text: { en: 'Can you think of your bills while you sneeze? Nobody can. At its beginning and its end, says the text, the infinite is very close. The same is true of fright and of running away.', mr: 'शिंकताना कधी विजेच्या बिलाचा विचार करता येतो का? कुणालाच येत नाही. शिंकेच्या सुरुवातीला आणि शेवटी अनंत तत्त्व अगदी जवळ असते, असे ग्रंथ म्हणतो. भीती वाटते आणि आपण पळत सुटतो, तेव्हाही तसेच.' } },
  { id: 'sky', at: 0.5, name: { en: 'Clear sky', mr: 'निरभ्र आकाश' }, icon: 'M138 184 Q150 170 160 182 Q170 170 182 184 M196 160 Q204 150 211 158 Q218 150 226 160', title: { en: 'Look up', mr: 'वर पाहा' }, text: { en: 'Rest your eyes on a sky without a cloud, and do not look for anything there. After a while the mind too has nothing to hold on to.', mr: 'ढग नसलेल्या आकाशाकडे नजर लावा, आणि तिथे काहीही शोधू नका. थोड्या वेळाने मनालाही धरायला काही उरत नाही.' } },
  { id: 'friend', at: 0.68, name: { en: 'An old friend', mr: 'जुना मित्र' }, icon: 'M150 164 A11 11 0 1 0 150.1 164 M210 164 A11 11 0 1 0 210.1 164 M130 214 C132 190 166 190 170 204 M190 204 C194 190 228 190 230 214 M168 202 H192', title: { en: '“You! Here?”', mr: '“अरे, तू इथे?”' }, text: { en: 'You run into someone you have not seen for years. Joy rises before any words do. Stay with the joy itself, says the text, and become one with it.', mr: 'कित्येक वर्षांनी कोणीतरी अचानक भेटते. शब्दांच्या आधी आनंद उसळतो. त्या आनंदापाशीच थांबा, असे ग्रंथ म्हणतो. त्यात मिसळून जा.' } },
  { id: 'song', at: 0.84, name: { en: 'A song', mr: 'एक गाणे' }, icon: 'M160 204 A10 8 0 1 0 160.1 204 M170 196 V146 L212 138 V188 M202 196 A10 8 0 1 0 202.1 196 M170 158 L212 150', title: { en: 'When the song listens', mr: 'गाण्यात हरवताना' }, text: { en: 'At first you hear a song. Then for a moment there is no you and no song, only the hearing. The text counts this as yoga.', mr: 'आधी तुम्ही गाणे ऐकत असता. मग क्षणभर तुम्हीही नसता आणि गाणेही नसते, नुसते ऐकणे असते. या ग्रंथाच्या हिशेबी हाही योगच.' } },
  { id: 'sleep', at: 0.97, name: { en: 'Falling asleep', mr: 'झोप लागताना' }, icon: 'M136 176 C156 198 204 198 224 176 M150 189 L144 199 M170 194 L168 206 M190 194 L192 206 M210 189 L216 199', title: { en: 'On the edge of sleep', mr: 'झोपेच्या उंबऱ्यावर' }, text: { en: 'The outer world has already gone, and sleep has not come. It is a narrow threshold that everybody crosses every night. Try to notice it once.', mr: 'बाहेरचे जग मावळले आहे, आणि झोप अजून आलेली नाही. हा अरुंद उंबरा प्रत्येक जण रोज रात्री ओलांडतो. एकदा तरी तो लक्षात येतो का, पाहा.' } },
];

export default function DoorsOfADay() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = DOORS[selected];
  const angle = Math.PI * (1 - now.at);
  const x = Math.round(180 + 156 * Math.cos(angle));
  const y = Math.round(150 - 120 * Math.sin(angle));
  const night = now.id === 'sleep' || now.id === 'song';

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dina-svg" viewBox="0 0 360 240" aria-hidden="true">
          <path className="dina-path" d="M24 150 A156 120 0 0 1 336 150" />
          {DOORS.map((d) => {
            const a = Math.PI * (1 - d.at);
            return <circle key={d.id} className="dina-stop" cx={Math.round(180 + 156 * Math.cos(a))} cy={Math.round(150 - 120 * Math.sin(a))} r={4} />;
          })}
          {night
            ? <path className="dina-moon" d={`M${x - 4} ${y - 16} A16 16 0 1 1 ${x - 14} ${y + 8} A14 14 0 0 0 ${x - 4} ${y - 16} Z`} />
            : <circle className="dina-sun" cx={x} cy={y} r={15} />}
          <circle className="dina-door" cx={180} cy={178} r={56} />
          <path className="dina-icon" d={now.icon} />
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'दिवसातला क्षण निवडा' : 'Choose a moment of the day'}>
            {DOORS.map((d, i) => (
              <button key={d.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{d.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel dina-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="dina-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'या धारणा ग्रंथातल्या आहेत. त्यांचा दिवसक्रम आणि शब्द मात्र आमचे. रस्त्यावर किंवा गाडी चालवताना हे करू नका.'
          : 'The practices come from the text. Their order through a day and the wording are ours. Please do not try them while driving or crossing a road.'}
      </figcaption>
    </figure>
  );
}
