'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { basket: 0, en: ['May I eat after noon?', 'Vinaya: the rules', 'No, a monk does not. The rules arose one by one, each with the story of someone who had done something foolish.'],
    mr: ['दुपारनंतर जेवू का?', 'विनय: नियम', 'नाही, भिक्षू जेवत नाही. हे नियम एकेक करून तयार झाले. प्रत्येक नियमामागे कोणीतरी केलेल्या चुकीची गोष्ट आहे!'] },
  { basket: 1, en: ['Is the world eternal?', 'Sutta: the talks', '“A man is struck by an arrow. Does he first ask who made the arrow, and of which wood?” Pull it out, says the Buddha.'],
    mr: ['जग अनंत आहे का?', 'सुत्त: प्रवचने', '‘माणसाला बाण लागला आहे. तो आधी विचारतो का, बाण कोणी केला, कोणत्या लाकडाचा?’ बुद्ध म्हणतात: आधी बाण काढा.'] },
  { basket: 1, en: ['Must I hold on to the teaching?', 'Sutta: the raft', 'You build a raft to cross the river. On the other side, do you carry it on your head? The teaching too is for crossing.'],
    mr: ['शिकवण धरूनच ठेवायची का?', 'सुत्त: तराफा', 'नदी ओलांडायला तराफा बांधला. पलीकडे गेल्यावर तो डोक्यावर घेऊन फिराल का? शिकवणही पार जाण्यासाठीच आहे.'] },
  { basket: 2, en: ['What is a moment of anger made of?', 'Abhidhamma: the analysis', 'Here the mind is taken apart like a clock: feeling, attention, intention, and dozens of other small parts.'],
    mr: ['रागाचा एक क्षण कशाचा बनतो?', 'अभिधम्म: विश्लेषण', 'इथे मनाचे घड्याळासारखे सुटे भाग करतात: वेदना, लक्ष, हेतू, आणि असे कित्येक छोटे तुकडे.'] },
  { basket: 1, en: ['What do I say to a grieving mother?', 'Sutta: the mustard seed', 'Kisā Gotamī is to fetch mustard seed from a house where nobody has died. She finds none, and understands. The full story is in the commentary.'],
    mr: ['मूल गमावलेल्या आईला काय सांगू?', 'सुत्त: मोहरी', 'किसा गोतमीला सांगितले: ज्या घरात कधी कोणाचा मृत्यू झाला नाही, तिथून मोहरी आण. तसे घर सापडले नाही, आणि तिला समजले. ही पूर्ण गोष्ट अट्ठकथेत आहे.'] },
];
const NAMES = { en: ['Vinaya', 'Sutta', 'Abhidhamma'], mr: ['विनय', 'सुत्त', 'अभिधम्म'] };

export default function ThreeBaskets() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg tokari-svg" viewBox="0 0 290 170" aria-hidden="true">
          {[0, 1, 2].map((b) => (
            <g key={b} className={b === item.basket ? 'tokari-one is-open' : 'tokari-one'} transform={`translate(${52 + b * 93} 100)`}>
              {b === item.basket && <path className="tokari-leaf" d="M-26 -62H26V-52H-26ZM-22 -48H30V-38H-22ZM-28 -34H24V-24H-28Z" />}
              <path className="tokari-body" d="M-40 -20H40L30 36H-30Z" />
              <path className="tokari-weave" d="M-37 -6H37M-35 8H35M-32 22H32M-20 -20L-15 36M0 -20V36M20 -20L15 36" />
              <text y="58">{NAMES[mr ? 'mr' : 'en'][b]}</text>
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ताडपत्रांनी भरलेल्या तीन टोपल्या. कोणत्या टोपलीत हात घालाल?' : 'Three baskets full of palm leaves. Which one do you reach into?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रश्न निवडा' : 'Choose a question'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel tokari-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="tokari-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'त्रिपिटक म्हणजे ‘तीन पेट्या’ किंवा टोपल्या. प्रश्न आमचे, उत्तरे पाली ग्रंथांतली.'
          : 'Tipiṭaka means “three baskets”. The questions are ours, the answers follow the Pali texts.'}
      </figcaption>
    </figure>
  );
}
