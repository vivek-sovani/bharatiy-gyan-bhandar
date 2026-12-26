'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ROPES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [4, 5, 6], [5, 5, 8]];

export default function KnottedRope() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const [a, b, c] = ROPES[selected];
  const num = (x: number) => (mr ? String(x).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(x));
  const cos = (a * a + b * b - c * c) / (2 * a * b);
  const square = a * a + b * b === c * c;
  const degrees = Math.round((Math.acos(cos) * 180) / Math.PI);
  const top = [a * cos, -a * Math.sin(Math.acos(cos))];
  const left = Math.min(0, top[0]);
  const scale = Math.min(200 / (b - left), 130 / -top[1]);
  const put = ([x, y]: number[]) => [30 + (x - left) * scale, 165 + y * scale];
  const corner = put([0, 0]);
  const right = put([b, 0]);
  const peak = put(top);
  const sides: [number[], number[], number][] = [[corner, peak, a], [corner, right, b], [peak, right, c]];
  const mid = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dori-svg" viewBox="0 0 260 195" aria-hidden="true">
          <g key={selected}>
            <path className="dori-field" d={`M${corner}L${peak}L${right}Z`} />
            {square && <path className="dori-corner" d={`M${corner[0]} ${corner[1] - 14}h14v14`} />}
            {sides.map(([p, q, n], i) => (
              <g key={i}>
                <path className={`dori-rope${i === 2 ? ' is-long' : ''}`} d={`M${p}L${q}`} />
                {Array.from({ length: n - 1 }, (_, k) => {
                  const f = (k + 1) / n;
                  return <circle key={k} className="dori-knot" cx={p[0] + (q[0] - p[0]) * f} cy={p[1] + (q[1] - p[1]) * f} r={n > 15 ? 2 : 3} />;
                })}
              </g>
            ))}
            {[corner, right, peak].map((p, i) => <circle key={i} className="dori-peg" cx={p[0]} cy={p[1]} r="5.5" />)}
            <text className="dori-num" x={mid(corner, peak)[0] - 13} y={mid(corner, peak)[1]}>{num(a)}</text>
            <text className="dori-num" x={mid(corner, right)[0]} y={186}>{num(b)}</text>
            <text className="dori-num" x={mid(peak, right)[0] + 12} y={mid(peak, right)[1] - 8}>{num(c)}</text>
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'गाठी मारलेल्या दोरीचा त्रिकोण ताणा. कोपरा काटकोन होईल का?' : 'Stretch a knotted rope into a triangle. Will the corner be square?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'दोरीच्या बाजू निवडा' : 'Choose the sides of the rope'}>
            {ROPES.map((r, i) => (
              <button key={r.join()} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{r.map(num).join(' · ')}</button>
            ))}
          </div>
          <div className="wheel-panel dori-panel" aria-live="polite">
            <h3>{square ? (mr ? 'काटकोन! ✓' : 'A perfect corner ✓') : (mr ? `नाही. कोपरा ${num(degrees)}° चा झाला` : `No. The corner is ${degrees}°`)}</h3>
            <p className="dori-text">
              {num(a)}×{num(a)} + {num(b)}×{num(b)} = {num(a * a + b * b)}
              {mr ? `, आणि ${num(c)}×${num(c)} = ${num(c * c)}. ` : `, and ${c}×${c} = ${c * c}. `}
              {square
                ? (mr ? 'दोन्ही सारखे, म्हणून कोपरा आपोआप नीट बसतो. कोनमापक लागत नाही.' : 'The two are equal, so the corner falls into place by itself. No protractor needed.')
                : (mr ? 'दोन्ही जुळत नाहीत. अशा कोपऱ्यावर भिंत उभारली, तर घर वाकडे होईल!' : 'They do not match. Build a wall on that and the house will be crooked!')}
            </p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'पहिले चारही त्रिकोण बौधायनांच्या उदाहरणांत येतात. शेवटचे दोन आम्ही मुद्दाम घातले आहेत.'
          : 'The first four appear among Baudhāyana’s examples. The last two we have slipped in on purpose.'}
      </figcaption>
    </figure>
  );
}
