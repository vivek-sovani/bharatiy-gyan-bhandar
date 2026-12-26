'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { d: 'M0 34C-16 24 -18 6 0 -4C18 6 16 24 0 34ZM-14 12L-34 4L-40 14M14 12L34 4L40 14M-14 22L-32 26M14 22L32 26M0 -4C2 -22 22 -26 24 -44C25 -54 14 -58 10 -50',
    en: ['The scorpion', 'विंचू चावला', '“A scorpion stung me, what shall I do!” The crowd laughs. But the scorpion is called desire and anger. Against it helps a paste of clarity, sattva.'],
    mr: ['विंचू', 'विंचू चावला वृश्चिक चावला', '‘अगगग, विंचू चावला!’ लोक पोट धरून हसतात. पण हा विंचू म्हणजे काम आणि क्रोध. त्याच्यावर उतारा सत्त्वगुणाचा.'] },
  { d: 'M-30 34C-30 0 -18 -8 0 -8C18 -8 30 0 30 34ZM-14 -24A14 16 0 1 0 14 -24A14 16 0 1 0 -14 -24M0 -48V-56M-8 34C-8 20 8 20 8 34',
    en: ['The daughter-in-law', 'सत्वर पाव गे मला, भवानी आई', 'She promises the goddess a roḍgā, a thick bread, if only she will rid her of the in-laws one by one! What is to go, in truth, is the whole family of “I” and “mine”.'],
    mr: ['वैतागलेली सून', 'सत्वर पाव गे मला, भवानी आई', '‘रोडगा वाहीन तुला!’ सासू, सासरे, नणंद, सगळ्यांना ने, असा नवस ती बोलते. खरे तर जायला हवे ते ‘मी’ आणि ‘माझे’चे अख्खे कुटुंब!'] },
  { d: 'M-26 -40H26V34H-26ZM-16 -28H16M-16 -16H16M-16 -4H4M0 10L12 22L0 34L-12 22Z',
    en: ['The fortune-teller', 'जोशी', 'He opens his almanac and warns you of bad times: a certain Mr Mind is ruling your village. The village is your body.'],
    mr: ['जोशी', 'होरा सांगणारा जोशी', 'तो पंचांग उघडतो आणि सांगतो, तुमच्या गावावर मोठे संकट आहे. गाव म्हणजे देह, आणि तिथला पाटील म्हणजे मन!'] },
  { d: 'M-18 -10A18 20 0 1 0 18 -10A18 20 0 1 0 -18 -10M-24 -24L0 -58L24 -24M-4 -44L4 -44M-26 34C-22 14 22 14 26 34M30 -6L42 -18M30 6H46',
    en: ['Vāsudev', 'वासुदेव', 'With a cap of peacock feathers he comes at dawn and wakes the lane. “You have slept enough!” Eknāth means not only the night’s sleep.'],
    mr: ['वासुदेव', 'मोरपिसांची टोपी', 'तो पहाटे येतो आणि गल्लीला जागे करतो. ‘उठा, खूप झोपलात!’ ही झोप फक्त रात्रीची नाही, अज्ञानाचीही आहे, असे एकनाथांना सुचवायचे आहे.'] },
  { d: 'M-34 34L-34 -48M-14 -26A12 13 0 1 0 10 -26A12 13 0 1 0 -14 -26M-24 34C-24 2 20 2 20 34ZM-34 -48L-26 -40',
    en: ['The Mahār watchman', 'जोहार मायबाप जोहार', 'Eknāth, a Brahmin, speaks with the voice of a Mahār, greeting the village and calling its elders to account. That was unheard of then.'],
    mr: ['महार', 'जोहार मायबाप जोहार', 'ब्राह्मण असलेले एकनाथ इथे महाराच्या तोंडून बोलतात. गावाला जोहार करतात, आणि मोठ्यांना जाबही विचारतात. त्या काळात हे ऐकिवातही नव्हते.'] },
];

export default function BehindTheCostume() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg soang-svg" viewBox="0 0 260 200" aria-hidden="true">
          <path className="soang-stage" d="M10 172H250" />
          <path className="soang-curtain" d="M10 14H250V34C236 48 224 34 210 34C196 48 184 34 170 34C156 48 144 34 130 34C116 48 104 34 90 34C76 48 64 34 50 34C36 48 24 48 10 34Z" />
          <path className="soang-light" d="M130 40L62 172H198Z" />
          <path className="soang-figure" transform="translate(130 124) scale(1.3)" d={item.d} />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एकनाथ सोंग घेतात. कोण आले रंगमंचावर, आणि त्यामागे काय दडले आहे?' : 'Eknāth slips into a costume. Who comes on stage, and what is behind it?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'सोंग निवडा' : 'Choose a character'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel soang-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="soang-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'भारुडे आजही जत्रेत आणि वारीत रंगतात. इथे आशय सांगितला आहे, पूर्ण भारूड नाही.'
          : 'Bhārūḍs are still performed at fairs and during the vārī. Retold here, not quoted in full.'}
      </figcaption>
    </figure>
  );
}
