'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };
type Share = { id: string; parts: number; color: string; name: Text; note: Text };

// The division of a year's income in Śukranīti, chapter 1, in twenty-fourths.
const SHARES: Share[] = [
  {
    id: 'treasury', parts: 12, color: 'var(--ac-ethics)',
    name: { en: 'Treasury', mr: 'तिजोरी' },
    note: { en: 'Half of everything is put away before anyone is tempted to spend it.', mr: 'निम्मे उत्पन्न थेट तिजोरीत. ते खर्चासाठी नाही, शिल्लक म्हणून.' },
  },
  {
    id: 'army', parts: 6, color: 'var(--ac-order)',
    name: { en: 'Army', mr: 'सैन्य' },
    note: { en: 'A quarter of the income, and the largest single expense.', mr: 'उत्पन्नाचा चौथा हिस्सा. खर्चातला सर्वांत मोठा वाटा हाच.' },
  },
  {
    id: 'heads', parts: 2, color: 'var(--ac-liberation)',
    name: { en: 'Village heads', mr: 'गावचे प्रमुख' },
    note: { en: 'One part in twelve goes to those who run the villages.', mr: 'गावाचा कारभार पाहणाऱ्यांसाठी बारावा हिस्सा.' },
  },
  {
    id: 'charity', parts: 1, color: 'var(--ac-mind)',
    name: { en: 'Charity', mr: 'दानधर्म' },
    note: { en: 'One coin in twenty-four is given away.', mr: 'चोवीस नाण्यांतले एक दानासाठी.' },
  },
  {
    id: 'people', parts: 1, color: 'var(--ac-knowledge)',
    name: { en: 'The people', mr: 'प्रजा' },
    note: { en: 'One coin for the enjoyment of the public.', mr: 'लोकांच्या करमणुकीसाठी आणि आनंदासाठी एक नाणे.' },
  },
  {
    id: 'officers', parts: 1, color: 'var(--ink-soft)',
    name: { en: 'Officers', mr: 'अधिकारी' },
    note: { en: 'One coin pays the officials.', mr: 'अधिकाऱ्यांच्या पगारासाठी एक नाणे.' },
  },
  {
    id: 'king', parts: 1, color: 'var(--maroon)',
    name: { en: 'The king himself', mr: 'स्वतः राजा' },
    note: { en: 'One coin for the king’s own use: the same as for charity.', mr: 'राजाच्या स्वतःच्या खर्चाला एकच नाणे. दानधर्माला जितके, तितकेच.' },
  },
];

const COINS = SHARES.flatMap((s, share) => Array.from({ length: s.parts }, () => share));

export default function KingsPurse() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(SHARES.length - 1);
  const share = SHARES[selected];
  const num = (n: number) => n.toLocaleString(mr ? 'mr-IN' : 'en-IN');

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg purse-svg" viewBox="0 0 312 212" aria-hidden="true">
          {COINS.map((s, i) => (
            <g key={i} className="wheel-season" style={{ color: SHARES[s].color }} onClick={() => setSelected(s)}
              transform={`translate(${31 + (i % 6) * 50} ${31 + Math.floor(i / 6) * 50})`}>
              <circle r={20} className={s === selected ? 'purse-coin is-on' : 'purse-coin'} />
              <circle r={14} className="purse-rim" />
              {s === selected && <circle r={23.5} className="wheel-pick" />}
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'एक वाटा निवडा' : 'Choose a share'}>
            {SHARES.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                <span className="lotus-dot" style={{ background: s.color }} />{s.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel purse-panel" aria-live="polite">
            <h3>{share.name[lang]}</h3>
            <p className="purse-sum">{mr ? `२४ पैकी ${num(share.parts)}` : `${num(share.parts)} of 24`}</p>
            <p>{share.note[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'शुक्रनीतीच्या पहिल्या अध्यायातला वर्षाच्या उत्पन्नाचा हिशेब: १/१२, ३/१२, चार वेळा १/२४ आणि उरलेले निम्मे. राजाने काय करावे, हे इथे सांगितले आहे; एखाद्या राज्याचा हा खरा जमाखर्च नव्हे.'
          : 'How the first chapter of the Śukranīti divides a year’s income: 1/12, 3/12, four shares of 1/24 and the remaining half. This is advice to a king, not the accounts of a real kingdom.'}
      </figcaption>
    </figure>
  );
}
