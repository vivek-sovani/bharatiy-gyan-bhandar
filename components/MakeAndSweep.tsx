'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const STAGES: { id: string; name: Text; title: Text; text: Text }[] = [
  { id: 'ground', name: { en: 'The ground', mr: 'जमीन' }, title: { en: 'Ask first', mr: 'आधी परवानगी' }, text: { en: 'The place is swept and smoothed. The earth, and whoever lives in it, is asked for leave.', mr: 'जागा झाडून सपाट करतात. मग भूमीची, आणि तिच्यात राहणाऱ्या सगळ्यांची परवानगी मागतात.' } },
  { id: 'cord', name: { en: 'The cord', mr: 'दोरी' }, title: { en: 'Two people, one string', mr: 'दोघे, आणि एक दोरी' }, text: { en: 'A cord dipped in chalk is stretched and plucked like a string. It leaves a perfectly straight line.', mr: 'खडूत बुडवलेली दोरी ताणून धरतात आणि तारेसारखी छेडतात. जमिनीवर अगदी सरळ रेघ उमटते.' } },
  { id: 'palace', name: { en: 'The palace', mr: 'महाल' }, title: { en: 'Walls seen from above', mr: 'वरून पाहिलेल्या भिंती' }, text: { en: 'A square palace with four gates inside a circle. You are looking down on it like a bird, and are meant to enter it in your mind.', mr: 'वर्तुळाच्या आत चार दारांचा चौकोनी महाल. आपण तो पक्ष्यासारखा वरून पाहतो. आत शिरायचे ते मनाने.' } },
  { id: 'colour', name: { en: 'The colours', mr: 'रंग' }, title: { en: 'Grain by grain', mr: 'कण कण' }, text: { en: 'White, yellow, red, green and dark blue. Tibetan monks let the sand trickle from thin metal funnels, for days on end.', mr: 'पांढरा, पिवळा, लाल, हिरवा आणि गडद निळा. तिबेटी भिक्षू बारीक धातूच्या नळीतून वाळू सोडत राहतात, दिवसचे दिवस.' } },
  { id: 'guest', name: { en: 'The guest', mr: 'पाहुणा' }, title: { en: 'Now somebody lives there', mr: 'आता तिथे कोणी राहते' }, text: { en: 'The deity is invited to the centre, and the companions take their places around. In initiations the pupil comes blindfolded and throws a flower. Where it falls, there is the pupil’s family.', mr: 'देवतेला मध्यावर बोलावतात, आणि सोबती भोवती बसतात. दीक्षेच्या वेळी शिष्य डोळे बांधून येतो आणि फूल टाकतो. ते जिथे पडेल ते त्याचे कुल.' } },
  { id: 'swept', name: { en: 'The broom', mr: 'झाडू' }, title: { en: 'All gone', mr: 'सगळे गेले' }, text: { en: 'The guest has been thanked and has left. Then a hand sweeps it all together, and the sand goes into a river. Nobody weeps, for that belongs to it.', mr: 'पाहुण्याला निरोप दिला. मग सगळे हाताने पुसून एकत्र करतात, आणि वाळू नदीत सोडतात. कोणी रडत नाही. कारण पुसणे हाही विधीचाच भाग आहे.' } },
];

const GATES = 'M-62 -62 H-14 V-74 H14 V-62 H62 V-14 H74 V14 H62 V62 H14 V74 H-14 V62 H-62 V14 H-74 V-14 H-62 Z';
const EIGHT = [0, 45, 90, 135, 180, 225, 270, 315];

export default function MakeAndSweep() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [stage, setStage] = useState(0);
  const now = STAGES[stage];
  const swept = stage === 5;
  const last = stage === STAGES.length - 1;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg mandal-svg" viewBox="-130 -130 260 260" aria-hidden="true">
          <circle className="mandal-ground" r={118} />
          {stage >= 1 && !swept && <path className="mandal-cord" d="M-118 0 H118 M0 -118 V118 M-83 -83 L83 83 M-83 83 L83 -83" />}
          {stage >= 2 && !swept && <><circle className="mandal-wall" r={106} /><circle className="mandal-wall" r={96} /><path className={`mandal-palace${stage >= 3 ? ' is-on' : ''}`} d={GATES} /></>}
          {stage >= 3 && !swept && <>
            <path className="mandal-tone-a" d="M-62 -62 H62 L0 0 Z" /><path className="mandal-tone-b" d="M62 -62 V62 L0 0 Z" />
            <path className="mandal-tone-c" d="M62 62 H-62 L0 0 Z" /><path className="mandal-tone-d" d="M-62 62 V-62 L0 0 Z" />
            <circle className="mandal-core" r={40} />
            {EIGHT.map((a) => <path key={a} className="mandal-petal" d="M0 -14 C12 -22 12 -32 0 -40 C-12 -32 -12 -22 0 -14 Z" transform={`rotate(${a})`} />)}
          </>}
          {stage === 4 && <>
            <circle className="mandal-guest" r={12} />
            {EIGHT.map((a) => <circle key={a} className="mandal-friend" cy={-84} r={6} transform={`rotate(${a})`} />)}
          </>}
          {swept && <>
            <path className="mandal-heap" d="M-34 26 C-20 2 -6 -10 2 -12 C14 -6 28 10 38 26 Z" />
            <path className="mandal-trail" d="M-92 -40 C-60 -60 -30 -46 -8 -20 M-84 10 C-60 -4 -44 0 -30 12 M88 -46 C60 -52 32 -40 14 -18 M20 88 C24 66 18 48 8 34 M-40 84 C-40 66 -30 48 -18 36" />
          </>}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'टप्पा निवडा' : 'Choose a stage'}>
            {STAGES.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === stage} onClick={() => setStage(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel mandal-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="mandal-text">{now.text[lang]}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setStage(last ? 0 : stage + 1)}>{last ? (mr ? 'पुन्हा काढा' : 'Draw it again') : (mr ? 'पुढे' : 'Go on')}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'हिंदू आणि बौद्ध विधींतले समान टप्पे इथे एकत्र दाखवले आहेत. प्रत्येक परंपरेत तपशील वेगळे असतात.'
          : 'A simplified sequence of steps that Hindu and Buddhist rites have in common. Every tradition has its own details.'}
      </figcaption>
    </figure>
  );
}
