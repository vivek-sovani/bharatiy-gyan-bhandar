'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Minister → queen', 'From one step to the whole board', 'The king’s adviser could go just one square diagonally. In Valencia, around 1475, it became the queen and could go anywhere.'],
    mr: ['मंत्री → वजीर', 'एका पावलापासून अख्ख्या पटापर्यंत', 'राजाचा मंत्री तिरका फक्त एक घर जाई. १४७५ च्या सुमारास स्पेनमध्ये तो ‘राणी’ झाला, आणि हवा तिथे जाऊ लागला.'] },
  { en: ['Elephant → bishop', 'A jump of two squares', 'In the old Persian and Arab game it jumped exactly two diagonally. How it moved in India isn’t certain.'],
    mr: ['हत्ती → उंट', 'दोन घरांची उडी', 'जुन्या फारसी-अरबी खेळात तो तिरका बरोबर दोन घरे उडी मारी. भारतात कसा चाले, हे नक्की माहीत नाही. आज आपण त्याला उंट म्हणतो!'] },
  { en: ['Horse → knight', 'Nothing has changed', 'Two and one, over everybody’s heads. The oldest move still played.'],
    mr: ['घोडा → घोडा', 'काहीच बदलले नाही', 'अडीच घरे, सगळ्यांच्या डोक्यावरून. दीड हजार वर्षे तीच चाल.'] },
  { en: ['Chariot → rook', 'Straight on', 'Rukh is Persian for it. In the west a tower was made of it.'],
    mr: ['रथ → हत्ती', 'सरळ धाव', 'फारसीत रुख. युरोपात त्याचा बुरूज झाला. आणि आपण त्याला हत्ती म्हणतो!'] },
  { en: ['Foot soldier → pawn', 'One step forward', 'It never goes back. Only the double first step came later, in Europe.'],
    mr: ['पायदळ → प्यादे', 'एक पाऊल पुढे', 'मागे कधीच नाही. पहिल्याच चालीत दोन घरे जाणे नंतर युरोपात आले.'] },
];

export default function SamePieceThenAndNow() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;
  const x = 3;
  const y = 4;
  const slide = (dx: number, dy: number) => (dx === 0 || dy === 0 ? 'r' : Math.abs(dx) === Math.abs(dy) ? 'b' : '');
  const then = (dx: number, dy: number) => {
    const [a, b] = [Math.abs(dx), Math.abs(dy)];
    return [a === 1 && b === 1, a === 2 && b === 2, a + b === 3 && a > 0 && b > 0, a === 0 || b === 0, dx === 0 && dy === -1][selected];
  };
  const now = (dx: number, dy: number) => [slide(dx, dy) !== '', slide(dx, dy) === 'b', then(dx, dy), then(dx, dy), then(dx, dy)][selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg patavar-svg" viewBox="0 0 256 256" aria-hidden="true">
          <path className="patavar-board" d="M8 8H248V248H8Z" />
          {Array.from({ length: 64 }).map((_, i) => {
                      const [dx, dy] = [(i % 8) - x, Math.floor(i / 8) - y];
                      if (!dx && !dy) return null;
                      const kind = then(dx, dy) ? 'patavar-then' : now(dx, dy) ? 'patavar-now' : '';
                      return kind ? <rect key={i} className={kind} x={8 + (i % 8) * 30} y={8 + Math.floor(i / 8) * 30} width="30" height="30" /> : null;
                    })}
          <path className="patavar-grid" d={[1, 2, 3, 4, 5, 6, 7].map((k) => `M${8 + k * 30} 8V248M8 ${8 + k * 30}H248`).join('') + 'M8 8H248V248H8Z'} />
          <g className="fg-red" transform="translate(113 143)">
                      {selected === 0 && <path d="M-9 11H9V7H-9ZM-6 6C-4 -2 -4 -3 -7 -6L-3 -4L0 -11L3 -4L7 -6C4 -3 4 -2 6 6Z" />}
                      {selected === 1 && <path d="M-11 11V-2C-11 -8 -5 -9 0 -9H5C11 -9 12 -4 12 2C12 7 9 8 8 5V0H6V11H1V5H-5V11Z" />}
                      {selected === 2 && <path d="M-8 11H8C8 4 7 -7 -1 -9L-3 -12L-4 -8C-8 -5 -10 -1 -11 2L-8 4L-3 1C-4 5 -7 7 -8 11Z" />}
                      {selected === 3 && <path d="M-11 -7H11V1H-11ZM-6 2a5 5 0 1 0 .1 0ZM6 2a5 5 0 1 0 .1 0ZM-1 -7V-12H8L1 -9V-7Z" />}
                      {selected === 4 && <path d="M0 -11a5 5 0 1 0 .1 0ZM-7 11C-7 3 -4 0 0 0S7 3 7 11Z" />}
                    </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'सोंगटी कुठे जाऊ शकते? गडद: जुन्या खेळात. फिकट: नंतर मिळालेली घरे.' : 'Where may the piece go? Dark: in the old game. Light: added later.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'सोंगटी निवडा' : 'Pick a piece'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel patavar-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="patavar-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'रिकाम्या पटावर. ‘जुना’ म्हणजे फारसी-अरबी खेळ, कारण त्याचे नियम लिहिलेले मिळतात. भारतीय खेळाचे नियम नंतरच्या काळातलेच उरले आहेत.'
          : 'On an empty board. “Old” means the Persian and Arab game, whose rules are written down. Rules for the Indian game are preserved only from later times.'}
      </figcaption>
    </figure>
  );
}
