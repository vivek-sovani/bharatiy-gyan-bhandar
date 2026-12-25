'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Student', 'A manuscript', 'He owns almost nothing and is given his food. His job is to learn.'],
    mr: ['विद्यार्थी', 'एक पोथी', 'स्वतःचे जवळजवळ काही नाही, अन्नही मिळेल ते. काम एकच: शिकणे.'] },
  { en: ['Householder', 'A whole house', 'Children, parents, guests, work. Manu says that everyone else lives on this one, as all beings live on air.'],
    mr: ['गृहस्थ', 'अख्खे घर', 'मुले, आई-वडील, पाहुणे, काम. मनू म्हणतात, सगळे प्राणी जसे वायूवर जगतात, तसे बाकीचे सगळे गृहस्थाच्या आधारावर जगतात.'] },
  { en: ['Forest-dweller', 'A key, to hand over', '“When he sees wrinkles, grey hair and his children’s children”, he may go. The house is run by others now.'],
    mr: ['वानप्रस्थ', 'आता सोपवायची किल्ली', 'सुरकुत्या, पिकलेले केस आणि नातवंडे दिसली, की निघावे. घर आता दुसरे सांभाळतील.'] },
  { en: ['Renouncer', 'A bowl', 'No house, no fire, no name to defend. Only the one question remains.'],
    mr: ['संन्यासी', 'एक भिक्षापात्र', 'घर नाही, अग्नी नाही, जपायला नावही नाही. उरतो एकच प्रश्न.'] },
  { en: ['Must it be in this order?', 'A fork in the road', 'Originally these seem to have been four choices for a whole life. Only later did they become four steps, one after the other.'],
    mr: ['हाच क्रम हवा का?', 'वाटा फुटतात', 'मुळात हे आयुष्यभरासाठीचे चार पर्याय असावेत. एकामागून एक येणाऱ्या पायऱ्या ते नंतर झाले.'] },
];

export default function WhatYouCarry() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg jhola-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-line" d="M10 180H270" />
          <g className={['fg-gold', 'fg-red', 'fg-wood', 'fg-fire', 'fg-ink'][selected]}><circle cx="70" cy="78" r="15" /><path d="M44 180L52 116C54 98 60 95 70 95S86 98 88 116L96 180Z" /></g>{selected === 2 && <path className="fg-line" d="M102 104V180" />}{selected === 3 && <path className="fg-line" d="M104 60V180" />}
          {selected === 0 && <g><path className="fg-paper" d="M140 106H250V122H140ZM144 126H254V142H144Z" stroke="currentColor" strokeWidth="2" /><path className="fg-line" d="M152 114H238M156 134H242M194 102V146" /></g>}
          {selected === 1 && <g><path className="fg-paper" d="M148 180V108H246V180Z" /><path className="fg-red" d="M134 110L197 62L260 110Z" /><path className="fg-wood" d="M184 180V138H210V180Z" /></g>}
          {selected === 2 && <g className="fg-gold"><path fillRule="evenodd" d="M160 124m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0M160 124m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0" /><path d="M180 119H252V129H244V144H234V129H222V140H212V129H180Z" /></g>}
          {selected === 3 && <path className="fg-wood" d="M146 118H248C246 154 222 164 197 164S148 154 146 118Z" />}
          {selected === 4 && <path className="fg-redline" d="M118 180C150 170 160 150 160 60M118 180C170 172 190 140 196 70M118 180C190 176 220 150 232 90M118 180C200 180 230 176 262 130" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'आयुष्याचे चार टप्पे. हातात काय आहे?' : 'Four stages of life. What do you have with you?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'एक टप्पा निवडा' : 'Choose a stage'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel jhola-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="jhola-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मनुस्मृती ३ आणि ६ नुसार. हे ग्रंथ वरच्या वर्णांतल्या पुरुषांपुरतेच बोलतात.'
          : 'After Manusmṛti 3 and 6. The texts have men of the upper varṇas in mind.'}
      </figcaption>
    </figure>
  );
}
