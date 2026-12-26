'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { digits: [3, 5], en: ['35', 'Three tens, five ones', 'No column is empty, so there is no problem. Any way of writing can manage this.'],
    mr: ['३५', 'तीन दशक, पाच एकक', 'एकही रकाना रिकामा नाही, म्हणून अडचणच नाही. हे कोणत्याही पद्धतीत लिहिता येते.'] },
  { digits: [3, 0, 5], en: ['305', 'The tens are empty', 'Leave the gap out and you get 35. Someone owes you 305 and wants to pay 35! So a dot is put there: “nothing here, but keep the place.”'],
    mr: ['३०५', 'दहाचा रकाना रिकामा', 'ती जागा वगळली, तर उरतात ३५. म्हणजे ३०५ रुपयांऐवजी समोरचा ३५ च देणार! म्हणून तिथे ठिपका: ‘इथे काही नाही, पण जागा राखून ठेवा.’'] },
  { digits: [3, 5, 0], en: ['350', 'Empty at the end', 'Here you do not even see the gap. Does 35 mean thirty-five or three hundred and fifty? Without a sign you have to guess.'],
    mr: ['३५०', 'शेवटी रिकामी जागा', 'इथे तर रिकामी जागा दिसतही नाही. ३५ म्हणजे पस्तीस, की साडेतीनशे? खूण नसेल, तर अंदाजच करावा लागेल.'] },
  { digits: [3, 0, 0, 5], en: ['3005', 'Two gaps side by side', 'Is that one gap or two? With the eye it is hard to say. With two dots every child can read it.'],
    mr: ['३००५', 'शेजारी-शेजारी दोन रिकाम्या जागा', 'जागा एक सुटली आहे की दोन? नुसते पाहून सांगणे कठीण. दोन ठिपके दिले, की लहान मूलही वाचते.'] },
  { digits: [0], en: ['5 − 5', 'The dot stands alone', 'Now it no longer keeps a place for anyone. It is the answer itself. With this step the sign turns into a number.'],
    mr: ['५ − ५', 'ठिपका एकटाच उभा', 'आता तो कोणाची जागा राखत नाही. तो स्वतःच उत्तर आहे! या एका पावलाने खुणेची संख्या झाली.'] },
];

export default function DotInTheGap() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;
  const num = (x: string) => (mr ? x.replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : x);

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg rikami-svg" viewBox="0 0 260 200" aria-hidden="true">
          <g key={selected}>
            {item.digits.map((d, i) => (
              <g key={i} transform={`translate(${130 + (i - (item.digits.length - 1) / 2) * 60} 0)`}>
                <rect className="rikami-column" x="-25" y="14" width="50" height="120" rx="6" />
                {Array.from({ length: d }, (_, k) => <circle key={k} className="rikami-pebble" cx="0" cy={122 - k * 21} r="9" />)}
                {d === 0 ? <circle className="rikami-dot" cx="0" cy="166" r="8" /> : <text className="rikami-num" y="178">{num(String(d))}</text>}
              </g>
            ))}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'खडे रकान्यांत ठेवले आहेत: एकं, दहं, शतं. रिकाम्या रकान्याखाली काय लिहाल?' : 'Pebbles in columns: ones, tens, hundreds. What do you write under an empty column?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'संख्या निवडा' : 'Choose a number'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel rikami-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="rikami-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'बख्शाली हस्तलिखितात शून्य असेच ठिपक्याने लिहिले आहे. गोल ० नंतर आला.'
          : 'The dot is how zero is written in the Bakhshālī manuscript. The round 0 came later.'}
      </figcaption>
    </figure>
  );
}
