'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Dosha = 'vata' | 'pitta' | 'kapha';
type State = 'gathers' | 'rises' | 'settles';
type Text = { en: string; mr: string };

const DOSHAS: { id: Dosha; name: Text; color: string }[] = [
  { id: 'vata', name: { en: 'Vāta', mr: 'वात' }, color: 'var(--ac-ethics)' },
  { id: 'pitta', name: { en: 'Pitta', mr: 'पित्त' }, color: 'var(--ac-order)' },
  { id: 'kapha', name: { en: 'Kapha', mr: 'कफ' }, color: 'var(--ac-liberation)' },
];

const STATE: Record<State, Text> = {
  gathers: { en: 'gathers', mr: 'साचतो' },
  rises: { en: 'rises', mr: 'वाढतो' },
  settles: { en: 'settles', mr: 'शमतो' },
};

// Doṣa phases follow the scheme of Aṣṭāṅga-hṛdaya, Sūtrasthāna 12; the regimen lines
// summarise Caraka-saṃhitā, Sūtrasthāna 6.
const SEASONS: { id: string; name: Text; when: Text; phases: Partial<Record<Dosha, State>>; advice: Text }[] = [
  {
    id: 'shishira', name: { en: 'Śiśira', mr: 'शिशिर' }, when: { en: 'Late winter', mr: 'थंडीचा शेवट' },
    phases: { kapha: 'gathers' },
    advice: { en: 'Digestion is strong in the cold: nourishing, warm food.', mr: 'थंडीत भूक चांगली लागते. गरमागरम, पौष्टिक जेवावे.' },
  },
  {
    id: 'vasanta', name: { en: 'Vasanta', mr: 'वसंत' }, when: { en: 'Spring', mr: 'थंडी सरते, ऊन वाढते' },
    phases: { kapha: 'rises' },
    advice: { en: 'Avoid heavy, oily and sweet food, and do not sleep by day.', mr: 'जड, तेलकट, गोडधोड टाळावे. दुपारची झोप नको.' },
  },
  {
    id: 'grishma', name: { en: 'Grīṣma', mr: 'ग्रीष्म' }, when: { en: 'Summer', mr: 'उन्हाळा' },
    phases: { kapha: 'settles', vata: 'gathers' },
    advice: { en: 'Cool, sweet and liquid food; little exertion.', mr: 'थंड, गोड आणि पातळ पदार्थ घ्यावेत. अंगमेहनत बेताची ठेवावी.' },
  },
  {
    id: 'varsha', name: { en: 'Varṣā', mr: 'वर्षा' }, when: { en: 'The rains', mr: 'पावसाळा' },
    phases: { vata: 'rises', pitta: 'gathers' },
    advice: { en: 'Digestion is weak: eat in moderation and take care with water.', mr: 'पावसाळ्यात अन्न लवकर पचत नाही. बेताने जेवावे, पाणी जपून प्यावे.' },
  },
  {
    id: 'sharad', name: { en: 'Śarad', mr: 'शरद' }, when: { en: 'Autumn', mr: 'पावसाळ्यानंतरची उन्हे' },
    phases: { vata: 'settles', pitta: 'rises' },
    advice: { en: 'Light, cooling and bitter food; stay out of strong sun.', mr: 'हलके, थंडावा देणारे, थोडे कडू पदार्थ खावेत. कडक उन्हात फिरू नये.' },
  },
  {
    id: 'hemanta', name: { en: 'Hemanta', mr: 'हेमंत' }, when: { en: 'Early winter', mr: 'थंडीची सुरुवात' },
    phases: { pitta: 'settles' },
    advice: { en: 'Appetite is strong: rich food, warm clothes and warm rooms.', mr: 'भूक खवळते. सकस जेवावे, उबदार कपडे घालावेत, घरही उबदार ठेवावे.' },
  },
];

const point = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
};
const sector = (r0: number, r1: number, i: number) => {
  const a = i * 60 - 30;
  const b = a + 60;
  return `M${point(r0, a)} L${point(r1, a)} A${r1} ${r1} 0 0 1 ${point(r1, b)} L${point(r0, b)} A${r0} ${r0} 0 0 0 ${point(r0, a)} Z`;
};

export default function SeasonWheel() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(3);
  const season = SEASONS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg" viewBox="-232 -188 464 376" aria-hidden="true">
          {SEASONS.map((s, i) => (
            <g key={s.id} className="wheel-season" onClick={() => setSelected(i)}>
              {DOSHAS.map((d, k) => (
                <path
                  key={d.id}
                  d={sector(58 + k * 34, 92 + k * 34, i)}
                  className={`wheel-cell is-${s.phases[d.id] ?? 'still'}`}
                  style={{ color: d.color }}
                />
              ))}
              <text
                transform={`translate(${point(173, i * 60)})`}
                textAnchor={i % 3 === 0 ? 'middle' : i < 3 ? 'start' : 'end'}
                className={i === selected ? 'is-on' : undefined}
              >
                {s.name[lang]}
              </text>
            </g>
          ))}
          <path d={sector(58, 160, selected)} className="wheel-pick" />
          <text className="wheel-mid" textAnchor="middle">{mr ? 'वर्ष' : 'The year'}</text>
        </svg>

        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'ऋतू निवडा' : 'Choose a season'}>
            {SEASONS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {s.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel" aria-live="polite">
            <h3>{season.name[lang]} <span>{season.when[lang]}</span></h3>
            <ul>
              {DOSHAS.filter((d) => season.phases[d.id]).map((d) => (
                <li key={d.id}>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <rect x={1} y={1} width={18} height={18} className={`wheel-cell is-${season.phases[d.id]}`} style={{ color: d.color }} />
                  </svg>
                  <strong>{d.name[lang]}</strong> {STATE[season.phases[d.id]!][lang]}
                </li>
              ))}
            </ul>
            <p>{season.advice[lang]}</p>
          </div>
          <div className="wheel-legend">
            {DOSHAS.map((d) => (
              <span key={d.id}><i style={{ background: d.color }} />{d.name[lang]}</span>
            ))}
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'गडद रंग असेल तिथे दोष वाढलेला, फिकट असेल तिथे साचत असलेला, आणि तुटक रेषा असेल तिथे शमत असलेला. आतले कडे वाताचे, मधले पित्ताचे, बाहेरचे कफाचे. जुन्या ग्रंथांत असे सांगितले आहे; हा वैद्यकीय सल्ला नव्हे.'
          : 'Dark means the doṣa rises, pale means it gathers, a dashed outline means it settles. Rings from the centre: vāta, pitta, kapha. This is the scheme of the classical texts, not medical advice.'}
      </figcaption>
    </figure>
  );
}
