'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { add: 'M70 122H94V150H70ZM174 122H198V150H174ZM60 122L70 112M208 122L198 112M56 136H64M204 136H212', en: ['Rammohan', 'He opens the windows', 'Let in light and air from everywhere! But when asked what holds up the house, he brings out the Upaniṣads.'],
    mr: ['राममोहन', 'खिडक्या उघडतात', 'सगळीकडून प्रकाश आणि वारा येऊ द्या! पण घर कशावर उभे आहे, असे विचारले, की ते उपनिषदे काढून दाखवतात.'] },
  { add: 'M122 178V146H146V178M134 190V214M124 204L134 214L144 204M20 206H100M168 206H250', en: ['Vivekananda', 'He throws open the front door', 'He goes out into the world, talks of the house, and invites everyone in. At home he says: first feed the hungry at the door.'],
    mr: ['विवेकानंद', 'पुढचे दार सताड उघडतात', 'बाहेर जगात जाऊन घराबद्दल सांगतात, आणि सगळ्यांना आत बोलावतात. घरच्यांना म्हणतात: आधी दाराशी आलेल्या उपाशी माणसाला जेवू घाला.'] },
  { add: 'M94 62V30H174V62M106 30V14H162V30M116 62V44H130V62M138 62V44H152V62', en: ['Aurobindo', 'He builds another storey', 'The house isn’t finished, he says. Human beings are not the last floor either.'],
    mr: ['अरविंद', 'आणखी एक मजला चढवतात', 'घर अजून पुरे झालेले नाही, असे ते म्हणतात. माणूस हासुद्धा शेवटचा मजला नाही.'] },
  { add: 'M232 178V120M232 140C210 138 206 112 222 104C222 86 246 84 248 102C264 110 258 138 232 140M22 178V146M22 156C8 154 8 138 20 132C34 136 36 154 22 156', en: ['Tagore', 'He carries the lessons into the garden', 'Why sit inside four walls? Under the trees one can learn, sing and paint. And the garden gate stays open to the world.'],
    mr: ['टागोर', 'शाळा बागेत नेतात', 'चार भिंतींत कशाला बसायचे? झाडाखाली शिकता येते, गाता येते, चित्रे काढता येतात. आणि बागेचे फाटक जगासाठी उघडे.'] },
  { add: 'M122 146H146V178H122ZM226 160A16 16 0 1 0 226.1 160M226 160V192M210 176H242M196 192H250M30 178L44 140M24 192L36 174L42 192Z', en: ['Gandhi', 'He picks up the broom', 'He cleans the latrine himself and sits down in the courtyard with a spinning wheel. Whoever wants to change the house begins with their own hands.'],
    mr: ['गांधी', 'झाडू हातात घेतात', 'संडास स्वतः साफ करतात, आणि अंगणात चरखा घेऊन बसतात. घर बदलायचे, तर सुरुवात स्वतःच्या हातांपासून.'] },
  { add: 'M40 192H228V206H40ZM64 192V206M94 192V206M124 192V206M154 192V206M184 192V206M212 192V206', en: ['Ambedkar', 'He asks who was never let in', 'What use is a coat of paint if the foundation is unequal? He lays a new one: the Constitution. In the end he moves out, to the Buddha.'],
    mr: ['आंबेडकर', 'विचारतात: आत कोणाला येऊ दिले नाही?', 'पायाच असमान असेल, तर रंग लावून काय उपयोग? ते नवा पाया घालतात: संविधान. आणि शेवटी हे घर सोडून बुद्धांकडे जातात.'] },
  { add: 'M232 44A14 14 0 1 0 232.1 44M232 20V12M260 58H268M212 38L206 32M252 38L258 32M224 192L240 176M240 150A6 6 0 1 0 240.1 150M240 162V178L250 192M230 170H250', en: ['Krishnamurti', 'He walks outside', 'Leave the house, he says, this one and every other. Look at the sky without asking what it is called.'],
    mr: ['कृष्णमूर्ती', 'बाहेर पडतात', 'घर सोडा, हेही आणि दुसरे कोणतेही, असे ते म्हणतात. आकाशाकडे पाहा, पण त्याचे नाव विचारू नका.'] },
];

export default function OldHouse() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg waada-svg" viewBox="0 0 270 220" aria-hidden="true">
          <path className="waada-house" d="M50 178V92H218V178ZM36 92L62 62H206L232 92ZM46 178H222V192H46Z" />
          <path className="waada-plain" d="M72 122H92V150H72ZM176 122H196V150H176ZM122 178V132H146V178" />
          <path key={selected} className="waada-add" d={item.add} />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक जुना वाडा. जिव्हाळ्याचा, पण भेगा पडलेला. प्रत्येक जण त्याचे काय करतो?' : 'An old house, much loved and full of cracks. What does each of them do with it?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'व्यक्ती निवडा' : 'Choose a person'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel waada-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="waada-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'हा वाडा म्हणजे वारशाने मिळालेल्या परंपरेचे आम्ही योजलेले चित्र. लाल रंगात प्रत्येकाचे काम.'
          : 'The house is our image for the tradition they inherited. What is red is what each one does.'}
      </figcaption>
    </figure>
  );
}
