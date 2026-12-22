'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };
type Way = 'right' | 'left' | 'down' | 'up';

// Kirātārjunīya 15.25. The second half repeats the four quarters in reverse order.
const QUARTERS = [
  ['दे', 'वा', 'का', 'नि', 'नि', 'का', 'वा', 'दे'],
  ['वा', 'हि', 'का', 'स्व', 'स्व', 'का', 'हि', 'वा'],
  ['का', 'का', 'रे', 'भ', 'भ', 'रे', 'का', 'का'],
  ['नि', 'स्व', 'भ', 'व्य', 'व्य', 'भ', 'स्व', 'नि'],
];
const GRID = [...QUARTERS, ...[...QUARTERS].reverse()];

const WAYS: { id: Way; name: Text; arrow: string }[] = [
  { id: 'right', name: { en: 'Left to right', mr: 'डावीकडून उजवीकडे' }, arrow: '→' },
  { id: 'left', name: { en: 'Right to left', mr: 'उजवीकडून डावीकडे' }, arrow: '←' },
  { id: 'down', name: { en: 'Top to bottom', mr: 'वरून खाली' }, arrow: '↓' },
  { id: 'up', name: { en: 'Bottom to top', mr: 'खालून वर' }, arrow: '↑' },
];

const cellAt = (way: Way, line: number, k: number): [number, number] =>
  way === 'right' ? [line, k] : way === 'left' ? [line, 7 - k] : way === 'down' ? [k, line] : [7 - k, line];

export default function WordSquare() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [way, setWay] = useState<Way>('right');
  const [line, setLine] = useState(0);
  const cells = Array.from({ length: 8 }, (_, k) => cellAt(way, line, k));
  const reading = cells.map(([r, c]) => GRID[r][c]).join(' ');
  const arrow = WAYS.find((w) => w.id === way)!.arrow;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg word-square" viewBox="0 0 336 336" lang="sa" aria-hidden="true">
          {GRID.map((row, r) => row.map((syllable, c) => {
            const k = cells.findIndex(([cr, cc]) => cr === r && cc === c);
            return (
              <g key={`${r}-${c}`} className={`wheel-season square-cell${k >= 0 ? ' is-on' : ''}`} onClick={() => setLine(way === 'right' || way === 'left' ? r : c)}>
                <rect x={8 + c * 40} y={8 + r * 40} width={40} height={40} />
                <text key={`${way}-${line}`} x={28 + c * 40} y={35 + r * 40} textAnchor="middle" style={k >= 0 ? { animationDelay: `${k * 90}ms` } : undefined}>{syllable}</text>
              </g>
            );
          }))}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'वाचण्याची दिशा' : 'Reading direction'}>
            {WAYS.map((w) => (
              <button key={w.id} type="button" className="lotus-key wheel-key" aria-pressed={w.id === way} onClick={() => setWay(w.id)}>
                {w.arrow} {w.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel square-panel" aria-live="polite">
            <h3>{mr ? `ओळ ${'१२३४५६७८'[line]}` : `Line ${line + 1}`} <span>{arrow}</span></h3>
            <p className="square-reading" lang="sa">{reading}</p>
            <p>
              {mr
                ? 'चारही दिशांनी वाचा, तीच ओळ हाती येते. आणि ही नुसती अक्षरांची जुळणी नाही, तिला अर्थही आहे. हे युद्धाची इच्छा असणाऱ्या योद्ध्या, हे रणांगण देवांनाही आवेश आणणारे आहे. इथे लढाई शब्दांची नाही. मदमस्त हत्ती इथे झुंजतात, आणि उत्सुक असो वा नसो, प्रत्येकाला लढावेच लागते.'
                : 'Read it in any of the four directions, and you get the same line. It is not just a pattern, for it has a meaning too: “O warrior eager for battle, this field stirs even the gods. This is no war of words. Maddened elephants fight here, and willing or unwilling, everyone must join in.”'}
            </p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setLine((line + 1) % 8)}>{mr ? 'पुढची ओळ' : 'Next line'}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'भारवीच्या ‘किरातार्जुनीया’तला श्लोक १५.२५. या रचनेचे नाव ‘सर्वतोभद्र’, म्हणजे सगळ्या बाजूंनी शुभ. श्लोकात चार चरण आहेत; खालच्या चार ओळींत तेच उलट क्रमाने मांडले आहेत. भावार्थ आमच्या शब्दांत.'
          : 'Verse 15.25 of Bhāravi’s Kirātārjunīya. The form is called sarvatobhadra, “good on every side”. The verse has four quarters, and the lower half sets them out again in reverse order. The sense is given freely.'}
      </figcaption>
    </figure>
  );
}
