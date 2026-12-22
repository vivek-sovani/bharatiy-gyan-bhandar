'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

// Order of the day follows Kāmasūtra 1.4. The text gives a sequence, not clock hours.
const DAY: { id: string; name: Text; does: Text; behind: Text }[] = [
  {
    id: 'morning', name: { en: 'Morning', mr: 'सकाळ' },
    does: { en: 'Clean the teeth. A little sandal paste, some kohl for the eyes, a garland. Look in the mirror, chew betel leaf, and get to work.', mr: 'दात स्वच्छ करायचे. थोडे चंदन, डोळ्यांत काजळ, गळ्यात फुलांचा हार. आरशात एकदा पाहायचे, विडा घ्यायचा आणि कामाला लागायचे.' },
    behind: { en: 'Perfumers, garland-makers, betel growers', mr: 'गंधी, माळी, पानमळेवाले' },
  },
  {
    id: 'bath', name: { en: 'Bath', mr: 'स्नान' },
    does: { en: 'Bathe every day, have an oil massage every second day, use a lathering wash every third and shave every fourth.', mr: 'स्नान रोज. अंगाला तेल दर दुसऱ्या दिवशी, फेसाळ उटणे दर तिसऱ्या दिवशी, आणि दाढी दर चौथ्या दिवशी.' },
    behind: { en: 'Water carriers, masseurs, barbers', mr: 'पाणके, मालिश करणारे, न्हावी' },
  },
  {
    id: 'meal', name: { en: 'After the meal', mr: 'जेवणानंतर' },
    does: { en: 'Teach the parrots and mynahs to talk. Watch quails, cocks or rams fight. Pass the time with witty companions.', mr: 'पोपट-मैनांना बोलायला शिकवायचे. लाव्हे, कोंबडे किंवा मेंढे यांची झुंज पाहायची. गमतीदार सोबत्यांबरोबर वेळ घालवायचा.' },
    behind: { en: 'Cooks, bird-keepers, jesters', mr: 'स्वयंपाकी, पक्षी सांभाळणारे, विदूषक' },
  },
  {
    id: 'noon', name: { en: 'Midday', mr: 'दुपार' },
    does: { en: 'A short sleep. The commentary allows it only in summer, when nights are short.', mr: 'थोडी झोप. पण तीही उन्हाळ्यातच, कारण तेव्हा रात्र लहान असते, असे टीकाकार बजावतात.' },
    behind: { en: 'Everyone else is still working', mr: 'बाकी सगळ्यांचे काम चालूच' },
  },
  {
    id: 'afternoon', name: { en: 'Afternoon', mr: 'तिसरा प्रहर' },
    does: { en: 'Dress well and go out to meet friends. Gatherings are for poetry, the arts and good conversation.', mr: 'नीटनेटके कपडे घालून मित्रांना भेटायचे. काव्य, कला आणि रंगलेल्या गप्पा यांसाठी मैफल जमवायची.' },
    behind: { en: 'Weavers, jewellers, poets', mr: 'विणकर, सोनार, कवी' },
  },
  {
    id: 'evening', name: { en: 'Evening', mr: 'संध्याकाळ' },
    does: { en: 'Music. The room is swept, scented and decked with flowers, and a lute hangs on its peg. Now he waits for his beloved.', mr: 'गाणे-बजावणे. खोली झाडून, सुगंधित करून फुलांनी सजवलेली. खुंटीला वीणा टांगलेली. आता वाट पाहायची ती प्रिय व्यक्तीची.' },
    behind: { en: 'Musicians, lute-makers, lamp-lighters', mr: 'गायक-वादक, वीणा घडवणारे, दिवे लावणारे' },
  },
];

const spot = (i: number) => {
  const a = Math.PI * (1 - (i + 0.5) / DAY.length);
  return [Number((190 + 158 * Math.cos(a)).toFixed(1)), Number((178 - 140 * Math.sin(a)).toFixed(1))];
};

export default function CityDay() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const part = DAY[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg" viewBox="0 0 380 216" aria-hidden="true">
          <path d="M32 178 A158 140 0 0 1 348 178" className="day-path" />
          <path d="M10 178 H370" className="day-ground" />
          <path d="M112 178 V136 h42 V178 M154 178 V112 h58 V178 M212 178 V142 h50 V178 M154 112 q29 -26 58 0" className="day-house" />
          <path d="M172 178 v-24 q11 -13 22 0 v24 Z M124 150 h12 v12 h-12 Z M230 154 h12 v12 h-12 Z" className={selected > 3 ? 'day-window is-lit' : 'day-window'} />
          {DAY.map((d, i) => {
            const [x, y] = spot(i);
            return (
              <g key={d.id} className="wheel-season" onClick={() => setSelected(i)}>
                <circle cx={x} cy={y} r={22} fill="transparent" />
                <circle cx={x} cy={y} r={i === selected ? 17 : 8} className={i === selected ? 'day-sun is-on' : 'day-sun'} />
              </g>
            );
          })}
          <text x={32} y={204} className="day-text">{mr ? 'पहाट' : 'Dawn'}</text>
          <text x={348} y={204} textAnchor="end" className="day-text">{mr ? 'रात्र' : 'Night'}</text>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'दिवसाची वेळ निवडा' : 'Choose a time of day'}>
            {DAY.map((d, i) => (
              <button key={d.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {d.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel day-panel" aria-live="polite">
            <h3>{part.name[lang]}</h3>
            <p>{part.does[lang]}</p>
            <p className="day-behind"><strong>{mr ? 'यामागे कोणाचे हात?' : 'Whose work is behind it?'}</strong> {part.behind[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'कामसूत्राच्या पहिल्या भागातल्या चौथ्या अध्यायातली दिनचर्या, थोडक्यात. ग्रंथात क्रम आहे, घड्याळाच्या वेळा नाहीत. ‘यामागे कोणाचे हात’ हा आमचा अंदाज आहे; ग्रंथातली यादी नव्हे.'
          : 'A short version of the daily routine in Kāmasūtra 1.4. The text gives the order of the day, not clock times. “Whose work is behind it” is our own reading, not a list from the text.'}
      </figcaption>
    </figure>
  );
}
