'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. The bow slips', '“I will not fight”', 'Arjuna has the chariot driven between the armies, and there he sees them: uncles, teachers, cousins. His hands tremble. He sits down.'],
    mr: ['१. धनुष्य गळते', '‘मी लढणार नाही’', 'अर्जुन रथ दोन्ही सैन्यांच्या मध्ये नेतो, आणि त्याला दिसतात ते काका, गुरू, भाऊ. हात थरथरतात. तो खाली बसतो.'] },
  { en: ['2. “Teach me”', 'He asks', 'This is where it turns: “I am your pupil. Teach me” (2.7). Until then he only had arguments.'],
    mr: ['२. ‘मला शिकवा’', 'तो विचारतो', 'इथे सगळे बदलते: ‘मी तुमचा शिष्य आहे. मला शिकवा’ (२.७). तोवर त्याच्याकडे फक्त युक्तिवाद होते.'] },
  { en: ['3. Three paths', 'Act, love, understand', 'For eighteen chapters Kṛṣṇa goes on answering. Work without clinging. Trust. Know who you are.'],
    mr: ['३. तीन वाटा', 'कर्म, प्रेम, ज्ञान', 'अठरा अध्याय श्रीकृष्ण उत्तरे देत राहतात. काम करा, पण फळात गुंतू नका. विश्वास ठेवा. आपण कोण, ते जाणा.'] },
  { en: ['4. “Now decide”', 'No order', '“Think it over fully, and then do as you wish” (18.63). After seven hundred verses, that is what he says.'],
    mr: ['४. ‘आता तू ठरव’', 'हुकूम नाही', '‘याचा पूर्ण विचार कर, आणि मग तुला वाटेल तसे कर’ (१८.६३). सातशे श्लोकांनंतर ते असे म्हणतात!'] },
  { en: ['5. He gets up', '“My doubt is gone”', 'Arjuna picks up the bow. Whether the war was right, the Mahābhārata goes on asking to the very end.'],
    mr: ['५. तो उठतो', '‘माझा संशय गेला’', 'अर्जुन धनुष्य उचलतो. युद्ध योग्य होते का, हा प्रश्न मात्र महाभारतात शेवटपर्यंत येत राहतो.'] },
];

export default function BetweenTwoArmies() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg ranbhu-svg" viewBox="0 0 320 200" aria-hidden="true">
          <path className="fg-line" d="M6 184H314" />
          {[0, 1, 2, 3].map((i) => <g key={i}><path className="fg-dimink" d={`M${16 + i * 18} 184V120M${304 - i * 18} 184V120M${12 + i * 18} 126L${16 + i * 18} 110L${20 + i * 18} 126ZM${300 - i * 18} 126L${304 - i * 18} 110L${308 - i * 18} 126Z`} stroke="currentColor" strokeWidth="2.4" /></g>)}
          <path className="fg-wood" d="M112 142H208V166H112Z" /><path className="fg-line" d="M134 172m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M186 172m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0" />
          <g className="fg-gold"><circle cx="186" cy="92" r="9" /><path d="M170 142C170 114 176 106 186 106S202 114 202 142Z" /></g>
          {selected < 4 ? <g className="fg-red"><circle cx={selected ? 136 : 130} cy="108" r="9" /><path d="M118 142C118 126 124 120 136 120S152 128 154 142Z" /></g> : <g className="fg-red"><circle cx="134" cy="76" r="9" /><path d="M120 142L124 92C126 86 142 86 144 92L148 142Z" /></g>}
          {selected < 4 ? <path className="fg-line" d="M84 180C92 160 116 158 126 172M84 180L126 172" /> : <path className="fg-line" d="M104 60C86 80 86 112 104 134M104 60V134M122 98H98" />}
          {selected === 1 && <text className="fg-txt" x="136" y="88">?</text>}
          {selected === 2 && <path className="fg-redline" d="M160 74V40M150 78L120 46M170 78L200 46" />}
          {selected === 3 && <path className="fg-line" d="M160 82L130 52M160 82L190 52M122 58L128 50L138 50M198 58L192 50L182 50" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'दोन सैन्यांच्या मध्ये एक रथ. पाच क्षण.' : 'A chariot between two armies. Five moments.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'अर्जुनाबरोबर चला' : 'Follow Arjuna'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel ranbhu-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="ranbhu-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'तीन वाटा ही गीतेची नंतर केलेली विभागणी. गीतेत त्या एकमेकींत गुंफलेल्या आहेत.'
          : 'The three paths are a later way of dividing the Gītā. The text itself weaves them together.'}
      </figcaption>
    </figure>
  );
}
