'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['A leaf', 'Patra', 'Pick it up from the path. It costs nothing.'],
    mr: ['एक पान', 'पत्र', 'वाटेवरून उचला. पैसे पडत नाहीत.'] },
  { en: ['A flower', 'Puṣpa', 'By evening it has withered. It was there, though, when it was given.'],
    mr: ['एक फूल', 'पुष्प', 'संध्याकाळपर्यंत ते सुकेल. पण अर्पण केले, तेव्हा ते ताजे होते.'] },
  { en: ['A fruit', 'Phala', 'You could have eaten it yourself. That is why it counts.'],
    mr: ['एक फळ', 'फल', 'तुम्हीच खाऊ शकला असता. म्हणूनच त्याला मोल आहे.'] },
  { en: ['Water', 'Toya', 'Even someone who has nothing at all can give a handful of water.'],
    mr: ['पाणी', 'तोय', 'ज्याच्याकडे काहीच नाही, तोही ओंजळभर पाणी देऊ शकतो.'] },
  { en: ['Nothing in your hands', '“Whatever you do” (9.27)', 'The next verse goes even further: whatever you do, whatever you eat, whatever you give. The day itself becomes the gift.'],
    mr: ['रिकामे हात', '‘जे जे करशील’ (९.२७)', 'पुढच्या श्लोकात याहून जास्त सांगितले आहे: जे करशील, जे खाशील, जे देशील. सगळा दिवसच देवाला अर्पण होतो.'] },
];

export default function ALeafIsEnough() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg paan-svg" viewBox="0 0 260 200" aria-hidden="true">
          <path className="fg-skin" d="M36 118C54 164 90 178 130 178S206 164 224 118C206 122 190 134 172 136C150 130 142 134 130 142C118 134 110 130 88 136C70 134 54 122 36 118Z" />
          <path className="fg-line" d="M130 144V176" />
          {selected === 0 && <g><path className="fg-leaf" d="M84 96C100 48 156 40 182 46C176 90 134 118 84 96Z" /><path className="fg-line" d="M78 100C110 84 140 68 174 52" /></g>}
          {selected === 1 && <g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} className="fg-red" cx="130" cy="58" rx="15" ry="25" transform={`rotate(${a} 130 82)`} />)}<circle className="fg-gold" cx="130" cy="82" r="11" /></g>}
          {selected === 2 && <g><path className="fg-gold" d="M130 50C166 34 182 74 164 104C150 126 110 126 96 104C78 74 94 34 130 50Z" /><path className="fg-line" d="M130 52C130 40 136 32 144 28" /></g>}
          {selected === 3 && <path className="fg-water" d="M130 30C152 64 164 82 164 98A34 34 0 0 1 96 98C96 82 108 64 130 30Z" />}
          {selected === 4 && <path className="fg-line" d="M130 100V60M104 106L82 74M156 106L178 74" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'देवाला काय द्यायचे?' : 'What can one give to a god?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'भेट निवडा' : 'Choose a gift'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel paan-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="paan-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'भगवद्गीता ९.२६–२७ वरून. टिपण्या आमच्या.'
          : 'After Bhagavad-gītā 9.26–27. The remarks are ours.'}
      </figcaption>
    </figure>
  );
}
