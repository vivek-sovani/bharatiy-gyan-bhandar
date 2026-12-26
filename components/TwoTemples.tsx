'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const STEPS: { name: Text; title: Text; text: Text }[] = [
  { name: { en: 'No money', mr: 'पैसे नाहीत' }, title: { en: 'A temple costs a fortune', mr: 'मंदिराला लागतो पैसा' }, text: { en: 'Pūcalār of Niṉṟavūr wants to build a temple for Śiva. He asks everywhere, but nobody gives him anything. In Kāñcī the king has begun one too, and he has all the gold he needs.', mr: 'निन्ऱवूरच्या पूसलारांना शिवाचे मंदिर बांधायचे आहे. ते सगळीकडे मागून पाहतात, पण कोणी काही देत नाही. तिकडे कांचीत राजानेही मंदिर बांधायला घेतले आहे, आणि त्याच्याकडे हवे तेवढे सोने आहे.' } },
  { name: { en: 'Foundation', mr: 'पाया' }, title: { en: 'So he starts in his mind', mr: 'मग ते मनातच सुरुवात करतात' }, text: { en: 'He sits under a tree and thinks of money until he has enough. Then he thinks of stone, timber and good workmen, and picks a lucky day to lay the foundation.', mr: 'ते झाडाखाली बसतात, आणि पुरेसे पैसे जमेपर्यंत पैशांचा विचार करतात. मग दगड, लाकूड आणि चांगले कारागीर मनात आणतात, आणि मुहूर्त पाहून पाया घालतात.' } },
  { name: { en: 'Stone by stone', mr: 'दगडावर दगड' }, title: { en: 'No short cuts', mr: 'घाई मुळीच नाही' }, text: { en: 'He works even at night. Every pillar is carved, every wall plastered, a well is dug and a pond lined with stone. It takes him as long as a real temple would.', mr: 'ते रात्रीही काम करतात. एकेक खांब कोरतात, एकेक भिंत लिंपतात, विहीर खणतात, तलाव बांधतात. खऱ्या मंदिराला लागावा तेवढाच वेळ त्यांना लागतो.' } },
  { name: { en: 'Same day', mr: 'एकच मुहूर्त' }, title: { en: 'Both are ready', mr: 'दोन्ही मंदिरे तयार' }, text: { en: 'He puts the pinnacle on the tower and chooses the day for the consecration. As it happens, the king has chosen the very same day. To whom will Śiva go?', mr: 'शिखरावर कळस चढतो, आणि ते प्रतिष्ठेचा दिवस ठरवतात. नेमका तोच दिवस राजानेही ठरवलेला असतो. आता शिव कोणाकडे जाणार?' } },
  { name: { en: 'Śiva decides', mr: 'शिव ठरवतो' }, title: { en: '“Come another day”', mr: '“तुझा मुहूर्त पुढे ढकल”' }, text: { en: 'Śiva appears in the king’s dream. “Put yours off. Tomorrow I am going to the temple that Pūcalār has built.” The king hurries to Niṉṟavūr to see it. There is no building there. There is only a poor man with his eyes closed, and the king bows to him.', mr: 'शिव राजाच्या स्वप्नात येतो. “तुझा कार्यक्रम पुढे ढकल. उद्या मी पूसलारने बांधलेल्या मंदिरात जाणार आहे.” ते मंदिर पाहायला राजा लगबगीने निन्ऱवूरला जातो. तिथे इमारत नसतेच. असतो तो डोळे मिटलेला एक गरीब माणूस. राजा त्यांच्या पाया पडतो.' } },
];

// Tiers from the ground up: half-width, top y, height.
const TIERS: [number, number, number][] = [[62, 176, 14], [50, 130, 46], [44, 108, 22], [34, 88, 20], [24, 70, 18]];

function Temple({ x, level, className }: { x: number; level: number; className: string }) {
  const shown = [0, 1, 3, 5, 5][level];
  return (
    <g className={className} transform={`translate(${x} 0)`}>
      {TIERS.slice(0, shown).map(([w, y, h]) => <rect key={y} x={-w} y={y} width={w * 2} height={h} />)}
      {shown >= 2 && <path d="M-11 176 V154 C-11 142 11 142 11 154 V176 M-36 130 V176 M36 130 V176" />}
      {shown === 5 && <path d="M-18 70 C-18 50 18 50 18 70 Z M0 55 V40" />}
      {shown === 5 && <path d="M0 40 L16 45 L0 51 Z" />}
    </g>
  );
}

export default function TwoTemples() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [step, setStep] = useState(0);
  const now = STEPS[step];
  const arrived = step === 4;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg temples-svg" viewBox="0 0 360 310" aria-hidden="true">
          <path className="temples-ground" d="M12 190 H168" />
          <Temple x={90} level={step} className="temples-stone" />
          <path className={`temples-thought${arrived ? ' is-on' : ''}`} d="M204 192 C182 180 184 146 198 134 C184 106 198 70 222 66 C226 30 290 20 306 58 C336 62 346 100 336 128 C354 146 348 182 328 192 C300 206 232 206 204 192 Z" />
          <circle className={`temples-thought${arrived ? ' is-on' : ''}`} cx={268} cy={212} r={6} />
          <circle className={`temples-thought${arrived ? ' is-on' : ''}`} cx={268} cy={226} r={4} />
          <Temple x={268} level={step} className="temples-mind" />
          {arrived && <path className="temples-moon" transform="translate(8 -4)" d="M310 66 A14 14 0 1 0 322 86 A11 11 0 1 1 310 66 Z" />}
          <g className="temples-man">
            <circle cx={268} cy={246} r={10} />
            <path d="M268 257 C256 260 254 272 256 280 H280 C282 272 280 260 268 257 Z M238 290 C242 278 294 278 298 290 Z" />
          </g>
          <g className="temples-king">
            <circle cx={90} cy={246} r={10} />
            <path d="M80 238 V227 L85 233 L90 225 L95 233 L100 227 V238 Z M90 257 C76 260 74 278 72 290 H108 C106 278 104 260 90 257 Z" />
          </g>
          <text x={90} y={306} textAnchor="middle">{mr ? 'राजा, कांची' : 'The king, Kāñcī'}</text>
          <text x={268} y={306} textAnchor="middle">{mr ? 'पूसलार' : 'Pūcalār'}</text>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'बांधकामाचा टप्पा' : 'Stage of the building'}>
            {STEPS.map((s, i) => (
              <button key={s.name.en} type="button" className="lotus-key wheel-key" aria-pressed={i === step} onClick={() => setStep(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel temples-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="temples-text">{now.text[lang]}</p>
          </div>
          {step < 4 && <button type="button" className="cipher-back" onClick={() => setStep(step + 1)}>{mr ? 'पुढे बांधा' : 'Keep building'}</button>}
        </div>
      </div>
      <figcaption>
        {mr
          ? 'बाराव्या शतकातल्या ‘पेरिय पुराणम्’मधली कथा, आमच्या शब्दांत. राजाचे मंदिर म्हणजे कांचीचे कैलासनाथ मंदिर, असे सहसा मानले जाते. ते आजही उभे आहे.'
          : 'A story from the twelfth-century Periya Purāṇam, in our own words. The king’s temple is usually taken to be the Kailāsanātha at Kāñcī, which still stands.'}
      </figcaption>
    </figure>
  );
}
