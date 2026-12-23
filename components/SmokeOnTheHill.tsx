'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. Claim', '“There is fire on the hill”', 'Pratijñā. Nobody sees the fire. So one has to give reasons.'],
    mr: ['१. प्रतिज्ञा', '‘त्या डोंगरावर आग आहे’', 'आग कोणालाच दिसत नाही. म्हणून कारण द्यावे लागेल.'] },
  { en: ['2. Reason', '“Because there’s smoke”', 'Hetu. This much everybody can see.'],
    mr: ['२. हेतू', '‘कारण धूर दिसतो’', 'एवढे तर सगळ्यांनाच दिसते.'] },
  { en: ['3. Example', '“Where there’s smoke there’s fire, as in the kitchen”', 'Udāharaṇa. Here comes the general rule, with a case all know.'],
    mr: ['३. उदाहरण', '‘धूर तिथे आग, जसे स्वयंपाकघरात’', 'सर्वसाधारण नियम इथे येतो, सर्वांना माहीत असलेल्या उदाहरणासह.'] },
  { en: ['4. Application', '“This hill is like that too”', 'Upanaya. The rule is applied to the case at hand.'],
    mr: ['४. उपनय', '‘हा डोंगरही तसाच’', 'नियम समोरच्या प्रसंगाला लावला.'] },
  { en: ['5. Conclusion', '“So there is fire on it”', 'Nigamana. Now the claim has been proved.'],
    mr: ['५. निगमन', '‘म्हणून त्यावर आग आहे’', 'आता प्रतिज्ञा सिद्ध झाली.'] },
  { en: ['And if it was mist?', 'Hetvābhāsa', 'Then the reason only looked like a reason. Nyāya collected such traps and gave each a name.'],
    mr: ['आणि ते धुके असेल तर?', 'हेत्वाभास', 'मग कारण फक्त कारणासारखे दिसत होते. न्यायाने असे सापळे गोळा केले आणि प्रत्येकाला नाव दिले.'] },
];

export default function SmokeOnTheHill() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dhoor-svg" viewBox="0 0 300 200" aria-hidden="true">
          <path className="fg-leaf" d="M0 184L60 118L104 154L186 66L300 184Z" /><path className="fg-line" d="M0 184H300" />
          {selected !== 5 && selected > 0 && <path className="dhoor-smoke" d="M186 66C172 50 200 42 186 26S196 8 206 4C232 12 214 26 222 38S208 56 196 68Z" />}
          {selected === 0 && <text className="fg-ask" x="196" y="52" textAnchor="middle">?</text>}
          {(selected === 2 || selected === 3) && <g><rect className="fg-paper" x="10" y="14" width="104" height="82" rx="8" stroke="currentColor" strokeWidth="2" /><path className="fg-wood" d="M34 88V72H52V88ZM74 88V72H92V88Z" /><path className="fg-fire" d="M63 60C52 76 54 88 63 88S74 76 63 60Z" /><path className="fg-ink" d="M38 60H88V68H38Z" /><path className="dhoor-smoke" d="M60 50C52 42 66 36 60 24C72 28 70 40 76 50Z" /></g>}
          {selected === 3 && <path className="fg-redline" d="M120 54H166M154 44L167 54L154 64" />}
          {selected === 4 && <path className="fg-fire" d="M192 44C172 72 178 92 192 94S214 74 192 44Z" />}
          {selected === 5 && <g className="dhoor-mist"><ellipse cx="170" cy="74" rx="72" ry="13" /><ellipse cx="220" cy="98" rx="74" ry="14" /><ellipse cx="120" cy="106" rx="62" ry="12" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'जे दोघांनाही दिसत नाही, ते दुसऱ्याला पटवायचे कसे?' : 'How do you convince someone of something neither of you can see?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पुरावा पाहा' : 'Follow the proof'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel dhoor-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="dhoor-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'न्यायाचे नेहमीचे उदाहरण, पाच पायऱ्यांत.'
          : 'The standard example of Nyāya, in five steps.'}
      </figcaption>
    </figure>
  );
}
