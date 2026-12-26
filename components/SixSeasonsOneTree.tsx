'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Vasanta', 'Spring · Caitra, Vaiśākha', 'Everything blossoms, and noses run. The old rule: light, dry, a little bitter. Neem leaves on Guḍhī Pāḍvā fit in well.'],
    mr: ['वसंत', 'चैत्र, वैशाख', 'सगळे फुलते, आणि नाकही वाहते. जुना नियम: हलके, कोरडे, थोडे कडू. गुढीपाडव्याला कडुनिंब खातात, ते या नियमाला धरूनच आहे.'] },
  { en: ['Grīṣma', 'Summer · Jyeṣṭha, Āṣāḍha', 'The sun takes away strength. Sweet, cool, liquid things, little exercise, and even a midday nap is allowed.'],
    mr: ['ग्रीष्म', 'ज्येष्ठ, आषाढ', 'सूर्य ताकद ओढून घेतो. गोड, गार, पातळ खा, व्यायाम कमी, आणि दुपारची झोपही चालते.'] },
  { en: ['Varṣā', 'Rains · Śrāvaṇa, Bhādrapada', 'Digestion is at its weakest. Boiled water, old grain, sour and warm food. And many fasting days, as it happens.'],
    mr: ['वर्षा', 'श्रावण, भाद्रपद', 'पचन सर्वांत मंद. उकळलेले पाणी, जुने धान्य, गरम आणि थोडे आंबट. आणि उपवासही याच दिवसांत जास्त!'] },
  { en: ['Śarad', 'Autumn · Āśvina, Kārttika', 'The sky is clear, and the sun suddenly burns again. Bitter and sweet. And the moonlight is considered healing.'],
    mr: ['शरद', 'आश्विन, कार्तिक', 'आभाळ मोकळे, आणि ऊन अचानक पुन्हा चटके देते. कडू आणि गोड खा. चांदणेही हितकर मानले आहे.'] },
  { en: ['Hemanta', 'Early winter · Mārgaśīrṣa, Pauṣa', 'Now the fire burns best. Eat well, says the text, or it will burn you: milk, sesame, new rice.'],
    mr: ['हेमंत', 'मार्गशीर्ष, पौष', 'आता अग्नी सर्वांत प्रखर. भरपूर खा, नाहीतर तो तुम्हालाच जाळेल, असे ग्रंथ सांगतो: दूध, तीळ, नवा तांदूळ.'] },
  { en: ['Śiśira', 'Late winter · Māgha, Phālguna', 'Like Hemanta, only drier and harsher. Tiḷgūḷ, fire and warm clothes.'],
    mr: ['शिशिर', 'माघ, फाल्गुन', 'हेमंतासारखाच, पण जास्त कोरडा आणि बोचरा. तिळगूळ, शेकोटी आणि उबदार कपडे.'] },
];

export default function SixSeasonsOneTree() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg rutu-svg" viewBox="0 0 240 200" aria-hidden="true">
          <rect className={`rutu-sky rutu-s${selected}`} x="4" y="4" width="232" height="180" rx="12" /><path className="fg-line" d="M4 184H236" />
          <path className="fg-wood" d="M110 184C116 150 114 130 112 104L120 98L128 104C126 130 126 150 132 184Z" /><path className="rutu-branch" d="M119 124L82 86M120 116L160 78M120 106L118 58M96 100L76 104M144 94L168 98" />
          {selected < 5 && <g className={`rutu-l${selected}`}><circle cx="82" cy="84" r="27" /><circle cx="118" cy="60" r="32" /><circle cx="158" cy="80" r="28" /><circle cx="122" cy="90" r="26" /></g>}
          {selected === 0 && <g className="rutu-bloom">{[[70, 76], [92, 92], [108, 48], [130, 62], [152, 70], [168, 88], [118, 88]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" />)}</g>}
          {selected === 1 && <g><circle className="fg-gold" cx="204" cy="36" r="18" /><path className="fg-line" d="M204 60V68M180 36H172M186 54L180 60" /></g>}
          {selected === 2 && <path className="rutu-rain" d="M20 20L12 44M48 14L36 50M200 16L188 52M226 22L216 52M30 80L20 110M212 82L202 112M44 130L36 154M206 134L198 158" />}
          {selected === 3 && <circle className="fg-paper" cx="204" cy="36" r="17" />}
          {selected === 4 && <path className="rutu-crop" d="M20 184L26 150M36 184L34 144M52 184L56 152M184 184L188 148M202 184L200 144M220 184L224 152" />}
          {selected === 5 && <g><path className="fg-fire" d="M34 180C18 162 34 156 32 138C46 150 56 164 44 180Z" /><path className="fg-line" d="M18 184L56 174M20 174L58 184" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक झाड, सहा भारतीय ऋतू.' : 'One tree through six Indian seasons.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'ऋतू निवडा' : 'Choose a season'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel rutu-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="rutu-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'चरक, सूत्रस्थान ६ नुसार. सणांचे उल्लेख आमचे.'
          : 'After Caraka, Sūtra-sthāna 6. The festivals are our additions.'}
      </figcaption>
    </figure>
  );
}
