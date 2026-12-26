'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { n: 1, en: ['A letter', 'March 2: “Dear Friend”', 'That is how he addresses the Viceroy, and tells him exactly what he is going to do. No secrets. Salt was taxed, and even the poorest needs it.'],
    mr: ['पत्र', '२ मार्च: ‘प्रिय मित्र’', 'गांधीजींनी व्हाइसरॉयला असेच लिहिले, आणि आपण नेमके काय करणार तेही सांगून टाकले. काहीच लपवले नाही. मिठावर कर होता, आणि मीठ तर सर्वांत गरिबालाही लागतेच.'] },
  { n: 3, en: ['Departure', 'March 12: seventy-eight people', 'At half past six in the morning they set out from Sabarmati. He is sixty, has a stick, and walks faster than many of the younger ones.'],
    mr: ['प्रस्थान', '१२ मार्च: अठ्ठ्याहत्तर जण', 'सकाळी साडेसहाला साबरमतीहून निघाले. वय साठ, हातात काठी, आणि चाल तरुणांनाही मागे टाकणारी!'] },
  { n: 6, en: ['On the road', 'Twenty-four days, some 385 kilometres', 'In every village he speaks, spins, and asks the headmen to resign. The procession grows and grows. The world’s newspapers follow.'],
    mr: ['वाटेत', 'चोवीस दिवस, साधारण ३८५ किलोमीटर', 'प्रत्येक गावात ते बोलतात, सूत कातात, आणि पाटलांना राजीनामा द्यायला सांगतात. रांग वाढतच जाते. जगभरची वर्तमानपत्रे मागोवा घेत राहतात.'] },
  { n: 9, en: ['Dandi', 'April 6: he bends down', 'A little salty mud from the beach. That was all. And with that the law was broken.'],
    mr: ['दांडी', '६ एप्रिल: ते खाली वाकतात', 'किनाऱ्यावरचा चिमूटभर खारट चिखल. बस्, एवढेच. आणि कायदा मोडला.'] },
  { n: 14, en: ['And then', 'Everybody makes salt', 'Along the whole coast, women in front. Some 60,000 were arrested that year. The tax remained for the time being, but the fear was gone.'],
    mr: ['त्यानंतर', 'सगळेच मीठ करू लागले', 'सगळ्या किनाऱ्यावर, आणि स्त्रिया पुढे. त्या वर्षी साधारण साठ हजार जणांना अटक झाली. कर लगेच गेला नाही, पण भीती गेली.'] },
];

export default function HandfulOfSalt() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg mith-svg" viewBox="0 0 290 180" aria-hidden="true">
          <path className="mith-sea" d="M0 140C30 132 50 148 80 140S130 132 160 140S230 148 290 138V180H0Z" />
          <path className="mith-beach" d="M0 118C80 108 200 128 290 112V142C230 150 190 142 160 142S110 134 80 142S30 134 0 142Z" />
          {Array.from({ length: item.n }, (_, i) => (
            <g key={i} className={i === 0 ? 'mith-one is-first' : 'mith-one'} transform={`translate(${262 - i * 18} ${116 - (i % 2) * 4})`}>
              <circle cy="-42" r="5" />
              <path d={selected === 3 && i === 0 ? 'M0 -36C-6 -30 -8 -20 -8 0M0 -34L12 -4' : 'M0 -36V-16L-6 0M0 -16L6 0M0 -30L8 -20'} />
              {i === 0 && selected !== 3 && <path d="M10 -30L14 0" />}
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'जगातले सर्वांत बलाढ्य साम्राज्य, आणि चिमूटभर मीठ. चला सोबत.' : 'The strongest empire in the world, and a handful of salt. Walk along.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'क्षण निवडा' : 'Choose a moment'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel mith-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="mith-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? '१९३० चा वसंत. चित्रातल्या आकृती वाढत्या गर्दीची खूण आहेत, नेमकी संख्या नव्हे.'
          : 'Spring 1930. The figures stand for the growing crowd, not for exact numbers.'}
      </figcaption>
    </figure>
  );
}
