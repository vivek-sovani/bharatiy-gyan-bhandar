'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Fire', 'moves into the mouth and becomes speech', 'That is why words can warm, and burn.'],
    mr: ['अग्नी', 'वाणी होऊन तोंडात राहायला येतो', 'म्हणूनच शब्द ऊबही देतात, आणि चटकाही!'] },
  { en: ['Wind', 'moves into the nose and becomes breath', 'In and out, a small piece of the great wind.'],
    mr: ['वायू', 'प्राण होऊन नाकात राहायला येतो', 'आत, बाहेर. मोठ्या वाऱ्याचाच एक छोटा तुकडा.'] },
  { en: ['Sun', 'moves into the eyes and becomes sight', 'What shines outside and what sees inside are relatives.'],
    mr: ['सूर्य', 'दृष्टी होऊन डोळ्यांत राहायला येतो', 'बाहेर प्रकाशणारा आणि आत पाहणारा, दोघे एकाच घरातले.'] },
  { en: ['The directions', 'move into the ears and become hearing', 'From all sides, for sound knows no front and no back.'],
    mr: ['दिशा', 'श्रवण होऊन कानांत राहायला येतात', 'सगळ्या बाजूंनी. आवाजाला पुढे-मागे नसते.'] },
  { en: ['Moon', 'moves into the heart and becomes mind', 'It waxes and wanes, just like our moods.'],
    mr: ['चंद्र', 'मन होऊन हृदयात राहायला येतो', 'तो वाढतो, कमी होतो. अगदी आपल्या मनासारखा.'] },
  { en: ['And the self?', '“How could this be without me?”', 'Everybody has moved in, but who is at home? So the self opens the crown of the head and enters by that door.'],
    mr: ['आणि आत्मा?', '‘माझ्याशिवाय हे कसे चालेल?’', 'सगळे राहायला आले, पण घरात मालक कोण? मग आत्मा डोक्याच्या टाळूचे दार उघडून स्वतः आत येतो.'] },
];

export default function WhoMovesIn() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg pahuna-svg" viewBox="0 0 240 230" aria-hidden="true">
          <path className="fg-skin" d="M120 24C164 24 178 60 174 98C170 134 146 156 136 160V176C168 182 190 196 196 226H44C50 196 72 182 104 176V160C94 156 70 134 66 98C62 60 76 24 120 24Z" />
          <path className="fg-line" d="M88 86C94 80 104 80 110 86M130 86C136 80 146 80 152 86M120 90V114L112 118M104 136C112 142 128 142 136 136" />
          {selected === 0 && <path className="fg-red" d="M100 136C112 130 128 130 140 136C130 150 110 150 100 136Z" />}
          {selected === 1 && <path className="fg-redline" d="M114 122C108 140 88 134 74 146M126 122C132 140 152 134 166 146" />}
          {selected === 2 && <path className="fg-red" d="M99 86m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M141 86m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />}
          {selected === 3 && <path className="fg-redline" d="M60 84C48 88 48 108 60 112M46 76C28 86 28 112 46 122M180 84C192 88 192 108 180 112M194 76C212 86 212 112 194 122" />}
          {selected === 4 && <path className="fg-red" d="M134 192A15 15 0 1 0 134 216A12 12 0 1 1 134 192Z" />}
          {selected === 5 && <g><path className="fg-gold" d="M112 24L106 4H134L128 24V40H112Z" /><circle className="fg-gold" cx="120" cy="58" r="9" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'शरीर तयार आहे, पण रिकामे. आता राहायला कोण येणार?' : 'The body is finished, but empty. Who moves in?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पाहुणा निवडा' : 'Choose a guest'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel pahuna-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="pahuna-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'ऐतरेय उपनिषद १.२–३. ग्रंथात आणखी पाहुणे आहेत, जसे केसांसाठी वनस्पती. प्रत्येकाखालची टिप्पणी आमची.'
          : 'After Aitareya Upaniṣad 1.2–3. The text names more guests, such as plants for the hair. The remarks below each are ours.'}
      </figcaption>
    </figure>
  );
}
