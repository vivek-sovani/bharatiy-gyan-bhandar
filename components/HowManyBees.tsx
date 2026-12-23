'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const GUESSES = [18, 72, 162, 288];

export default function HowManyBees() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const n = GUESSES[selected];
  const root = Math.sqrt(n / 2);
  const most = (8 * n) / 9;
  const total = root + most + 2;
  const num = (x: number) => (mr ? String(x).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(x));
  const right = total === n;
  const shown = Math.max(n, total);
  const spread = 88 / Math.sqrt(shown);
  const tone = (i: number) => (i >= n ? 'is-missing' : i < 2 ? 'is-pair' : i < 2 + root ? 'is-root' : i < total ? 'is-most' : 'is-left');

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg bhunga-svg" viewBox="-100 -100 200 200" aria-hidden="true">
          <g key={n}>
            {Array.from({ length: shown }, (_, i) => {
              const r = spread * Math.sqrt(i + 0.5);
              const a = i * 2.39996;
              return <circle key={i} className={`bhunga-bee ${tone(i)}`} cx={(r * Math.cos(a)).toFixed(2)} cy={(r * Math.sin(a)).toFixed(2)} r={(spread * 0.62).toFixed(2)} />;
            })}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">
            {mr
              ? 'भुंग्यांच्या थव्याच्या निम्म्याचे वर्गमूळ, तेवढे भुंगे मालतीवर गेले. थव्याचे ८/९ दुसरीकडे. उरली एक जोडी: तो कमळात अडकून गुणगुणतो, आणि ती बाहेर घिरट्या घालते. तर थवा केवढा?'
              : 'The square root of half a swarm of bees has flown to the jasmine. Eight ninths have gone elsewhere. One pair is left: he hums, caught inside a lotus, and she circles outside. How big is the swarm?'}
          </p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'अंदाज निवडा' : 'Choose a guess'}>
            {GUESSES.map((g, i) => (
              <button key={g} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{num(g)}</button>
            ))}
          </div>
          <div className="wheel-panel bhunga-panel" aria-live="polite">
            <h3>{right ? (mr ? 'बरोबर! एकही भुंगा उरला नाही' : 'Right! Every bee has a place') : total > n ? (mr ? `${num(total - n)} भुंगे कमी पडले` : `${total - n} bees too few`) : (mr ? `${num(n - total)} भुंगे उरले` : `${n - total} bees left over`)}</h3>
            <p className="bhunga-text">
              {mr
                ? `मालतीवर ${num(root)}, दुसरीकडे ${num(most)}, आणि ही जोडी २. एकूण ${num(total)}.`
                : `${root} on the jasmine, ${most} elsewhere, and the pair makes 2. Together ${total}.`}
            </p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'लीलावतीमधले प्रसिद्ध कोडे. चित्रात प्रत्येक ठिपका म्हणजे एक भुंगा, आणि मधले दोन म्हणजे ती जोडी.'
          : 'A famous puzzle from the Līlāvatī. Each dot is one bee, and the two in the middle are the pair.'}
      </figcaption>
    </figure>
  );
}
