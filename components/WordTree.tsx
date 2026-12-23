'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { root: ['kṛ', 'कृ'], words: [['karma', 'कर्म'], ['kartā', 'कर्ता'], ['kāraṇa', 'कारण'], ['kriyā', 'क्रिया'], ['ākāra', 'आकार'], ['saṃskāra', 'संस्कार']],
    en: ['kṛ', 'To do', 'What is done is karma, whoever does it is kartā. Why it happens is kāraṇa, and polishing something carefully is saṃskāra. All from one tiny root!'],
    mr: ['कृ', 'करणे', 'केले ते कर्म, करणारा कर्ता. कशामुळे झाले ते कारण, आणि नीट घडवणे म्हणजे संस्कार. सगळे एवढ्याशा मुळातून!'] },
  { root: ['gam', 'गम्'], words: [['gati', 'गती'], ['gamana', 'गमन'], ['āgama', 'आगम'], ['saṅgama', 'संगम'], ['durgama', 'दुर्गम'], ['jagat', 'जगत्']],
    en: ['gam', 'To go', 'Where rivers go together there is a saṅgama, and where one can hardly go it is durgama. Even jagat, the world, means “that which keeps moving”.'],
    mr: ['गम्', 'जाणे', 'नद्या एकत्र जातात तो संगम, आणि जिथे जाणे कठीण ते दुर्गम. जगत् म्हणजे जग, तेही याच मुळातले: ‘जे सतत चालत राहते ते’.'] },
  { root: ['jñā', 'ज्ञा'], words: [['jñāna', 'ज्ञान'], ['vijñāna', 'विज्ञान'], ['ājñā', 'आज्ञा'], ['saṃjñā', 'संज्ञा'], ['prajñā', 'प्रज्ञा'], ['sarvajña', 'सर्वज्ञ']],
    en: ['jñā', 'To know', 'Six different words, and only a small piece in front changes each time. The English “know” is a distant cousin of this root.'],
    mr: ['ज्ञा', 'जाणणे', 'सहा वेगळे शब्द, आणि प्रत्येक वेळी बदलतो तो फक्त पुढचा किंवा मागचा छोटा तुकडा. इंग्रजीतला ‘नो’ (know) हा याच मुळाचा दूरचा भाऊ.'] },
  { root: ['vac', 'वच्'], words: [['vacana', 'वचन'], ['vākya', 'वाक्य'], ['vāc', 'वाचा'], ['vaktā', 'वक्ता'], ['ukti', 'उक्ती'], ['pravacana', 'प्रवचन']],
    en: ['vac', 'To speak', 'Look at ukti: the root has almost disappeared! For such cases too there is a rule that says when va turns into u.'],
    mr: ['वच्', 'बोलणे', '‘उक्ती’ पाहा. मूळ जवळजवळ दिसतच नाही! पण ‘व’चा ‘उ’ कधी होतो, यालाही नियम आहे.'] },
];
const SPOTS = [[52, 70], [86, 32], [174, 32], [208, 70], [46, 116], [214, 116]];

export default function WordTree() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dhatu-svg" viewBox="0 0 260 220" aria-hidden="true">
          <path className="dhatu-trunk" d="M130 184C130 150 130 130 130 96M130 150C100 140 70 134 50 122M130 150C160 140 190 134 210 122M130 122C104 112 74 96 56 78M130 122C156 112 186 96 204 78M130 98C122 74 108 52 94 40M130 98C138 74 152 52 166 40" />
          <g key={selected}>
            {item.words.map((w, i) => (
              <g key={i} transform={`translate(${SPOTS[i][0]} ${SPOTS[i][1]})`}>
                <rect className="dhatu-leaf" x="-40" y="-14" width="80" height="27" rx="13" />
                <text className="dhatu-word" y="5">{w[mr ? 1 : 0]}</text>
              </g>
            ))}
            <circle className="dhatu-root" cx="130" cy="184" r="26" />
            <text className="dhatu-rootword" x="130" y="191">{item.root[mr ? 1 : 0]}</text>
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'मूळ एक, शब्द अनेक. एक मूळ निवडा, आणि त्यातून काय उगवते ते पाहा.' : 'One root, many words. Choose a root and watch what grows from it.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'मूळ निवडा' : 'Choose a root'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel dhatu-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="dhatu-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'जुन्या यादीत अशी सुमारे दोन हजार मुळे आहेत. त्यांतली ही चार.'
          : 'The old lists count about two thousand such roots. Here are four of them.'}
      </figcaption>
    </figure>
  );
}
