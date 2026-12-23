'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { solid: 1, ghost: 0, veil: 0, en: ['1. It is', 'In one way it is', 'As a pot, made of clay, here in the kitchen, today: it exists.'],
    mr: ['१. आहे', 'एका अर्थी आहे', 'घट म्हणून, मातीचा, स्वयंपाकघरात, आज: तो आहे.'] },
  { solid: 0, ghost: 1, veil: 0, en: ['2. It is not', 'In one way it is not', 'As a jug of gold, in the garden, or as it was last year: such a pot there is not.'],
    mr: ['२. नाही', 'एका अर्थी नाही', 'सोन्याचा, अंगणातला, किंवा गेल्या वर्षीचा घट म्हणाल, तर तो नाही.'] },
  { solid: 1, ghost: 1, veil: 0, en: ['3. It is and is not', 'First one, then the other', 'Say both, but one after the other, and say from which side you are looking.'],
    mr: ['३. आहे आणि नाही', 'आधी एक, मग दुसरे', 'दोन्ही म्हणा, पण एकामागून एक. आणि कोणत्या बाजूने पाहता, तेही सांगा.'] },
  { solid: 0, ghost: 0, veil: 1, en: ['4. It can’t be said', 'Both at the same moment', 'Try to say “is” and “is not” in a single word! Language gives up here.'],
    mr: ['४. सांगता येत नाही', 'दोन्ही एकाच क्षणी', '‘आहे’ आणि ‘नाही’ एकाच शब्दात म्हणून पाहा! इथे भाषाच हात टेकते.'] },
  { solid: 1, ghost: 0, veil: 1, en: ['5. It is, and can’t be said', 'One plus four', 'It exists here and now. And the whole of it does not fit into a word.'],
    mr: ['५. आहे, पण सांगता येत नाही', 'पहिले अधिक चौथे', 'इथे, आत्ता तो आहे. पण तो पुरता शब्दात मावत नाही.'] },
  { solid: 0, ghost: 1, veil: 1, en: ['6. It is not, and can’t be said', 'Two plus four', 'It is not what you had in mind. And here too words run out.'],
    mr: ['६. नाही, आणि सांगता येत नाही', 'दुसरे अधिक चौथे', 'तुमच्या मनातला तो घट नाही. आणि इथेही शब्द संपतात.'] },
  { solid: 1, ghost: 1, veil: 1, en: ['7. All together', 'One, two and four', 'It is, it is not, and it can’t be said. More combinations are not possible: seven it is.'],
    mr: ['७. सगळे मिळून', 'पहिले, दुसरे आणि चौथे', 'आहे, नाही, आणि सांगता येत नाही. याहून जास्त जोड्या होतच नाहीत. म्हणून सात.'] },
];
const POT = 'M-24 -46H24M-19 -46C-19 -34 -14 -32 -22 -24C-46 -8 -44 40 0 42C44 40 46 -8 22 -24C14 -32 19 -34 19 -46';

export default function SevenPerhaps() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg syat-svg" viewBox="0 0 260 180" aria-hidden="true">
          <path className="syat-shelf" d="M20 138H240" />
          <g transform="translate(130 95)" key={selected}>
            {item.solid === 1 && <path className="syat-pot" d={POT} transform={item.ghost ? 'translate(-46 0)' : undefined} />}
            {item.ghost === 1 && <path className="syat-ghost" d={POT} transform={item.solid ? 'translate(46 0)' : undefined} />}
            {item.veil === 1 && (
              <g>
                <ellipse className="syat-cloud" cx="0" cy="0" rx={item.solid && item.ghost ? 100 : 60} ry="44" />
                {!item.solid && !item.ghost && <text className="syat-q" y="14">?</text>}
              </g>
            )}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'घट आहे का? जैन विचारवंत सात वेळा उत्तर देतो. आणि प्रत्येक वेळी सुरुवात ‘स्यात्’ने: म्हणजे ‘एका अर्थी’.' : 'Is there a pot? A Jain thinker answers seven times, and each time begins with syāt: “in one way”.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'उत्तर निवडा' : 'Choose an answer'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel syat-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="syat-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'या सात विधानांना ‘सप्तभंगी’ म्हणतात. ‘स्यात्’चे भाषांतर अनेकदा ‘कदाचित’ असे करतात, पण इथे शंका नाही.'
          : 'The seven statements are called saptabhaṅgī. Syāt is often translated as “perhaps”, but no doubt is meant.'}
      </figcaption>
    </figure>
  );
}
