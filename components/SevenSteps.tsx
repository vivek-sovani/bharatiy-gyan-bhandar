'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. For food', 'Food', 'The first wish is quite down to earth: may there always be enough to eat in our house.'],
    mr: ['१. अन्नासाठी', 'अन्न', 'पहिली इच्छा अगदी रोजची: आपल्या घरात कधी अन्नाची कमतरता नसो.'] },
  { en: ['2. For strength', 'Strength', 'Food alone is not enough. It should also give vigour.'],
    mr: ['२. बळासाठी', 'बळ', 'नुसते अन्न असून भागत नाही. त्यातून अंगात ताकदही यायला हवी.'] },
  { en: ['3. For prosperity', 'Prosperity', 'May what we have increase. In those days that meant above all cattle.'],
    mr: ['३. भरभराटीसाठी', 'भरभराट', 'आपल्याकडे आहे ते वाढत जावो. त्या काळी संपत्ती म्हणजे आधी गाई-गुरे.'] },
  { en: ['4. For well-being', 'Well-being', 'Wealth without peace of mind is of little use. The fourth step is for happiness.'],
    mr: ['४. सुखासाठी', 'सुख', 'पैसा आहे, पण मनाला स्वास्थ्य नाही, तर उपयोग काय? चौथे पाऊल सुखासाठी.'] },
  { en: ['5. For children', 'Children', 'May the house be full of children’s voices.'],
    mr: ['५. मुलाबाळांसाठी', 'मुलेबाळे', 'घर मुलांच्या आवाजाने भरलेले राहो.'] },
  { en: ['6. For the seasons', 'The seasons', 'Summer, rain, winter: may we go through all of them together, year after year.'],
    mr: ['६. ऋतूंसाठी', 'ऋतू', 'उन्हाळा, पाऊस, थंडी. वर्षामागून वर्षे सगळे ऋतू आपण बरोबर पाहू.'] },
  { en: ['7. Be my friend!', 'Friendship', 'After six wishes comes something else. Not “be obedient”, not “be mine”, but: “With this seventh step, be my friend.”'],
    mr: ['७. माझी सखी हो!', 'मैत्री', 'सहा इच्छा झाल्या, आणि आता काहीतरी वेगळेच. ‘माझे ऐक’ नाही, ‘माझी हो’ नाही, तर ‘या सातव्या पावलाने माझी सखी हो.’'] },
];
const STEPS = [[46, 186], [30, 140], [46, 92], [88, 58], [140, 50], [190, 72], [222, 116]];

export default function SevenSteps() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg pavle-svg" viewBox="0 0 260 220" aria-hidden="true">
          <path className="pavle-pit" d="M96 176h76l-10 22h-56z" />
          <path className="pavle-fire" d="M134 108c4 20 26 28 22 50-2 12-12 18-22 18s-21-7-22-19c-1-13 9-16 11-28 5 4 6 8 6 12 6-8 8-18 5-33z" />
          <path className="pavle-path" d={`M${STEPS.map((s) => s.join(' ')).join('L')}`} />
          {STEPS.map(([x, y], i) => (
            <g key={i} className={i === selected ? 'pavle-step is-now' : i < selected ? 'pavle-step is-done' : 'pavle-step'}>
              <circle cx={x} cy={y} r="17" />
              <text x={x} y={y + 6}>{mr ? '१२३४५६७'[i] : i + 1}</text>
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'अग्नीपाशी सात पावले. प्रत्येक पावलाला कोणती इच्छा?' : 'Seven steps by the fire. What is wished for at each?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पाऊल निवडा' : 'Choose a step'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel pavle-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="pavle-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'आश्वलायन गृह्यसूत्राप्रमाणे. इतर शाखांत शब्द थोडे वेगळे आहेत, आणि अनेक घरांत आज अग्नीभोवती फेरे घेतात.'
          : 'After the Āśvalāyana Gṛhya-sūtra. In other schools the words differ, and in many families today the couple walks round the fire.'}
      </figcaption>
    </figure>
  );
}
