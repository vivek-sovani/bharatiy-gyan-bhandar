'use client';

import { useLanguage } from '@/lib/LanguageContext';

const TERMS = 20;
const PI = Math.PI.toFixed(10);

// Twenty terms of 4(1 − 1/3 + 1/5 − …), then the same sum with the school's
// third end-correction, (n² + 1) / (n(4n² + 5)), standing in for the missing tail.
function sums() {
  let s = 0;
  for (let i = 0; i < TERMS; i++) s += (i % 2 ? -1 : 1) / (2 * i + 1);
  const tail = (TERMS * TERMS + 1) / (TERMS * (4 * TERMS * TERMS + 5));
  return { plain: (4 * s).toFixed(10), corrected: (4 * (s + (TERMS % 2 ? -tail : tail))).toFixed(10) };
}

function Digits({ value }: { value: string }) {
  const { lang } = useLanguage();
  let good = 0;
  while (good < value.length && value[good] === PI[good]) good++;
  const show = (s: string) => (lang === 'mr' ? s.replace(/\d/g, (d) => '०१२३४५६७८९'[+d]) : s);
  return (
    <span className="pi-digits">
      <mark>{show(value.slice(0, good))}</mark>
      <span>{show(value.slice(good))}</span>
    </span>
  );
}

export default function PiDigits() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const { plain, corrected } = sums();
  const rows = [
    { label: mr ? 'नुसती २० पदे' : '20 terms alone', value: plain },
    { label: mr ? '२० पदे + दुरुस्ती' : '20 terms + correction', value: corrected },
    { label: mr ? 'π ची खरी किंमत' : 'True value of π', value: PI },
  ];
  return (
    <figure className="pi-fig">
      {rows.map((r) => (
        <div key={r.label} className="pi-row">
          <span className="pi-label">{r.label}</span>
          <Digits value={r.value} />
        </div>
      ))}
      <figcaption>{mr ? 'ठळक रंगातले अंक बरोबर आहेत.' : 'Highlighted digits are correct.'}</figcaption>
    </figure>
  );
}
