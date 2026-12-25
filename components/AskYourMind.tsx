'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { calm: 3, en: ['Everyone else is happier', 'जनीं सर्वसूखी असा कोण आहे', '“Who in this world is happy in everything? Search, O mind, and look for yourself.” (Verse 11.) He doesn’t console you, he sets you a task.'],
    mr: ['बाकी सगळे मजेत आहेत', 'जनीं सर्वसूखी असा कोण आहे', '‘विचारें मना तूंचि शोधूनि पाहें.’ (श्लोक ११) ते समजूत काढत नाहीत, शोधायला लावतात!'] },
  { calm: 1, en: ['I’m furious', 'नको रे मना क्रोध हा खेदकारी', '“No, my mind, not anger, it only brings regret.” (Verse 6.) He speaks to the mind as to a child one is fond of.'],
    mr: ['मला खूप राग आलाय', 'नको रे मना क्रोध हा खेदकारी', 'रागातून शेवटी पश्चात्तापच हाती येतो. (श्लोक ६) ‘नको रे’ म्हणताना ते मनाशी लाडक्या मुलासारखे बोलतात.'] },
  { calm: 2, en: ['Someone was nasty to me', 'मना बोलणे नीच सोशीत जावें', '“Bear with low words, and speak gently yourself.” (Verse 7.) Hard to do. That is why one repeats the verses daily.'],
    mr: ['कोणीतरी वाईट बोललं', 'मना बोलणे नीच सोशीत जावें', '‘स्वयें सर्वदा नम्र वाचे वदावें.’ (श्लोक ७) अवघड आहे. म्हणूनच हे श्लोक रोज म्हणायचे!'] },
  { calm: 4, en: ['What will remain of me?', 'देहे त्यागितां कीर्ति मागे उरावी', '“When the body goes, may a good name stay behind.” (Verse 8.) Like sandalwood, he adds: it wears away, and it pleases others.'],
    mr: ['माझं मागे काय उरणार?', 'देहे त्यागितां कीर्ति मागे उरावी', '(श्लोक ८) आणि पुढे म्हणतात, चंदनासारखे झिजावे. स्वतः झिजायचे, आणि दुसऱ्यांना सुगंध द्यायचा.'] },
  { calm: 5, en: ['I’ll start tomorrow', 'केल्याने होत आहे रे, आधी केलेचि पाहिजे', '“Things get done by doing. So first of all, do!” From the Dāsbodh. More need not be said.'],
    mr: ['उद्यापासून करतो', 'केल्याने होत आहे रे, आधी केलेचि पाहिजे', 'दासबोधातली ओळ. यापुढे काही सांगायची गरजच नाही. उठा!'] },
];

export default function AskYourMind() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg mana-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="mana-head" d="M84 190V160C52 150 40 124 44 92C50 46 88 18 134 20C182 22 212 56 210 98L228 126L210 132V154C208 168 194 170 176 166V190Z" />
          <path className="mana-thought" d={Array.from({ length: 241 }, (_, k) => {
            const a = k / 240 * Math.PI * 2;
            const wild = 6 - item.calm;
            const r = 36 + wild * 4.6 * Math.sin(a * (wild * 3 + 2)) + wild * 2 * Math.cos(a * 5);
            return `${k ? 'L' : 'M'}${(128 + r * Math.cos(a)).toFixed(1)} ${(92 + r * Math.sin(a)).toFixed(1)}`;
          }).join('') + 'Z'} />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'आज मनात काय घोळतंय? रामदासांकडे त्यासाठी एक ओळ आहे.' : 'What is going round in your head today? Rāmdās has a line for it.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'विचार निवडा' : 'Choose a thought'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel mana-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="mana-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'चार ओळी मनाच्या श्लोकांतल्या, एक दासबोधातली. श्लोकांचे क्रमांक नेहमीच्या प्रतींप्रमाणे.'
          : 'Four lines from the Manāce Ślok, one from the Dāsbodh. The verse numbers follow the usual editions.'}
      </figcaption>
    </figure>
  );
}
