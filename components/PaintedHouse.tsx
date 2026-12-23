'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const SPOTS: { id: string; name: Text; title: Text; text: Text }[] = [
  { id: 'wall', name: { en: 'The wall', mr: 'भिंत' }, title: { en: 'A peacock and chicks', mr: 'मोर आणि पिल्ले' }, text: { en: 'On the outer walls Meena women paint what lives around them: peacocks, tigers, cats. Every line is drawn freehand, with a twist of cloth or hair.', mr: 'बाहेरच्या भिंतींवर मीणा बायका भोवती दिसणारे जग रंगवतात: मोर, वाघ, मांजरे. प्रत्येक रेघ हातानेच, कापडाच्या किंवा केसांच्या बोळ्याने.' } },
  { id: 'yard', name: { en: 'The courtyard', mr: 'अंगण' }, title: { en: 'A chowk to sit on', mr: 'बसायचा चौक' }, text: { en: 'In the middle a large square or star. At a wedding or a feast the stool is placed on it, and whoever sits there is the guest of honour.', mr: 'मधोमध मोठा चौकोन किंवा तारा. लग्नात किंवा सणाला पाट त्याच्यावर मांडतात. तिथे बसेल तो मानाचा पाहुणा.' } },
  { id: 'feet', name: { en: 'The path', mr: 'वाट' }, title: { en: 'Paglya', mr: 'पगल्या' }, text: { en: 'Small feet for Lakṣmī at Diwali. They lead from the gate to the door, for a goddess should not have to ask the way.', mr: 'दिवाळीला लक्ष्मीची छोटी पावले. फाटकापासून दारापर्यंत. देवीला वाट विचारायला लागू नये!' } },
  { id: 'door', name: { en: 'The doorway', mr: 'दार' }, title: { en: 'A frame for every arrival', mr: 'येणाऱ्यासाठी चौकट' }, text: { en: 'Triangles and lattices run round the door. The richest border is always where people come in.', mr: 'दाराभोवती त्रिकोण आणि जाळ्यांची नक्षी. सर्वांत दाट काठ नेहमी माणसे आत येतात तिथेच.' } },
  { id: 'barn', name: { en: 'The grain bin', mr: 'कणगी' }, title: { en: 'Even the store is dressed', mr: 'कणगीलाही दागिने' }, text: { en: 'The clay bin for the grain is painted too. What feeds the house shares in the feast.', mr: 'धान्याची मातीची कणगीही रंगवतात. जी घराला जेवू घालते तिलाही सणात वाटा.' } },
];

export default function PaintedHouse() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = SPOTS[selected];
  const on = (id: string) => `ghar-art${now.id === id ? ' is-on' : ''}`;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg ghar-svg" viewBox="0 0 320 290" aria-hidden="true">
          <path className="ghar-roof" d="M14 62 L60 18 H232 L276 62 Z" />
          <rect className="ghar-wall" x={26} y={62} width={238} height={100} />
          <path className="ghar-floor" d="M26 162 H264 L310 282 H10 Z" />
          <rect className="ghar-door" x={170} y={84} width={44} height={78} />
          <g className={on('wall')}>
            <path d="M58 142 C52 122 60 106 76 104 C76 92 84 84 92 88 C98 90 98 98 92 100 C94 118 88 134 74 140 Z M92 90 L100 92 M66 142 V152 M76 140 V152 M60 116 C44 104 38 90 44 76 M62 112 C52 98 52 86 58 74 M66 108 C62 96 66 84 72 76" />
            <path d="M108 148 C108 140 116 138 120 142 C122 136 128 136 128 141 C126 148 118 152 108 148 Z M136 148 C136 140 144 138 148 142 C150 136 156 136 156 141 C154 148 146 152 136 148 Z" />
          </g>
          <g className={on('door')}>
            <path d="M160 162 V74 H224 V162 M160 86 l10 -6 l-10 -6 M160 102 l8 -6 M160 118 l8 -6 M160 134 l8 -6 M160 150 l8 -6 M224 102 l-8 -6 M224 118 l-8 -6 M224 134 l-8 -6 M224 150 l-8 -6 M170 74 l8 8 l8 -8 l8 8 l8 -8 l8 8 l6 -8" />
          </g>
          <g className={on('yard')}>
            <path d="M96 184 L140 220 L96 256 L52 220 Z M96 196 L126 220 L96 244 L66 220 Z M96 184 V256 M52 220 H140 M74 202 L118 238 M118 202 L74 238 M60 190 h14 M60 190 v12 M132 190 h-14 M132 190 v12 M60 250 h14 M60 250 v-12 M132 250 h-14 M132 250 v-12" />
          </g>
          <g className={on('feet')}>
            {[[214, 266], [200, 246], [206, 226], [192, 206], [198, 186]].map(([x, y]) => <path key={y} d={`M${x - 4} ${y + 6} q-3 -10 4 -12 q7 2 4 12 q-4 4 -8 0 M${x - 5} ${y - 9} v-1 M${x} ${y - 11} v-1 M${x + 5} ${y - 9} v-1`} />)}
          </g>
          <path className="ghar-bin" d="M244 206 Q242 166 268 162 Q294 166 292 206 Z" />
          <g className={on('barn')}>
            <path d="M247 186 h42 M246 196 h44 M250 186 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 M258 176 q10 -10 20 0" />
          </g>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'घरातली जागा निवडा' : 'Choose a place in the house'}>
            {SPOTS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel ghar-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="ghar-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'घर काल्पनिक आहे. नक्षी राजस्थानातल्या मांडण्यांच्या पद्धतीची.'
          : 'The house is imaginary, the patterns follow the manner of Rajasthan.'}
      </figcaption>
    </figure>
  );
}
