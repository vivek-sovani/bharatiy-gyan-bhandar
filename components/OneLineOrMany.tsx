'use client';

import { useMemo, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const GRIDS: [number, number][] = [[2, 3], [3, 3], [3, 4], [4, 4], [4, 5], [4, 6], [5, 7]];
const TONES = ['a', 'b', 'c', 'd'];

type Pt = [number, number];

function loops(m: number, n: number) {
  const w = 2 * m, h = 2 * n;
  const seen = new Set<string>();
  const all: string[] = [];
  const starts: [number, number, number, number][] = [];
  for (let x = 1; x < w; x += 2) starts.push([x, 0, 1, 1]);
  for (let y = 1; y < h; y += 2) starts.push([0, y, 1, 1]);
  for (const [sx, sy, sdx, sdy] of starts) {
    if (seen.has(`${sx},${sy}`)) continue;
    let x = sx, y = sy, dx = sdx, dy = sdy;
    const corners: Pt[] = [];
    do {
      corners.push([x, y]);
      seen.add(`${x},${y}`);
      do { x += dx; y += dy; } while (x > 0 && x < w && y > 0 && y < h);
      if (x <= 0 || x >= w) dx = -dx;
      if (y <= 0 || y >= h) dy = -dy;
    } while (x !== sx || y !== sy);
    const count = corners.length;
    const near = (a: Pt, b: Pt): Pt => {
      const s = Math.min(0.8, Math.abs(b[0] - a[0]) / 2);
      return [a[0] + Math.sign(b[0] - a[0]) * s, a[1] + Math.sign(b[1] - a[1]) * s];
    };
    let d = '';
    const home = near(corners[0], corners[count - 1]);
    corners.forEach((c, i) => {
      const from = near(c, corners[(i + count - 1) % count]);
      const to = near(c, corners[(i + 1) % count]);
      d += `${i ? 'L' : 'M'}${from[0]} ${from[1]} Q${c[0]} ${c[1]} ${to[0]} ${to[1]} `;
    });
    all.push(`${d}L${home[0]} ${home[1]}`);
  }
  return all;
}

export default function OneLineOrMany() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const [m, n] = GRIDS[selected];
  const lines = useMemo(() => loops(m, n), [m, n]);
  const num = (x: number) => (mr ? String(x).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(x));
  const one = lines.length === 1;
  const span = Math.max(m, n) + 0.5;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg kambi-svg" viewBox={`${n - span} ${m - span} ${2 * span} ${2 * span}`} aria-hidden="true">
          <g key={selected}>
            {lines.map((d, i) => (
              <path key={i} className={`kambi-line is-${TONES[i]}`} pathLength={1} style={{ animationDelay: `${i * 0.5}s` }} d={d.replace(/(-?[\d.]+) (-?[\d.]+)/g, '$2 $1')} />
            ))}
          </g>
          {Array.from({ length: m * n }, (_, i) => <circle key={i} className="kambi-dot" cx={2 * (i % n) + 1} cy={2 * Math.floor(i / n) + 1} r={0.2} />)}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'हात न उचलता सगळ्या ठिपक्यांना वळसा घालता येईल का? आधी अंदाज करा.' : 'Can one line go round all the dots without lifting the hand? Guess first.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'ठिपक्यांची मांडणी निवडा' : 'Choose a grid of dots'}>
            {GRIDS.map(([a, b], i) => (
              <button key={`${a}${b}`} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{num(a)} × {num(b)}</button>
            ))}
          </div>
          <div className="wheel-panel kambi-panel" aria-live="polite">
            <h3>{one ? (mr ? 'एकच रेघ!' : 'A single line!') : (mr ? `${num(lines.length)} वेगळ्या रेघा` : `${lines.length} separate lines`)}</h3>
            <p className="kambi-text">
              {one
                ? (mr ? `${num(m)} आणि ${num(n)} यांना एकाशिवाय दुसऱ्या कोणत्याही संख्येने एकत्र भाग जात नाही. म्हणून एकच रेघ सगळीकडे फिरून घरी येते.` : `No number except one divides both ${m} and ${n}. So a single line visits everything and comes home.`)
                : (mr ? `${num(m)} आणि ${num(n)} दोघांनाही ${num(lines.length)} ने भाग जातो, आणि रेघाही तितक्याच लागतात. हात ${num(lines.length - 1)} वेळा उचलावा लागतो.` : `Both ${m} and ${n} can be divided by ${lines.length}, and that is just how many lines you need. You lift your hand ${lines.length === 2 ? 'once' : `${lines.length - 1} times`}.`)}
            </p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'रेषा इथे प्रत्यक्ष मोजून काढल्या आहेत. हा नियम साध्या आयताकृती जाळीचा आहे. खऱ्या कोलममध्ये बायका अधेमधे रेघ वळवून हवे ते घडवतात.'
          : 'The lines are really traced here, not painted in advance. The rule holds for plain rectangular grids. In real kolams the women turn the line in between and get whatever they want.'}
      </figcaption>
    </figure>
  );
}
