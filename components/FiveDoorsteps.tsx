'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const turn = (n: number) => Array.from({ length: n }, (_, i) => (360 / n) * i);

const PLACES: { id: string; name: Text; where: Text; title: Text; text: Text; art: ReactNode }[] = [
  { id: 'rangoli', name: { en: 'Rangoli', mr: 'रांगोळी' }, where: { en: 'Maharashtra', mr: 'महाराष्ट्र' }, title: { en: 'Powder between two fingers', mr: 'चिमटीतून सुटणारी भुकटी' }, text: { en: 'White stone powder runs out between finger and thumb. First the dots, then the lines, and on feast days the colours.', mr: 'पांढरी शिरगोळ्याची भुकटी चिमटीतून सोडतात. आधी ठिपके, मग रेषा, आणि सणाला रंग.' }, art: <>{turn(8).map((a) => <path key={a} className="angan-fill" d="M0 0 C16 -14 16 -36 0 -52 C-16 -36 -16 -14 0 0 Z" transform={`rotate(${a})`} />)}{turn(8).map((a) => <circle key={a} className="angan-dot" cy={-62} r={3.5} transform={`rotate(${a + 22.5})`} />)}</> },
  { id: 'kolam', name: { en: 'Kolam', mr: 'कोलम' }, where: { en: 'Tamil Nadu', mr: 'तमिळनाडू' }, title: { en: 'A line round the dots', mr: 'ठिपक्यांभोवती फिरणारी रेघ' }, text: { en: 'Rice flour on the damp ground. The line does not join the dots, it dances round them and comes back to where it began.', mr: 'ओल्या जमिनीवर तांदळाचे पीठ. इथे रेघ ठिपके जोडत नाही, त्यांच्याभोवती नाचत फिरते आणि सुरुवातीला परत येते.' }, art: <><path className="angan-line" d="M0 -56 C22 -56 22 -34 0 -24 C-22 -14 -34 -22 -34 0 C-34 22 -22 14 0 24 C22 34 22 56 0 56 C-22 56 -22 34 0 24 C22 14 34 22 34 0 C34 -22 22 -14 0 -24 C-22 -34 -22 -56 0 -56 Z" /><path className="angan-line" d="M-56 0 C-56 22 -34 22 -24 0 C-14 -22 -22 -34 0 -34 C22 -34 14 -22 24 0 C34 22 56 22 56 0 C56 -22 34 -22 24 0 C14 22 22 34 0 34 C-22 34 -14 22 -24 0 C-34 -22 -56 -22 -56 0 Z" />{[[0, 0], [0, -42], [0, 42], [-42, 0], [42, 0]].map(([x, y]) => <circle key={`${x}${y}`} className="angan-dot" cx={x} cy={y} r={4} />)}</> },
  { id: 'alpana', name: { en: 'Alpana', mr: 'अल्पना' }, where: { en: 'Bengal', mr: 'बंगाल' }, title: { en: 'Wet rice, warm finger', mr: 'ओले पीठ, बोटाचे टोक' }, text: { en: 'Here the rice is ground with water, and the ring finger is the brush. The lines come out round, like creepers after the rain.', mr: 'इथे तांदूळ पाण्याबरोबर वाटतात, आणि अनामिका हाच कुंचला. रेषा गोलाई घेत येतात, पावसानंतरच्या वेलीसारख्या.' }, art: <>{turn(4).map((a) => <path key={a} className="angan-line" d="M0 -10 C30 -20 34 -52 8 -60 C-10 -64 -18 -46 -4 -40 M20 -34 C34 -40 46 -34 48 -22" transform={`rotate(${a})`} />)}<circle className="angan-line" r={9} /></> },
  { id: 'mandana', name: { en: 'Mandana', mr: 'मांडणा' }, where: { en: 'Rajasthan', mr: 'राजस्थान' }, title: { en: 'White on red', mr: 'लाल जमिनीवर पांढरे' }, text: { en: 'The floor is coated with cow dung and red ochre. On it come white chalk lines, straight, dense and strong. It stays for weeks.', mr: 'जमीन शेणाने सारवून गेरूने रंगवतात. तिच्यावर खडूच्या सरळ, दाट, ठसठशीत रेषा. ही नक्षी कित्येक आठवडे टिकते.' }, art: <><rect className="angan-red" x={-66} y={-66} width={132} height={132} rx={4} /><path className="angan-white" d="M0 -58 L58 0 L0 58 L-58 0 Z M0 -42 L42 0 L0 42 L-42 0 Z M0 -26 L26 0 L0 26 L-26 0 Z M0 -58 V58 M-58 0 H58 M-58 -58 H-30 M-58 -58 V-30 M58 -58 H30 M58 -58 V-30 M-58 58 H-30 M-58 58 V30 M58 58 H30 M58 58 V30" /></> },
  { id: 'pookalam', name: { en: 'Pookalam', mr: 'पूक्कळम' }, where: { en: 'Kerala', mr: 'केरळ' }, title: { en: 'No powder at all', mr: 'पीठच नाही' }, text: { en: 'Only flowers. For Onam the ring grows from day to day, till a wheel of petals lies before the house.', mr: 'फक्त फुले. ओणममध्ये वलय रोज वाढत जाते, आणि शेवटी घरासमोर पाकळ्यांचे चाक तयार होते.' }, art: <>{[64, 50, 36, 22, 9].map((r, i) => <circle key={r} className={i % 2 ? 'angan-gold' : 'angan-red'} r={r} />)}{turn(16).map((a) => <circle key={a} className="angan-gold" cy={-57} r={4} transform={`rotate(${a})`} />)}</> },
];

export default function FiveDoorsteps() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = PLACES[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg angan-svg" viewBox="-130 -170 260 300" aria-hidden="true">
          <path className="angan-wall" d="M-126 -166 H126 V-40 H-126 Z" />
          <path className="angan-door" d="M-36 -40 V-126 Q0 -156 36 -126 V-40 Z" />
          <path className="angan-garland" d="M-40 -128 Q-20 -112 0 -128 Q20 -112 40 -128" />
          <path className="angan-step" d="M-52 -40 H52 V-28 H-52 Z" />
          <g key={now.id} transform="translate(0 50)">{now.art}</g>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रदेश निवडा' : 'Choose a region'}>
            {PLACES.map((p, i) => (
              <button key={p.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{p.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel angan-panel" aria-live="polite">
            <p className="saints-when">{now.where[lang]}</p>
            <h3>{now.title[lang]}</h3>
            <p className="angan-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'उंबरठा सगळीकडे सारखाच, रांगोळीची रीत मात्र वेगळी. आकृत्या आम्ही त्या त्या पद्धतीप्रमाणे काढल्या आहेत.'
          : 'The same door, five different hands. The drawings are our own, made in the manner of each region.'}
      </figcaption>
    </figure>
  );
}
