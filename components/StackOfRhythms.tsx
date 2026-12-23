'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

function columns(n: number) {
  const cols: boolean[][][] = Array.from({ length: n + 1 }, () => []);
  for (let row = 0; row < 2 ** n; row++) {
    const line = Array.from({ length: n }, (_, k) => !((row >> k) & 1));
    cols[line.filter(Boolean).length].push(line);
  }
  return cols;
}

export default function StackOfRhythms() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [n, setN] = useState(3);
  const num = (x: number) => (mr ? String(x).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(x));
  const cols = columns(n);
  const wide = 9 * n + 8;
  const w = Math.max(wide * (n + 1), 110);
  const start = (w - wide * (n + 1)) / 2;
  const tall = Math.max(...cols.map((c) => c.length));
  const h = tall * 9 + 24;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg taal-svg" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
          <g key={n}>
            {cols.map((c, k) => (
              <g key={k} transform={`translate(${start + k * wide + 4} 0)`}>
                {c.map((line, r) => (
                  <g key={r} transform={`translate(0 ${h - 22 - r * 9})`}>
                    {line.map((heavy, i) => <path key={i} className={heavy ? 'taal-heavy' : 'taal-light'} d={heavy ? `M${i * 9 + 1} 0h7` : `M${i * 9 + 4.4} 0h0.2`} />)}
                  </g>
                ))}
                <text className="taal-num" x={(9 * n) / 2} y={h - 5}>{num(c.length)}</text>
              </g>
            ))}
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ओळीत किती अक्षरे? पट्टी म्हणजे गुरू, ठिपका म्हणजे लघु.' : 'How many syllables in the line? A bar is a long one, a dot is a short one.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'अक्षरांची संख्या निवडा' : 'Choose the number of syllables'}>
            {[1, 2, 3, 4, 5].map((k) => (
              <button key={k} type="button" className="lotus-key wheel-key" aria-pressed={k === n} onClick={() => setN(k)}>{num(k)}</button>
            ))}
          </div>
          <div className="wheel-panel taal-panel" aria-live="polite">
            <h3>{mr ? `${num(2 ** n)} वेगळ्या चाली` : `${2 ** n} different rhythms`}</h3>
            <p className="taal-text">
              {mr
                ? `डावीकडे सगळी लघु, उजवीकडे सगळी गुरू. ढिगांची उंची मोजा: ${cols.map((c) => num(c.length)).join(', ')}. हीच मेरू पर्वताची एक ओळ.`
                : `All short on the left, all long on the right. Count the stacks: ${cols.map((c) => c.length).join(', ')}. That is one row of the “Mount Meru” triangle.`}
            </p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'एक अक्षर वाढले की चाली दुप्पट होतात. ढिगांच्या उंचीचा हा त्रिकोण आज पास्कलच्या नावाने ओळखला जातो.'
          : 'One more syllable doubles the number of rhythms. The triangle these stacks form is known today by Pascal’s name.'}
      </figcaption>
    </figure>
  );
}
