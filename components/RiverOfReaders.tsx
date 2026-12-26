'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['c. 4th c. BCE', 'Pāṇini', 'Some 4,000 rules, shorter than any other grammar.'],
    mr: ['सु. इ.स.पू. ४थे शतक', 'पाणिनी', 'सुमारे ४,००० सूत्रे. इतके थोडक्यात कोणीच सांगितले नाही.'] },
  { en: ['2nd c. BCE', 'Patañjali', 'Discusses them like a teacher with pupils, with jokes and market examples.'],
    mr: ['इ.स.पू. २रे शतक', 'पतंजली', 'शिष्यांशी गप्पा माराव्यात तशी चर्चा करतात, विनोद आणि बाजारातल्या उदाहरणांसह.'] },
  { en: ['5th c.', 'Bhartṛhari', 'Asks: and what is language in the first place?'],
    mr: ['५वे शतक', 'भर्तृहरी', 'विचारतात: मुळात भाषा म्हणजे काय?'] },
  { en: ['11th c.', 'Kaiyaṭa', 'Without his “lamp” hardly anyone would understand the Mahābhāṣya today.'],
    mr: ['११वे शतक', 'कैयट', 'त्यांच्या ‘प्रदीपा’शिवाय आज महाभाष्य फारसे कोणाला कळले नसते.'] },
  { en: ['17th–18th c.', 'Bhaṭṭoji Dīkṣita, Nāgeśa', 'Rearrange everything for students. Nāgeśa was from a Marathi family and taught in Varanasi.'],
    mr: ['१७वे–१८वे शतक', 'भट्टोजी दीक्षित, नागेश भट्ट', 'विद्यार्थ्यांसाठी सगळी सूत्रे नव्या क्रमाने मांडतात. नागेश भट्ट मराठी घराण्यातले, काशीत शिकवत.'] },
  { en: ['19th–20th c.', 'Franz Bopp, Saussure, Bloomfield', 'Europe’s linguists learn Sanskrit. Bloomfield calls Pāṇini’s grammar one of the greatest monuments of human intelligence.'],
    mr: ['१९वे–२०वे शतक', 'बॉप, सोस्यूर, ब्लूमफील्ड', 'युरोपचे भाषाशास्त्रज्ञ संस्कृत शिकतात. ब्लूमफील्ड पाणिनींच्या व्याकरणाला मानवी बुद्धीच्या सर्वांत मोठ्या स्मारकांपैकी एक म्हणतात.'] },
];

export default function RiverOfReaders() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vachanpravah-svg" viewBox="0 0 300 180" aria-hidden="true">
          <path className="fg-water" d="M6 60C60 40 90 90 150 80S240 40 294 70V130C240 104 210 140 150 140S60 100 6 116Z" />
          {[[26, 84], [78, 92], [130, 110], [178, 108], [226, 92], [272, 94]].map(([x, y], i) => <g key={x}>{i <= selected && <path className={i === selected ? 'fg-red' : 'fg-gold'} d={`M${x - 20} ${y}H${x + 20}L${x + 12} ${y + 14}H${x - 12}Z`} />}{i <= selected && <path className={i === selected ? 'fg-paper' : 'vachanpravah-o'} d={`M${x} ${y - 4}V${y - 40}L${x + 18} ${y - 10}Z`} />}<path className="fg-line" d={`M${x} ${y}V${y - 42}`} opacity={i <= selected ? 1 : 0.15} /></g>)}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'सूत्रांचे एक छोटे पुस्तक, आणि अडीच हजार वर्षांचे वाचक.' : 'One small book of rules, and two and a half thousand years of readers.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रवाहाबरोबर चला' : 'Travel downstream'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vachanpravah-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vachanpravah-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'सुरुवातीचे काळ अंदाजे.'
          : 'Dates of the early authors are estimates.'}
      </figcaption>
    </figure>
  );
}
