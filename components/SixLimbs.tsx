'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { spot: [130, 72, 9], en: ['Śikṣā', 'The nose', 'Sound and breath. How do you say a syllable so that it still sounds the same after three thousand years?'],
    mr: ['शिक्षा', 'नाक', 'उच्चार आणि श्वास. तीन हजार वर्षांनंतरही अक्षर तसेच ऐकू यावे, म्हणून ते कसे म्हणायचे?'] },
  { spot: [130, 87, 10], en: ['Vyākaraṇa', 'The mouth', 'Grammar. It decides which form is right, and Pāṇini needed only about four thousand short rules for it.'],
    mr: ['व्याकरण', 'मुख', 'कोणते रूप बरोबर ते हे ठरवते. पाणिनींना त्यासाठी साधारण चार हजार छोटी सूत्रे पुरली.'] },
  { spot: [103, 72, 10], en: ['Nirukta', 'The ear', 'What does this old word mean? Even in Yāska’s time some words of the Veda were no longer understood.'],
    mr: ['निरुक्त', 'कान', 'या जुन्या शब्दाचा अर्थ काय? यास्कांच्या काळीसुद्धा वेदातले काही शब्द कोणाला कळेनासे झाले होते.'] },
  { spot: [130, 60, 16], en: ['Jyotiṣa', 'The eye', 'It looks at the sky and says when. Without the right day the finest rite is worth nothing.'],
    mr: ['ज्योतिष', 'डोळे', 'आकाशाकडे पाहून ‘कधी’ ते सांगते. दिवसच चुकला, तर उत्तम यज्ञालाही अर्थ नाही.'] },
  { spot: [130, 150, 22], en: ['Kalpa', 'The hands', 'What is to be done, and in what order? From the great fire altar to a wedding at home.'],
    mr: ['कल्प', 'हात', 'काय करायचे, आणि कोणत्या क्रमाने? मोठ्या अग्निवेदीपासून घरच्या लग्नापर्यंत सगळे.'] },
  { spot: [130, 196, 26], en: ['Chandas', 'The feet', 'The Veda walks in metre. Twenty-four syllables, and you have a Gāyatrī.'],
    mr: ['छंद', 'पाय', 'वेद छंदाच्या पावलांनी चालतो. चोवीस अक्षरे झाली, की झाली गायत्री.'] },
];

export default function SixLimbs() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg anga-svg" viewBox="0 0 260 225" aria-hidden="true">
          <path className="anga-body" d="M130 104c-34 0-44 16-46 40l-8 30c-34 4-52 14-46 26 8 14 60 14 100 8 40 6 92 6 100-8 6-12-12-22-46-26l-8-30c-2-24-12-40-46-40z" />
          <path className="anga-line" d="M92 128c-6 24 8 34 34 28M168 128c6 24-8 34-34 28M58 198c30-20 60-14 82 0M202 198c-30-20-60-14-82 0" />
          <path className="anga-body" d="M130 34c-20 0-28 14-28 32 0 20 12 36 28 36s28-16 28-36c0-18-8-32-28-32z" />
          <circle className="anga-body" cx="130" cy="28" r="11" />
          <path className="anga-line" d="M114 61c4-4 10-4 13 0M133 61c3-4 9-4 13 0M130 64v10l-4 2M122 87c5 4 11 4 16 0M102 66c-6-2-7 12 1 13M158 66c6-2 7 12-1 13" />
          <circle key={selected} className="anga-spot" cx={item.spot[0]} cy={item.spot[1]} r={item.spot[2]} />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'वेद म्हणजे एक पुरुष, आणि त्याची सहा अंगे. कोणते काय करते?' : 'The Veda as a person with six limbs. What does each one do?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'अंग निवडा' : 'Choose a limb'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel anga-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="anga-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'पाणिनीय शिक्षेतल्या दोन श्लोकांप्रमाणे. चित्र आमचे.'
          : 'Following two verses in the Pāṇinīya Śikṣā. The drawing is ours.'}
      </figcaption>
    </figure>
  );
}
