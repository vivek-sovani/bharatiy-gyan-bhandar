'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Nyāya', '“How do you know it’s there?”', 'By seeing, by inferring, by comparing, or because someone reliable said so. First check your sources.'],
    mr: ['न्याय', '‘तो आहे, हे कशावरून?’', 'पाहून, अनुमानाने, तुलनेने, की विश्वासू माणसाने सांगितले म्हणून? आधी पुरावा तपासा.'] },
  { en: ['Vaiśeṣika', '“What is it made of?”', 'Break it, and break the pieces again. In the end there must be something that can’t be divided.'],
    mr: ['वैशेषिक', '‘तो कशाचा बनला आहे?’', 'फोडा, तुकडेही फोडा. शेवटी असे काहीतरी उरायलाच हवे, जे फोडता येत नाही.'] },
  { en: ['Sāṅkhya', '“Where was it yesterday?”', 'In the clay. Nothing comes from nothing. The potter only brings out what was already there.'],
    mr: ['सांख्य', '‘काल तो कुठे होता?’', 'मातीत. शून्यातून काही होत नाही. जे आधीच होते, तेच कुंभार बाहेर काढतो.'] },
  { en: ['Yoga', '“Is the one who looks at rest?”', 'With a restless mind you don’t see the pot but your worries. So first let the mind grow still.'],
    mr: ['योग', '‘पाहणारा शांत आहे का?’', 'मन अस्वस्थ असेल, तर मडके दिसत नाही, चिंता दिसतात. म्हणून आधी मन शांत करा.'] },
  { en: ['Mīmāṃsā', '“What should I do with it?”', 'A sentence is there to be acted on. “Bring the pot!” Whoever understands it brings the pot.'],
    mr: ['मीमांसा', '‘याचे करायचे काय?’', 'वाक्य कृतीसाठी असते. ‘मडके आण!’ ज्याला कळले, तो मडके आणतो.'] },
  { en: ['Vedānta', '“Is it anything but clay?”', 'Pot, bowl, lamp: these are names. What is real in all of them is the clay, says the Chāndogya-upaniṣad.'],
    mr: ['वेदांत', '‘मातीशिवाय त्यात आहे काय?’', 'मडके, वाटी, पणती ही नावे. या सगळ्यांत खरी आहे ती माती, असे छांदोग्य उपनिषद म्हणते.'] },
];

export default function OnePotSixQuestions() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg ghat-svg" viewBox="0 0 240 200" aria-hidden="true">
          <path className="fg-line" d="M20 180H220" />
          {selected !== 1 && selected !== 2 && <path className="ghat-pot" d="M96 62H144V72C142 80 170 92 172 128C173 158 152 178 120 178S67 158 68 128C70 92 98 80 96 72Z" />}
          {selected === 0 && <g><path className="fg-line" d="M176 40C190 24 214 24 228 40C214 56 190 56 176 40Z" /><circle className="fg-ink" cx="202" cy="40" r="7" /><path className="fg-line" d="M178 52L152 74" /></g>}
          {selected === 1 && <g className="ghat-pot">{[[70, 160, 15], [104, 164, 12], [134, 160, 14], [164, 166, 10], [88, 134, 10], [118, 132, 9], [146, 134, 8], [102, 110, 6], [128, 108, 5], [116, 90, 3.5], [122, 74, 2]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}</g>}
          {selected === 2 && <g><path className="ghat-pot" d="M50 180C52 134 82 122 120 122S188 134 190 180Z" /><path className="ghat-hint" d="M104 134H136C134 142 150 146 150 160C150 172 138 176 120 176S90 172 90 160C90 146 106 142 104 134Z" /></g>}
          {selected === 3 && <g><path className="fg-line" d="M30 40Q40 30 50 40T70 40T90 40M150 40H214" /><path className="fg-redline" d="M112 40H134M126 33L135 40L126 47" /></g>}
          {selected === 4 && <path className="fg-redline" d="M178 128H222M210 116L223 128L210 140M96 40H144M132 30L145 40L132 50" />}
          {selected === 5 && <g><path className="ghat-pot" d="M22 154H60C60 170 52 178 41 178S22 170 22 154ZM184 160C190 158 214 158 222 164C218 176 206 178 200 178S186 174 184 160Z" /><path className="fg-fire" d="M218 142C210 154 212 160 218 160S226 154 218 142Z" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक मातीचे मडके. सहा दर्शने त्याकडे बघतात.' : 'One clay pot. Six schools look at it.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'दर्शन निवडा' : 'Choose a school'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel ghat-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="ghat-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मडके हे भारतीय तत्त्वज्ञांचे खरेच लाडके उदाहरण. प्रश्न आम्ही थोडक्यात मांडले आहेत.'
          : 'The pot really is the favourite example of Indian philosophers. The questions are shortened by us.'}
      </figcaption>
    </figure>
  );
}
