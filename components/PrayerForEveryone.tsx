'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { n: 2, en: ['For the wicked', 'जे खळांची व्यंकटी सांडो', 'He doesn’t ask that bad people be destroyed. He asks that their crookedness fall away, and that they come to like doing good.'],
    mr: ['दुष्टांसाठी', 'जे खळांची व्यंकटी सांडो', 'दुष्टांचा नाश होवो, असे ते मागत नाहीत. त्यांच्या मनातला वाकडेपणा जावो, आणि त्यांना चांगले वागायची गोडी लागो, असे मागतात.'] },
  { n: 4, en: ['For all living beings', 'भूतां परस्परे जडो मैत्र जिवाचे', 'May friendship of the heart bind all beings to one another. Not only people: all beings.'],
    mr: ['सगळ्या जिवांसाठी', 'भूतां परस्परे जडो मैत्र जिवाचे', 'सगळ्यांची एकमेकांशी जिवाभावाची मैत्री होवो. फक्त माणसांची नाही, सगळ्याच जिवांची.'] },
  { n: 6, en: ['For the world', 'दुरिताचे तिमिर जावो', 'May the darkness of wrong go, and may the world see the sun of its own dharma.'],
    mr: ['जगासाठी', 'दुरिताचे तिमिर जावो', 'पापाचा अंधार जावो, आणि जगाला स्वधर्माचा सूर्य दिसो.'] },
  { n: 8, en: ['For each and every wish', 'जो जे वांछील तो ते लाहो', 'Whatever anyone longs for, may they receive it. Can one be more generous than that?'],
    mr: ['प्रत्येकाच्या इच्छेसाठी', 'जो जे वांछील तो ते लाहो', 'ज्याला जे हवे, ते त्याला मिळो. याहून मोठे मन कोणाचे असणार?'] },
  { n: 10, en: ['For himself?', 'येणे वरे ज्ञानदेवो सुखिया झाला', 'Nothing! In the last line his guru says, “This gift shall be given.” And with that alone Jñāndev is happy.'],
    mr: ['स्वतःसाठी?', 'येणे वरे ज्ञानदेवो सुखिया झाला', 'काहीच नाही! शेवटी गुरू म्हणतात, ‘हा दानपसावो होईल.’ आणि तेवढ्यानेच ज्ञानदेव सुखी होतात.'] },
];

export default function PrayerForEveryone() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg pasay-svg" viewBox="0 0 280 210" aria-hidden="true">
          <rect width="280" height="210" rx="12" className="pasay-night" />
          <circle cx="140" cy="105" r={30 + item.n * 9} className="pasay-glow" />
          {Array.from({ length: 10 }, (_, i) => {
            const a = (-90 + i * 36) * Math.PI / 180;
            return (
              <g key={i} className={i < item.n ? 'pasay-diya is-lit' : 'pasay-diya'} transform={`translate(${(140 + 98 * Math.cos(a)).toFixed(1)} ${(108 + 72 * Math.sin(a)).toFixed(1)})`}>
                <path className="pasay-flame" d="M0 -20C7 -10 6 -3 0 -2C-6 -3 -7 -10 0 -20Z" />
                <path className="pasay-bowl" d="M-14 -2H14C12 9 -12 9 -14 -2Z" />
              </g>
            );
          })}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ज्ञानेश्वरी पूर्ण झाली, आणि आता ज्ञानेश्वर प्रसाद मागतात. पण कोणासाठी?' : 'The Jñāneśvarī is finished, and Jñāneśvar may ask for a gift. For whom does he ask?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'कोणासाठी ते निवडा' : 'Choose for whom'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel pasay-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="pasay-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'ज्ञानेश्वरीच्या शेवटच्या ‘पसायदाना’तून. प्रत्येक मागण्याबरोबर दिवे वाढत जातात.'
          : 'From the Pasāydān, the closing prayer of the Jñāneśvarī. With each wish more lamps are lit.'}
      </figcaption>
    </figure>
  );
}
