'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { a: 0, b: 0, en: ['1. The well', 'A frog who knows everything', 'He was born in the well and has never left it. Every morning he cleans it of worms, and grows a little fat. This is the world.'],
    mr: ['१. विहीर', 'सगळे माहीत असलेला बेडूक', 'तो विहिरीतच जन्मला, आणि कधीच बाहेर पडला नाही. रोज सकाळी किडे खाऊन विहीर साफ करतो, आणि थोडा गुबगुबीतही झाला आहे. हेच त्याचे जग.'] },
  { a: 0, b: 1, en: ['2. A visitor', '“Where are you from?”', 'Another frog falls in. “From the sea.” – “The sea? How big is that? As big as my well?”'],
    mr: ['२. पाहुणा', '‘तू कुठला?’', 'दुसरा बेडूक आत पडतो. ‘समुद्रातला.’ ‘समुद्र? तो केवढा असतो? माझ्या विहिरीएवढा?’'] },
  { a: 1, b: 1, en: ['3. The leap', '“Is it as big as this?”', 'He jumps from one side to the other. The sea frog only says: “My friend, how can you compare the sea with your little well?”'],
    mr: ['३. उडी', '‘एवढा असतो का?’', 'तो एका काठावरून दुसऱ्या काठावर उडी मारतो. समुद्रातला बेडूक एवढेच म्हणतो: ‘अरे मित्रा, समुद्राची विहिरीशी तुलना कशी करायची?’'] },
  { a: 0, b: -1, en: ['4. “Liar!”', 'Nothing can be bigger than my well', '“Nothing can be bigger than this! This fellow is a liar, so turn him out!”'],
    mr: ['४. ‘खोटारडा!’', 'माझ्या विहिरीहून मोठे काही नसतेच', '‘याहून मोठे काही असूच शकत नाही! हा खोटारडा आहे, हाकला याला!’'] },
  { a: 2, b: 2, en: ['5. And we?', 'Each in their own little well', 'I, a Hindu, sit in mine and think it is the whole world, said Vivekananda. The Christian does so in his, the Muslim in his.'],
    mr: ['५. आणि आपण?', 'प्रत्येक जण आपल्या विहिरीत', 'विवेकानंद म्हणाले: मी हिंदू, माझ्या विहिरीत बसून तिलाच जग समजतो. ख्रिश्चन त्याच्या विहिरीत, मुसलमान त्याच्या.'] },
];
const FROG = 'M-16 8C-18 -4 -10 -12 -8 -12A5 5 0 0 1 0 -11A5 5 0 0 1 8 -12C10 -12 18 -4 16 8C20 8 22 12 20 14H8L4 10H-4L-8 14H-20C-22 12 -20 8 -16 8Z';

export default function FrogInTheWell() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg beduk-svg" viewBox="0 0 280 210" aria-hidden="true">
          {item.a === 2 ? (
            <g>
              <path className="beduk-water" d="M0 70C40 60 70 80 110 70S190 60 226 70S270 78 280 70V210H0Z" />
              {[50, 140, 230].map((x) => (
                <g key={x} transform={`translate(${x} 130)`}>
                  <path className="beduk-stone" d="M-34 -30H-26V40H26V-30H34V48H-34Z" />
                  <path className="beduk-frog" d={FROG} transform="translate(0 26) scale(.9)" />
                </g>
              ))}
            </g>
          ) : (
            <g>
              <path className="beduk-ground" d="M0 46H62V196H218V46H280V210H0Z" />
              <path className="beduk-stone" d="M54 30H70V188H210V30H226V200H54Z" />
              <path className="beduk-water" d="M70 156H210V188H70Z" />
              {item.a === 1 && <path className="beduk-leap" d="M94 140C110 70 170 70 186 132" />}
              <path className="beduk-frog" d={FROG} transform={item.a === 1 ? 'translate(140 86) rotate(-6)' : 'translate(104 148)'} />
              {item.b === 1 && <path className="beduk-frog is-guest" d={FROG} transform={item.a === 1 ? 'translate(100 148)' : 'translate(176 148)'} />}
              {item.b === -1 && <path className="beduk-frog is-guest" d={FROG} transform="translate(250 32)" />}
            </g>
          )}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'शिकागोत त्यांनी सांगितलेली गोष्ट. जग केवढे आहे?' : 'A story he told in Chicago. How big is the world?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रसंग निवडा' : 'Choose a scene'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel beduk-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="beduk-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? '१५ सप्टेंबर १८९३ च्या ‘आपले मतभेद का होतात’ या भाषणावरून.'
          : 'Retold after the talk “Why We Disagree”, 15 September 1893.'}
      </figcaption>
    </figure>
  );
}
