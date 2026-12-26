'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const PLANETS: { id: string; name: Text; text: Text }[] = [
  { id: 'sun', name: { en: 'Sun', mr: 'सूर्य' }, text: { en: 'The Sun starts with 1 to 9. Every line gives fifteen.', mr: 'सूर्याच्या चौकोनात १ ते ९ हे आकडे असतात. कोणतीही ओळ घ्या, बेरीज पंधरा.' } },
  { id: 'moon', name: { en: 'Moon', mr: 'चंद्र' }, text: { en: 'Add one to each number, and there is the Moon. The sum grows by three.', mr: 'प्रत्येक आकड्यात एक मिळवा, की झाला चंद्र. बेरीज तीनने वाढते.' } },
  { id: 'mars', name: { en: 'Mars', mr: 'मंगळ' }, text: { en: 'One more again. The numbers have changed, but the pattern has not.', mr: 'पुन्हा एक मिळवा. आकडे बदलले, रचना तीच राहिली.' } },
  { id: 'mercury', name: { en: 'Mercury', mr: 'बुध' }, text: { en: 'The middle number is eight now. Multiply it by three, and you have the sum.', mr: 'आता मधला आकडा आठ. त्याची तिप्पट म्हणजेच बेरीज.' } },
  { id: 'jupiter', name: { en: 'Jupiter', mr: 'गुरू' }, text: { en: 'Nine in the centre, and 27 in every line. That is also the number of the lunar mansions.', mr: 'मध्यावर नऊ, आणि प्रत्येक ओळीत सत्तावीस. नक्षत्रेही सत्तावीसच!' } },
  { id: 'venus', name: { en: 'Venus', mr: 'शुक्र' }, text: { en: 'Opposite corners always add up to the same: twice the middle number.', mr: 'समोरासमोरचे कोपरे मिळवा. नेहमी मधल्या आकड्याची दुप्पट येते.' } },
  { id: 'saturn', name: { en: 'Saturn', mr: 'शनी' }, text: { en: 'The most feared of the nine, and his square is as orderly as all the others.', mr: 'नवांपैकी सर्वांत जास्त भीती याचीच. पण याचा चौकोन बाकीच्यांइतकाच नीटनेटका.' } },
  { id: 'rahu', name: { en: 'Rāhu', mr: 'राहू' }, text: { en: 'Rāhu is no planet at all but a point where eclipses happen. He gets a square all the same.', mr: 'राहू हा ग्रहच नव्हे, तर ग्रहण घडते तो बिंदू. तरी त्यालाही स्वतःचा चौकोन आहे.' } },
  { id: 'ketu', name: { en: 'Ketu', mr: 'केतू' }, text: { en: 'The last in the row, with 39. All nine squares are really a single one, counted on.', mr: 'रांगेतला शेवटचा, बेरीज एकोणचाळीस. खरे तर नऊही चौकोन म्हणजे एकच चौकोन, पुढे पुढे मोजत नेलेला.' } },
];

const BASE = [6, 1, 8, 7, 5, 3, 2, 9, 4];
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

export default function PlanetSquares() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const [line, setLine] = useState(0);
  const now = PLANETS[selected];
  const n = (x: number) => (mr ? String(x).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(x));
  const cells = BASE.map((b) => b + selected);
  const picked = LINES[line];
  const sum = picked.reduce((s, i) => s + cells[i], 0);

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg graha-svg" viewBox="-20 -20 280 280" aria-hidden="true">
          <rect className="graha-frame" x={-12} y={-12} width={264} height={264} rx={6} />
          {cells.map((c, i) => (
            <g key={BASE[i]}>
              <rect className={`graha-cell${picked.includes(i) ? ' is-on' : ''}`} x={(i % 3) * 80} y={Math.floor(i / 3) * 80} width={80} height={80} />
              <text className={`graha-number${picked.includes(i) ? ' is-on' : ''}`} x={(i % 3) * 80 + 40} y={Math.floor(i / 3) * 80 + 52} textAnchor="middle">{n(c)}</text>
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'ग्रह निवडा' : 'Choose a planet'}>
            {PLANETS.map((p, i) => (
              <button key={p.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{p.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel graha-panel" aria-live="polite">
            <h3>{picked.map((i) => n(cells[i])).join(' + ')} = {n(sum)}</h3>
            <p className="graha-text">{now.text[lang]}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setLine((line + 1) % LINES.length)}>{mr ? 'दुसरी ओळ तपासा' : 'Check another line'}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'आडव्या तीन, उभ्या तीन आणि तिरप्या दोन, अशा आठ ओळी. ग्रहयंत्रांत आज ही मांडणी सर्वांत जास्त दिसते, पण ती एकमेव नाही.'
          : 'Eight lines: three across, three down and two slanting. This is the most common arrangement in the planet yantras of today, though not the only one.'}
      </figcaption>
    </figure>
  );
}
