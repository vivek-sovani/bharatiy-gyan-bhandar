'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const line = (n: number, f: (i: number) => [number, number]) => Array.from({ length: n }, (_, i) => f(i));
const ITEMS = [
  { danger: ['all'], dots: [...line(11, (i) => [40 + i * 18, 92] as [number, number]), ...line(11, (i) => [40 + i * 18, 108] as [number, number]), ...line(11, (i) => [40 + i * 18, 124] as [number, number])],
    en: ['Danger everywhere', 'Daṇḍa, the staff', 'A long even column, equally strong all along. The king is in the middle, elephants and horsemen on both sides.'],
    mr: ['सगळीकडून धोका', 'दंड', 'लांब, सरळ रांग. पुढे, मागे, मध्ये सारखीच मजबूत. राजा मध्यभागी, आणि दोन्ही बाजूंना हत्ती नि घोडेस्वार.'] },
  { danger: ['left'], dots: [...line(6, (i) => [200 + i * 6, 108] as [number, number]), ...line(9, (i) => [40 + i * 17, 108 - (9 - i) * 5.5] as [number, number]), ...line(9, (i) => [40 + i * 17, 108 + (9 - i) * 5.5] as [number, number]), ...line(7, (i) => [40, 76 + i * 11] as [number, number])],
    en: ['Danger from behind', 'Śakaṭa, the cart', 'Narrow in front, broad at the back. Whoever attacks from the rear runs into the thickest part.'],
    mr: ['मागून धोका', 'शकट, म्हणजे गाडा', 'पुढे निमुळता, मागे रुंद. मागून येणारा थेट सर्वांत दाट भागावरच आदळतो.'] },
  { danger: ['up', 'down'], dots: [...line(8, (i) => [140 + (i - 3.5) * 24, 108] as [number, number]), ...line(8, (i) => [118 - i * 9, 98 - i * 9] as [number, number]), ...line(8, (i) => [118 - i * 9, 118 + i * 9] as [number, number]), ...line(7, (i) => [128 - i * 8, 98 - i * 9] as [number, number]), ...line(7, (i) => [128 - i * 8, 118 + i * 9] as [number, number])],
    en: ['Danger from both sides', 'Garuḍa, the great bird', 'A slim body, wide wings. The wings catch what comes from left and right.'],
    mr: ['दोन्ही बाजूंनी धोका', 'गरुड', 'शरीर सडपातळ, पंख रुंद. डावीउजवीकडून येणाऱ्याला पंखच अडवतात.'] },
  { danger: ['left', 'right'], dots: [...line(6, (i) => [140, 80 + i * 11] as [number, number]).slice(1, 5), ...line(10, (i) => [50 + i * 20, 108] as [number, number]), ...line(5, (i) => [60, 78 + i * 15] as [number, number]), ...line(5, (i) => [76, 82 + i * 13] as [number, number]), ...line(5, (i) => [220, 78 + i * 15] as [number, number]), ...line(5, (i) => [204, 82 + i * 13] as [number, number])],
    en: ['In front and behind', 'Makara, the sea-beast', 'Strong head, strong tail, slender in between.'],
    mr: ['पुढून आणि मागून', 'मकर', 'डोके मजबूत, शेपूट मजबूत, मधला भाग बारीक.'] },
  { danger: ['right'], dots: [...line(24, (i) => [30 + i * 8.5, 108] as [number, number]), ...line(9, (i) => [30 + i * 9, 98] as [number, number]), ...line(9, (i) => [30 + i * 9, 118] as [number, number])],
    en: ['Danger ahead', 'Sūcī, the needle', 'Quite thin and long, the best men at the very point. Good for narrow passes too.'],
    mr: ['पुढून धोका', 'सूची, म्हणजे सुई', 'अगदी बारीक आणि लांब. सर्वांत शूर माणसे टोकावर. चिंचोळ्या वाटेलाही हीच बरी.'] },
];
const ARROWS: Record<string, string> = { left: 'M4 108H22M15 101L22 108L15 115', right: 'M276 108H258M265 101L258 108L265 115', up: 'M140 6V26M133 19L140 26L147 19', down: 'M140 210V190M133 197L140 190L147 197' };

export default function ArmyFromAbove() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vyuha-svg" viewBox="0 0 280 216" aria-hidden="true">
          <g key={selected}>
            {item.dots.map(([x, y], i) => <circle key={i} className="vyuha-man" cx={x} cy={y} r="4" />)}
            {Object.keys(ARROWS).filter((k) => item.danger[0] === 'all' || item.danger.includes(k)).map((k) => <path key={k} className="vyuha-arrow" d={ARROWS[k]} />)}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'कूच करणारे सैन्य, वरून पाहिलेले. ते उजवीकडे चालले आहे. धोका कुठून आहे?' : 'An army on the march, seen from above. It is moving to the right. Where does the danger come from?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'धोका निवडा' : 'Choose the danger'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vyuha-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vyuha-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मनुस्मृती ७.१८७–१८८ आणि तिच्या भाष्यांप्रमाणे. ठिपक्यांची संख्या आणि जागा हे केवळ रेखाटन.'
          : 'After Manu 7.187–188 and its commentators. The number and place of the dots are only a sketch.'}
      </figcaption>
    </figure>
  );
}
