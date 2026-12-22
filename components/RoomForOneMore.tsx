'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const STEPS: { name: Text; who: Text; text: Text; verse?: string; sense?: Text }[] = [
  {
    name: { en: 'One', mr: 'एक' }, who: { en: 'Poykai lies down', mr: 'पोयगै आडवा होतो' },
    text: { en: 'A stormy night at Tirukkōvalūr. A traveller finds shelter in a narrow passage. There is just enough room for one person to lie down.', mr: 'तिरुक्कोवलूर गाव, वादळी रात्र. एका वाटसरूला एका अरुंद बोळकांडीत आसरा मिळतो. एकाला आडवे होता येईल, एवढीच जागा.' },
  },
  {
    name: { en: 'Two', mr: 'दोन' }, who: { en: 'Pūtam comes: they sit', mr: 'भूतम् येतो: दोघे बसतात' },
    text: { en: 'There is a knock. “Is there room?” The first man gets up. “Where one can lie, two can sit. Come in.”', mr: 'कोणीतरी दार वाजवते. “जागा आहे का?” पहिला उठून बसतो. “एक झोपू शकतो तिथे दोघे बसू शकतात. या आत.”' },
  },
  {
    name: { en: 'Three', mr: 'तीन' }, who: { en: 'Pēy comes: they stand', mr: 'पेय् येतो: तिघे उभे राहतात' },
    text: { en: 'Another knock. Now both get to their feet. “Where two can sit, three can stand. Come in.” They talk of Viṣṇu while the rain pours down.', mr: 'पुन्हा दार वाजते. आता दोघेही उभे राहतात. “दोघे बसू शकतात तिथे तिघे उभे राहू शकतात. या.” बाहेर पाऊस कोसळतो आहे, आणि आत विष्णूच्या गोष्टी रंगल्या आहेत.' },
  },
  {
    name: { en: 'A fourth?', mr: 'आणि चौथा?' }, who: { en: 'Somebody is pressing in', mr: 'कोणीतरी दाटीने उभे आहे' },
    text: { en: 'Suddenly it is crowded. Someone else is here, but it is too dark to see. So two of them light lamps, made of words, and the third sees who it is.', mr: 'अचानक दाटी वाटू लागते. आणखी कोणीतरी आले आहे, पण अंधारात दिसत नाही. मग दोघे दिवे लावतात, शब्दांचे. आणि कोण आले आहे, ते तिसऱ्याला दिसते.' },
    verse: 'வையம் தகளியா வார்கடலே நெய்யாக\nஅன்பே தகளியா ஆர்வமே நெய்யாக\nதிருக்கண்டேன் பொன்மேனி கண்டேன்',
    sense: { en: '“The earth is my lamp, the ocean its ghee.” “Love is my lamp, longing its ghee.” “I see the Goddess, I see the golden form!”', mr: '“पृथ्वी ही पणती, सागर हे तिचे तूप.” “प्रेम ही पणती, ओढ हे तिचे तूप.” “लक्ष्मी दिसली, ती सोनेरी काया दिसली!”' },
  },
];

const ink = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

function Standing({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><circle cx={0} cy={132} r={11} fill="currentColor" /><path d="M0 145 V196 M0 196 L-8 238 M0 196 L8 238 M-12 178 L0 156 L12 178" {...ink} /></g>;
}

function Sitting({ x, flip }: { x: number; flip?: boolean }) {
  return <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}><circle cx={0} cy={172} r={11} fill="currentColor" /><path d="M0 185 V222 M0 222 C14 212 22 220 24 236 H-14 C-14 226 -8 222 0 222 M0 196 L16 214" {...ink} /></g>;
}

export default function RoomForOneMore() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [step, setStep] = useState(0);
  const now = STEPS[step];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg porch-svg" viewBox="0 0 360 270" aria-hidden="true">
          {[20, 52, 84, 276, 308, 340].map((x, i) => (
            <path key={x} className="porch-rain" d={`M${x} ${30 + (i % 3) * 16} l-8 26 M${x - 6} ${104 + (i % 2) * 20} l-8 26 M${x} ${180 + (i % 3) * 10} l-8 26`} />
          ))}
          <path className="porch-wall" d="M104 82 L180 30 L256 82 V242 H104 Z" />
          {step === 3 && (
            <g className="porch-light">
              <circle cx={180} cy={160} r={74} />
              <path d="M180 82 C202 82 210 98 206 116 C232 128 236 168 230 240 H130 C124 168 128 128 154 116 C150 98 158 82 180 82 Z" />
              <path d="M160 88 L166 62 L180 76 L194 62 L200 88 Z" />
            </g>
          )}
          <g className="porch-people">
            {step === 0 && <g><circle cx={128} cy={224} r={11} fill="currentColor" /><path d="M142 226 H200 L236 236 M200 226 L234 228 M156 226 L170 238" {...ink} /></g>}
            {step === 1 && <><Sitting x={138} /><Sitting x={222} flip /></>}
            {step >= 2 && <><Standing x={130} /><Standing x={180} /><Standing x={230} /></>}
          </g>
          {step === 3 && [155, 205].map((x) => <g key={x} className="porch-lamp"><path d={`M${x - 9} 226 H${x + 9} L${x + 5} 234 H${x - 5} Z`} /><path d={`M${x} 206 C${x + 7} 216 ${x + 5} 224 ${x} 224 C${x - 5} 224 ${x - 7} 216 ${x} 206 Z`} /></g>)}
          <path className="porch-roof" d="M92 90 L180 28 L268 90 M104 82 V242 M256 82 V242 M70 242 H290" />
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'किती जण?' : 'How many people?'}>
            {STEPS.map((s, i) => (
              <button key={s.name.en} type="button" className="lotus-key wheel-key" aria-pressed={i === step} onClick={() => setStep(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel porch-panel" aria-live="polite">
            <h3>{now.who[lang]}</h3>
            <p className="porch-text">{now.text[lang]}</p>
            {now.verse && <p className="porch-verse" lang="ta">{now.verse}</p>}
            {now.sense && <p>{now.sense[lang]}</p>}
          </div>
          {step < 3 && <button type="button" className="cipher-back" onClick={() => setStep(step + 1)}>{mr ? 'दार वाजते आहे…' : 'There is a knock…'}</button>}
        </div>
      </div>
      <figcaption>
        {mr
          ? 'पहिल्या तीन आळवारांच्या भेटीची पारंपरिक आख्यायिका. शेवटी तिघांच्या तीन काव्यांच्या सुरुवातीचे शब्द तमिळमध्ये दिले आहेत.'
          : 'The traditional story of how the first three Āḻvārs met. At the end are the opening words of their three poems, in Tamil.'}
      </figcaption>
    </figure>
  );
}
