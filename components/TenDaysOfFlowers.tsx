'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const DAYS: { name: Text; text: Text }[] = [
  { name: { en: 'Atham', mr: 'अत्तम' }, text: { en: 'It starts small. One ring, often of the tiny white thumba flower.', mr: 'सुरुवात छोटीच. एकच वलय, आणि ते बहुधा तुंबा या चिमुकल्या पांढऱ्या फुलाचे.' } },
  { name: { en: 'Chithira', mr: 'चित्तिरा' }, text: { en: 'A second ring. The children have been out since dawn with their baskets.', mr: 'दुसरे वलय. पोरे पहाटेपासून परड्या घेऊन फुले गोळा करत फिरतात.' } },
  { name: { en: 'Chodi', mr: 'चोदी' }, text: { en: 'A third colour comes in. New clothes are bought for everyone.', mr: 'तिसरा रंग आला. घरातल्या सगळ्यांना नवे कपडे घेतात.' } },
  { name: { en: 'Vishakam', mr: 'विशाखम' }, text: { en: 'The markets are full. Onam is a harvest festival after all.', mr: 'बाजार फुलून जातो. ओणम म्हणजे शेवटी सुगीचा सण.' } },
  { name: { en: 'Anizham', mr: 'अनिळम' }, text: { en: 'Halfway. On the river Pampa the snake boats traditionally begin their races.', mr: 'अर्धी वाट झाली. पंपा नदीवर याच दिवसापासून सर्पनौकांच्या शर्यती सुरू होतात, अशी परंपरा.' } },
  { name: { en: 'Thriketta', mr: 'तृक्केट्टा' }, text: { en: 'The wheel is now as wide as a child is tall.', mr: 'चाक आता लहान मुलाच्या उंचीएवढे रुंद झाले.' } },
  { name: { en: 'Moolam', mr: 'मूलम' }, text: { en: 'Today, some families say, it must have corners. So a square goes round it.', mr: 'आज त्याला कोपरे हवेत, असे काही घरांत मानतात. म्हणून भोवती चौकोन.' } },
  { name: { en: 'Pooradam', mr: 'पूराडम' }, text: { en: 'Small clay pyramids called Onathappan are placed in the middle. They stand for the guest, or for Vāmana.', mr: 'मध्यावर मातीचे छोटे सुळके ठेवतात. त्यांना ओणत्तप्पन म्हणतात. ते येणाऱ्या राजाचे, किंवा वामनाचे.' } },
  { name: { en: 'Uthradam', mr: 'उत्राडम' }, text: { en: 'The eve of the feast. Everybody runs about for the last vegetables.', mr: 'सणाची आदली संध्याकाळ. राहिलेल्या भाज्यांसाठी सगळ्यांची धावपळ.' } },
  { name: { en: 'Thiruvonam', mr: 'तिरुवोणम' }, text: { en: 'He is here! Mahābali visits his people, and all sit down to the feast on banana leaves.', mr: 'आला! महाबली आपल्या लोकांना भेटायला येतो, आणि सगळे केळीच्या पानावर जेवायला बसतात.' } },
];

const TONES = ['white', 'gold', 'maroon', 'leaf', 'gold', 'white', 'maroon', 'gold', 'leaf', 'maroon'];

export default function TenDaysOfFlowers() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [day, setDay] = useState(0);
  const now = DAYS[day];
  const last = day === DAYS.length - 1;
  const n = (x: number) => (mr ? String(x).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(x));

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg phulkhi-svg" viewBox="-130 -130 260 260" aria-hidden="true">
          {Array.from({ length: day + 1 }, (_, k) => day - k).map((i) => {
            const r = 12 + i * 11.5;
            const count = 6 + i * 6;
            return i === 6 ? (
              <rect key={i} className={`phulkhi-ring is-${TONES[i]}`} x={-66} y={-66} width={132} height={132} rx={4} />
            ) : (
              <g key={i}>
                <circle className={`phulkhi-ring is-${TONES[i]}`} r={i > 6 ? r + 4 : r} />
                {Array.from({ length: count }, (_, j) => <ellipse key={j} className="phulkhi-petal" cy={-(i > 6 ? r - 2 : r - 5.5)} rx={2.4} ry={4.2} transform={`rotate(${(360 / count) * j})`} />)}
              </g>
            );
          })}
          {day >= 7 && <path className="phulkhi-guest" d="M-11 10 L0 -20 L11 10 Z" />}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'दिवस निवडा' : 'Choose a day'}>
            {DAYS.map((d, i) => (
              <button key={d.name.en} type="button" className="lotus-key wheel-key" aria-pressed={i === day} aria-label={d.name[lang]} onClick={() => setDay(i)}>{n(i + 1)}</button>
            ))}
          </div>
          <div className="wheel-panel phulkhi-panel" aria-live="polite">
            <p className="saints-when">{mr ? `दिवस ${n(day + 1)}` : `Day ${day + 1}`}</p>
            <h3>{now.name[lang]}</h3>
            <p className="phulkhi-text">{now.text[lang]}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setDay(last ? 0 : day + 1)}>{last ? (mr ? 'पुढच्या वर्षी पुन्हा' : 'Again next year') : (mr ? 'दुसऱ्या दिवशी' : 'Next morning')}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'प्रत्येक दिवसाला त्या नक्षत्राचे नाव. चालीरीती गावागणिक आणि घरागणिक बदलतात.'
          : 'Each day is named after its lunar mansion. Customs differ from village to village and from house to house.'}
      </figcaption>
    </figure>
  );
}
