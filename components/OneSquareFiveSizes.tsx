'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const SIZES: { id: string; name: Text; size: Text; scale: number; title: Text; text: Text }[] = [
  { id: 'amulet', name: { en: 'Round the neck', mr: 'गळ्यात' }, size: { en: 'about 3 cm', mr: 'सुमारे ३ सें.मी.' }, scale: 0.3, title: { en: 'An amulet', mr: 'ताईत' }, text: { en: 'A small square on birch bark or copper, folded into a case. Nobody sees it. It is enough that the wearer knows it is there.', mr: 'भूर्जपत्रावर किंवा तांब्यावर काढलेला छोटासा चौकोन, घडी करून डबीत घातलेला. तो कोणालाच दिसत नाही. घालणाऱ्याला माहीत असले की पुरे.' } },
  { id: 'door', name: { en: 'At the door', mr: 'दारात' }, size: { en: 'about 1 m', mr: 'सुमारे १ मी.' }, scale: 0.46, title: { en: 'A rangoli', mr: 'रांगोळी' }, text: { en: 'The same symmetry, drawn in white powder before breakfast. By evening feet and wind have carried it off, and tomorrow it is made anew.', mr: 'तीच समतोल रचना, पण न्याहारीच्या आधी पांढऱ्या रांगोळीने काढलेली. संध्याकाळपर्यंत पावलांनी आणि वाऱ्याने ती पुसलेली असते, आणि उद्या पुन्हा नवी.' } },
  { id: 'rite', name: { en: 'For a rite', mr: 'विधीसाठी' }, size: { en: '2 to 4 m', mr: '२ ते ४ मी.' }, scale: 0.62, title: { en: 'A maṇḍala', mr: 'मंडल' }, text: { en: 'Coloured powders, a palace with four gates and a seat for every deity. When the rite is over it is swept up.', mr: 'रंगीत चूर्ण, चार दारांचा महाल, आणि प्रत्येक देवतेला बसायला जागा. विधी झाला की सगळे पुसून टाकतात.' } },
  { id: 'temple', name: { en: 'A temple', mr: 'मंदिर' }, size: { en: '20 to 200 m', mr: '२० ते २०० मी.' }, scale: 0.8, title: { en: 'A plan to walk in', mr: 'आत चालता येणारा आराखडा' }, text: { en: 'A square plan, doors to the directions and a small dark room in the middle. You walk through the drawing on your own feet.', mr: 'चौकोनी आराखडा, दिशांकडे उघडणारी दारे, आणि मधोमध लहानशी अंधारी खोली. इथे त्या आकृतीतून आपण स्वतःच्या पायांनी चालतो.' } },
  { id: 'town', name: { en: 'A town', mr: 'नगर' }, size: { en: 'over 1 km', mr: '१ कि.मी. पेक्षा जास्त' }, scale: 1, title: { en: 'Streets round a centre', mr: 'मध्याभोवतीचे रस्ते' }, text: { en: 'In Madurai the streets lie in squares, one round the other, with the temple in the centre. On feast days the Goddess herself rides round them.', mr: 'मदुराईत रस्ते एकाभोवती एक चौकोनात आहेत, आणि मधोमध मंदिर. उत्सवाच्या दिवशी देवी स्वतः या रस्त्यांवरून मिरवते.' } },
];

const RING = 'M-100 -100 H-22 V-116 H-36 V-128 H36 V-116 H22 V-100 H100 V-22 H116 V-36 H128 V36 H116 V22 H100 V100 H22 V116 H36 V128 H-36 V116 H-22 V100 H-100 V22 H-116 V36 H-128 V-36 H-116 V-22 H-100 Z';

export default function OneSquareFiveSizes() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = SIZES[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg chauk-svg" viewBox="-140 -140 280 280" aria-hidden="true">
          {SIZES.map((s, i) => (
            <path key={s.id} className={`chauk-ring${i === selected ? ' is-on' : ''}${i < selected ? ' is-in' : ''}`} d={RING} transform={`scale(${s.scale})`} />
          ))}
          <path className="chauk-star" d="M0 -14 L12 7 H-12 Z M0 14 L12 -7 H-12 Z" />
          <circle className="chauk-dot" r={2.5} />
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'आकार निवडा' : 'Choose a size'}>
            {SIZES.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel chauk-panel" aria-live="polite">
            <p className="saints-when">{now.size[lang]}</p>
            <h3>{now.title[lang]}</h3>
            <p className="chauk-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'आकृती एका नजरेत दिसावी म्हणून काढली आहे, मापाने नाही. मध्य, सीमा आणि चार दारे एवढे सगळ्यांत समान. प्रत्येक रांगोळी, मंदिर किंवा नगर मात्र चौकोनीच असते असे नाही.'
          : 'Drawn to be seen at a glance, not to scale. A centre, a border and four openings recur in all five, although by no means every rangoli, temple or town is square.'}
      </figcaption>
    </figure>
  );
}
