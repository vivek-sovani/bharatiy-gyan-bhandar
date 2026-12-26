'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. Friends', '“Have some jamun”', 'The monkey sits on his tree and throws down sweet fruit. The crocodile takes some home for his wife.'],
    mr: ['१. मैत्री', '‘घे, जांभळे खा’', 'माकड झाडावरून गोड जांभळे टाकते. मगर ती बायकोसाठी घरी नेतो.'] },
  { en: ['2. The wish', '“His heart must be even sweeter”', 'Someone who eats such fruit every day … The wife won’t let go of the idea.'],
    mr: ['२. हट्ट', '‘त्याचे काळीज किती गोड असेल!’', 'रोज एवढी गोड फळे खाणारा … बायको हट्टच धरते.'] },
  { en: ['3. On his back', '“Come and visit us!”', 'In the middle of the river the crocodile tells him the truth. He has a bad conscience.'],
    mr: ['३. पाठीवर', '‘चल, आमच्या घरी!’', 'नदीच्या मध्यावर मगर खरे सांगतो. त्यालाही वाईट वाटत असते.'] },
  { en: ['4. A cool head', '“Oh! I left it on the tree”', '“Why didn’t you say so? We monkeys keep our hearts up there. Quick, let’s go back!”'],
    mr: ['४. शांत डोके', '‘अरेरे! काळीज झाडावरच राहिले’', '‘आधी सांगायचे ना! आम्ही माकडे काळीज झाडावरच ठेवतो. चल लवकर, घेऊन येऊ!’'] },
  { en: ['5. One jump', '“Whoever has two hearts?”', 'The monkey is back on his tree. The friendship is gone. Keeping your wits in trouble gets you across, says the text. Losing what you have gained is the title of this book.'],
    mr: ['५. एक उडी', '‘दोन काळजे कोणाला असतात का?’', 'माकड झाडावर परत. मैत्री मात्र गेली. संकटात ज्याची बुद्धी जागी, तो पार होतो. आणि हातचे गमावणे, हेच तर या तंत्राचे नाव.'] },
];

export default function MonkeyAndCrocodile() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg maakad-svg" viewBox="0 0 300 200" aria-hidden="true">
          <path className="fg-water" d="M4 140H296V196H4Z" /><path className="fg-wood" d="M22 142C30 100 24 70 34 44H48C46 80 52 110 58 142ZM44 66C70 62 92 60 108 70V77C90 70 70 72 46 76Z" /><path className="fg-leaf" d="M20 48C-4 30 26 2 50 14C76 -2 112 18 102 44C84 60 40 62 20 48Z" />
          {[[70, 58], [84, 52], [96, 56]].map(([x, y]) => <circle key={x} className="maakad-jamun" cx={x} cy={y} r="5" />)}
          <g transform={`translate(${[150, 210, 190, 170, 110][selected]} 150)`}><path className="maakad-croc" d="M-54 8C-40 -12 0 -14 30 -8L78 -2L80 6L34 10C0 18 -34 14 -54 8Z" /><circle className="prani-eye" cx="30" cy="-6" r="3" /><path className="fg-line" d="M36 4L74 3" strokeWidth="1.6" /></g>
          <g transform={`translate(${[86, 86, 178, 158, 86][selected]} ${selected === 2 || selected === 3 ? 140 : 66})`} className="maakad-body"><circle cy="-34" r="11" /><circle cx="-11" cy="-36" r="4" /><circle cx="11" cy="-36" r="4" /><path d="M-13 0C-15 -22 -8 -25 0 -25S15 -22 13 0Z" /></g>
          {selected === 1 && <path className="fg-red" d="M224 100C196 82 206 58 224 72C242 58 252 82 224 100Z" />}
          {selected === 3 && <path className="fg-red" d="M66 46C48 34 54 18 66 28C78 18 84 34 66 46Z" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक मित्र, एक नदी, आणि जागेवर नसलेले काळीज.' : 'A friend, a river, and a heart that isn’t there.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'गोष्ट पुढे न्या' : 'Follow the story'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel maakad-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="maakad-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'पंचतंत्राच्या चौथ्या तंत्राची चौकटकथा, ‘लब्धप्रणाश’, म्हणजे हातचे गमावणे.'
          : 'After the frame story of book 4 of the Pañcatantra, “Losing what one has gained”.'}
      </figcaption>
    </figure>
  );
}
