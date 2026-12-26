'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const VIEWS = [
  { id: 'bank', en: ['From the bank', 'The boat is moving', 'You stand under the tree and watch the boat go by. Nobody would argue about this one.'],
    mr: ['काठावरून', 'नाव चालली आहे', 'तुम्ही झाडाखाली उभे आहात आणि समोरून नाव जाते आहे. यात वाद घालण्यासारखे काहीच नाही.'] },
  { id: 'boat', en: ['From the boat', 'The trees are moving!', 'Now you sit in the boat. The water is calm, you feel nothing, and the trees on the bank run backwards.'],
    mr: ['नावेतून', 'झाडे पळताहेत!', 'आता तुम्ही नावेत बसला आहात. पाणी शांत, काहीच जाणवत नाही, आणि काठावरची झाडे मात्र मागे पळताहेत.'] },
  { id: 'ground', en: ['From the ground', 'The stars are moving', 'Lie on the roof for an hour at night. The stars all drift westward together, exactly like those trees.'],
    mr: ['जमिनीवरून', 'तारे सरकताहेत', 'रात्री तासभर गच्चीवर पडून राहा. सगळे तारे एकदमच पश्चिमेकडे सरकतात. अगदी त्या झाडांसारखे!'] },
  { id: 'space', en: ['From outside', 'We are the boat', 'Seen from out here the stars stand still. The earth turns eastward and takes everyone along, and nobody feels a thing.'],
    mr: ['बाहेरून', 'नाव म्हणजे आपली पृथ्वीच!', 'इथून पाहिले, तर तारे जागचे हलत नाहीत. फिरते आहे ती पृथ्वी. ती आपल्याला पूर्वेकडे नेते आहे, आणि कोणाला पत्ताही नाही.'] },
];
const STARS = [[18, 30], [52, 58], [84, 22], [118, 46], [150, 18], [182, 62], [214, 34], [240, 70], [36, 92], [100, 84], [164, 98]];
const TREES = [0, 70, 140, 210, 280];

function Tree({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path className="naav-trunk" d="M20 88v18" /><circle className="naav-leaf" cx="20" cy="74" r="17" /></g>;
}

function Boat() {
  return <><path className="naav-boat" d="M92 134h76l-12 20h-52z" /><path className="naav-mast" d="M130 134V84" /><path className="naav-sail" d="M133 88l26 38h-26z" /><circle className="naav-head" cx="112" cy="124" r="5" /></>;
}

export default function WhoIsMoving() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const view = VIEWS[selected];
  const [, title, body] = mr ? view.mr : view.en;
  const river = view.id === 'bank' || view.id === 'boat';

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg naav-svg" viewBox="0 0 260 180" aria-hidden="true">
          {river ? (
            <g key={view.id}>
              <rect className="naav-sky" width="260" height="106" />
              <g className={view.id === 'boat' ? 'naav-back' : undefined}>{TREES.map((x) => <Tree key={x} x={x} />)}</g>
              <rect className="naav-river" y="106" width="260" height="74" />
              <g className={view.id === 'bank' ? 'naav-ahead' : undefined}><Boat /></g>
            </g>
          ) : (
            <g key={view.id}>
              <rect className="naav-night" width="260" height="180" />
              <g className={view.id === 'ground' ? 'naav-west' : undefined}>
                {STARS.concat(STARS.map(([x, y]) => [x + 260, y])).map(([x, y], i) => <circle key={i} className="naav-star" cx={x} cy={y} r={i % 3 ? 1.8 : 2.8} />)}
              </g>
              {view.id === 'ground' ? (
                <><path className="naav-ground" d="M0 180v-34h70v-24h70v24h120v34z" /><path className="naav-person" d="M82 118h34" /><circle className="naav-head" cx="122" cy="117" r="5" /></>
              ) : (
                <g transform="translate(130 116)">
                  <circle className="naav-earth" r="44" />
                  <g className="naav-turn"><path className="naav-land" d="M-30-14c12-18 26-20 32-10s-8 14-2 24-14 18-22 10-14-12-8-24zM14 8c10-6 20 0 18 10s-16 14-20 6-4-12 2-16z" /></g>
                  <path className="naav-arrow" d="M46 26A53 53 0 0 0 46-26m0 0l-1 11m1-11l9 6" />
                </g>
              )}
            </g>
          )}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'कोण हलते आहे? चार जागांवरून पाहा.' : 'Who is moving? Look from four places.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'कुठून पाहायचे ते निवडा' : 'Choose where to look from'}>
            {VIEWS.map((v, i) => (
              <button key={v.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? v.mr : v.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel naav-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="naav-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'नावेचा दृष्टांत आर्यभटांचा, गोलपाद ९ मधला. गच्ची आमची.'
          : 'The boat is Āryabhaṭa’s own comparison, from Golapāda 9. The rooftop is ours.'}
      </figcaption>
    </figure>
  );
}
