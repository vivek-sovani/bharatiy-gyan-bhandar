'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { x: 82, y: 66, r: 27, en: ['Nānak', 'The first Gurū', 'Son of an accountant from Talwandi, today in Pakistan. He wandered for years and sang while Mardānā, a Muslim, played the rabāb. Nearly a thousand hymns.'],
    mr: ['नानक', 'पहिले गुरू', 'तलवंडीच्या हिशेबनिसाचे पुत्र. हे गाव आज पाकिस्तानात आहे. त्यांनी कित्येक वर्षे प्रवास केला. ते गात, आणि मुस्लिम मरदाना रबाब वाजवत असे. त्यांच्या जवळजवळ हजार रचना आहेत.'] },
  { x: 196, y: 64, r: 38, en: ['Arjan', 'The one who gathered', 'The fifth Gurū collected the hymns, arranged them by rāga and completed the book in 1604. More than two thousand are his own.'],
    mr: ['अर्जन', 'ज्यांनी सगळे गोळा केले', 'पाचव्या गुरूंनी रचना गोळा केल्या, रागाप्रमाणे लावल्या, आणि १६०४ मध्ये ग्रंथ पुरा केला. त्यांतल्या दोन हजारांहून जास्त त्यांच्या स्वतःच्या.'] },
  { x: 134, y: 110, r: 22, en: ['Kabīr', 'A weaver from Kāśī', 'More than five hundred pieces, more than any other saint who was not a Gurū. He spares neither priest nor mullah.'],
    mr: ['कबीर', 'काशीचे विणकर', 'शीख गुरूंखेरीज इतर संतांपैकी सर्वांत जास्त रचना यांच्या, पाचशेहून अधिक. पंडित असो की मुल्ला, ते कोणालाच सोडत नाहीत!'] },
  { x: 54, y: 142, r: 14, en: ['Farīd', 'A Sufi from Pakpattan', 'A Muslim saint of the 12th to 13th century. His couplets about age and death are among the earliest poetry in Punjabi.'],
    mr: ['फरीद', 'पाकपट्टणचे सूफी', 'बाराव्या-तेराव्या शतकातले मुस्लिम संत. म्हातारपण आणि मृत्यू यांवरचे त्यांचे दोहे पंजाबीतल्या सर्वांत जुन्या कवितांपैकी आहेत.'] },
  { x: 210, y: 144, r: 12, en: ['Nāmdev', 'A tailor from Maharashtra', 'About sixty hymns by the friend of Jñāneśvar. In Ghuman in Punjab a shrine still honours him.'],
    mr: ['नामदेव', 'आपले शिंपी!', 'ज्ञानेश्वरांच्या या मित्राच्या साधारण साठ रचना. पंजाबातल्या घुमान गावी आजही त्यांचे स्मृतिस्थान आहे.'] },
  { x: 134, y: 154, r: 11, en: ['Ravidās', 'A leather-worker', 'About forty hymns. He dreams of Begampurā, a city without sorrow, taxes and fear.'],
    mr: ['रविदास', 'चर्मकार', 'साधारण चाळीस रचना. त्यांनी बेगमपुरा या नगराचे स्वप्न पाहिले. तिथे दुःख नाही, कर नाही आणि भीतीही नाही.'] },
];

export default function VoicesInOneBook() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg awaz-svg" viewBox="0 0 270 220" aria-hidden="true">
          <path className="awaz-page" d="M135 24C100 10 50 10 14 20V196C50 188 100 188 135 204C170 188 220 188 256 196V20C220 10 170 10 135 24Z" />
          <path className="awaz-spine" d="M135 24V204" />
          {ITEMS.map((it, i) => (
            <g key={i} className={i === selected ? 'awaz-voice is-now' : 'awaz-voice'}>
              <circle cx={it.x} cy={it.y} r={it.r} />
              <text x={it.x} y={it.r > 20 ? it.y + 5 : it.y + it.r + 14}>{(mr ? it.mr : it.en)[0]}</text>
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ग्रंथ एक, आवाज अनेक. कोणाला ऐकायचे?' : 'One book, many voices. Whom would you like to hear?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'आवाज निवडा' : 'Choose a voice'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel awaz-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="awaz-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'वर्तुळ जितके मोठे, तितक्या रचना जास्त. साधारण छत्तीस कवींपैकी इथे सहा आहेत. मोजणीत थोडाफार फरक आढळतो.'
          : 'The larger the circle, the more hymns. Six of the thirty-six or so contributors are shown. Counts differ slightly from source to source.'}
      </figcaption>
    </figure>
  );
}
