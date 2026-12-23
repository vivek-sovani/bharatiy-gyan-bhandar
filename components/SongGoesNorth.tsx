'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const RIVERS = [
  { d: 'M150 26C120 40 104 62 84 74S40 92 14 112', x: 152, y: 40, en: 'Beās', mr: 'बियास' },
  { d: 'M206 74C190 112 206 140 252 156', x: 206, y: 112, en: 'Yamunā', mr: 'यमुना' },
  { d: 'M232 172C186 182 120 176 14 190', x: 176, y: 168, en: 'Narmadā', mr: 'नर्मदा' },
  { d: 'M36 222C84 232 150 236 250 262', x: 184, y: 238, en: 'Godāvarī', mr: 'गोदावरी' },
  { d: 'M44 262C64 288 90 292 126 312', x: 84, y: 318, en: 'Bhīmā', mr: 'भीमा' },
];
const ITEMS = [
  { x: 128, y: 218, en: ['Narsī', 'The boy who fed the god', 'Many hold Narsī near Hiṅgolī to be his birthplace, others Pandharpur. As a child, says the legend, he begged Viṭṭhal to eat, until the god ate.'],
    mr: ['नरसी', 'देवाला जेवू घालणारा मुलगा', 'हिंगोलीजवळचे नरसी हे त्यांचे जन्मगाव, असे अनेक जण मानतात. काही जण पंढरपूर म्हणतात. लहानपणी ‘देवा, जेव ना’ म्हणत ते हटून बसले, आणि देव जेवला, अशी कथा आहे.'] },
  { x: 72, y: 286, en: ['Pandharpur', 'The half-baked pot', 'Gorā the potter tapped the heads of the sants like pots. Nāmdev’s turned out to be still unbaked! In Maharashtra everyone knows this story.'],
    mr: ['पंढरपूर', 'कच्चे मडके', 'गोरोबाकाकांनी संतांच्या डोक्यावर थापटण्याने मडक्यासारखे थापटून पाहिले. नामदेवांचे मडके कच्चे निघाले! ही गोष्ट सगळ्यांच्या ओठांवर आहे.'] },
  { x: 112, y: 206, en: ['Auṇḍhā', 'The feet on the liṅga', 'There sat Visobā Khecar with his feet on the liṅga. “Then put them where God is not!” he said. Nāmdev found no such place, and had found his guru.'],
    mr: ['औंढा नागनाथ', 'पिंडीवरचे पाय', 'विसोबा खेचर पिंडीवर पाय ठेवून पडले होते. म्हणाले, ‘जिथे देव नाही, तिथे ठेव माझे पाय!’ तशी जागा नामदेवांना सापडली नाही. गुरू मात्र सापडले.'] },
  { x: 92, y: 62, en: ['Ghumān', 'Twenty years in Punjab', 'After Jñāneśvar’s death he went north, tradition says. In Ghumān stands a shrine for “Bābā Nāmdev”, and a fair is held there every year.'],
    mr: ['घुमान', 'पंजाबात वीस वर्षे', 'ज्ञानेश्वर गेल्यावर ते उत्तरेकडे गेले, असे परंपरा सांगते. घुमानला ‘बाबा नामदेवां’चे स्थान आहे, आणि दरवर्षी जत्राही भरते.'] },
  { x: 62, y: 76, en: ['Amritsar', 'In the Sikh holy book', 'Some two hundred and fifty years after his death his hymns were taken into the Ādi Granth. There are about sixty.'],
    mr: ['अमृतसर', 'शिखांच्या ग्रंथात', 'त्यांच्यानंतर साधारण अडीचशे वर्षांनी त्यांच्या रचना आदिग्रंथात घेतल्या गेल्या. त्या आहेत साठच्या आसपास.'] },
];

export default function SongGoesNorth() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg nama-svg" viewBox="0 0 260 340" aria-hidden="true">
          <rect className="nama-land" x="4" y="4" width="252" height="332" rx="12" />
          {RIVERS.map((r) => (
            <g key={r.d}>
              <path className="nama-river" d={r.d} />
              <text className="nama-name" x={r.x} y={r.y}>{mr ? r.mr : r.en}</text>
            </g>
          ))}
          <path className="nama-road" d="M128 218L72 286L112 206C132 150 112 104 92 62L62 76" />
          {ITEMS.map((it, i) => <circle key={i} className={i === selected ? 'nama-stop is-now' : 'nama-stop'} cx={it.x} cy={it.y} r={i === selected ? 9 : 5} />)}
          <text x={item.x + 14} y={item.y + 5}>{(mr ? item.mr : item.en)[0]}</text>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक शिंपी गात गात निघतो. त्यांच्यासोबत प्रवास करा.' : 'A tailor sets off and sings. Travel with him.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'मुक्काम निवडा' : 'Choose a stop'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel nama-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="nama-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'नकाशा ढोबळ आहे. बहुतेक कथा कित्येक शतकांनंतर लिहिलेल्या संग्रहांतल्या आहेत.'
          : 'Sketch, not to scale. Most stories come from collections written down centuries later.'}
      </figcaption>
    </figure>
  );
}
