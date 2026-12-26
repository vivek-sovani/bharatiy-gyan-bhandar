'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const SIGNS: { id: string; name: Text; title: Text; text: Text; art: ReactNode }[] = [
  { id: 'feet', name: { en: 'Small feet', mr: 'छोटी पावले' }, title: { en: '“Come in, Lakṣmī”', mr: '“लक्ष्मी, आत ये”' }, text: { en: 'On the full moon after Durgā-pūjā small footprints lead from the door to the store-room. They always point inwards.', mr: 'दुर्गापूजेनंतरच्या पौर्णिमेला दारापासून कोठीपर्यंत छोटी पावले काढतात. ती नेहमी आत येणारीच असतात.' }, art: <>{[[-26, 62, -8], [24, 24, 8], [-26, -14, -8], [24, -52, 8]].map(([x, y, a]) => <g key={y} transform={`translate(${x} ${y}) rotate(${a})`}><path className="vratam-line" d="M-7 16 C-14 4 -10 -10 0 -12 C10 -10 12 4 7 16 C4 22 -4 22 -7 16 Z" />{[-9, -4, 1, 6, 11].map((t, i) => <circle key={t} className="vratam-dot" cx={t} cy={-19 + Math.abs(i - 1.5) * 1.5} r={2.6} />)}</g>)}</> },
  { id: 'paddy', name: { en: 'Paddy', mr: 'भाताच्या लोंब्या' }, title: { en: '“Fill the barn”', mr: '“कोठार भरू दे”' }, text: { en: 'A wish for the harvest, painted with the last harvest itself. The paste is made of rice.', mr: 'पुढच्या पिकाची इच्छा, आणि ती काढलेली मागच्या पिकाच्या पिठाने. कारण पीठ तांदळाचेच असते.' }, art: <>{[-34, 0, 34].map((x) => <g key={x} transform={`translate(${x} 0) rotate(${x / 3})`}><path className="vratam-line" d="M0 76 C-4 30 4 -10 0 -70" />{[-60, -46, -32, -18, -4].map((y) => <g key={y}><path className="vratam-fill" d={`M0 ${y + 10} C6 ${y + 6} 12 ${y} 14 ${y - 8} C6 ${y - 6} 1 ${y} 0 ${y + 10} Z`} /><path className="vratam-fill" d={`M0 ${y + 10} C-6 ${y + 6} -12 ${y} -14 ${y - 8} C-6 ${y - 6} -1 ${y} 0 ${y + 10} Z`} /></g>)}</g>)}</> },
  { id: 'fish', name: { en: 'Fish', mr: 'मासे' }, title: { en: '“Children, and plenty of them”', mr: '“घर लेकरांनी भरू दे”' }, text: { en: 'Fish lay countless eggs. In the river country of Bengal and Mithila they belong to weddings and stand for luck and children.', mr: 'मासे असंख्य अंडी घालतात. बंगाल आणि मिथिला हा नद्यांचा मुलूख, म्हणून लग्नात मासा हवाच. तो सौभाग्याची आणि संततीची खूण.' }, art: <>{[[0, -34, 1], [0, 34, -1]].map(([x, y, f]) => <g key={y} transform={`translate(${x} ${y}) scale(${f} 1)`}><path className="vratam-line" d="M-54 0 C-34 -26 14 -26 38 0 C14 26 -34 26 -54 0 Z M38 0 L62 -18 V18 Z M-34 -13 Q-26 0 -34 13" />{[-14, 0, 14].map((s) => <path key={s} className="vratam-line" d={`M${s} -13 Q${s + 9} 0 ${s} 13`} />)}<circle className="vratam-dot" cx={-42} cy={-2} r={3} /></g>)}</> },
  { id: 'owl', name: { en: 'Owl', mr: 'घुबड' }, title: { en: '“Watch over the grain”', mr: '“धान्यावर नजर ठेव”' }, text: { en: 'Elsewhere the owl is a bad omen. In Bengal she carries Lakṣmī, and rightly so. For she catches the mice in the barn.', mr: 'इतरत्र घुबड अशुभ. बंगालमध्ये मात्र ते लक्ष्मीचे वाहन, आणि ते बरोबरच आहे. कोठारातले उंदीर तेच तर पकडते!' }, art: <><path className="vratam-line" d="M-34 -40 C-44 10 -30 66 0 70 C30 66 44 10 34 -40 C24 -62 14 -50 0 -50 C-14 -50 -24 -62 -34 -40 Z" /><circle className="vratam-line" cx={-14} cy={-26} r={11} /><circle className="vratam-line" cx={14} cy={-26} r={11} /><circle className="vratam-dot" cx={-14} cy={-26} r={4.5} /><circle className="vratam-dot" cx={14} cy={-26} r={4.5} /><path className="vratam-fill" d="M-5 -16 H5 L0 -4 Z" />{[10, 26, 42].map((y) => <path key={y} className="vratam-line" d={`M-20 ${y} q7 9 13 0 q7 9 14 0 q7 9 13 0`} />)}</> },
  { id: 'ornament', name: { en: 'Comb and bangles', mr: 'फणी आणि बांगड्या' }, title: { en: '“I should like these”', mr: '“मलाही हे हवे”' }, text: { en: 'In some vows girls draw the very things they wish for: a comb, a mirror, jewellery, a boat. The drawing asks for them on their behalf.', mr: 'काही व्रतांत मुली हव्या असलेल्या वस्तूच काढतात: फणी, आरसा, दागिने, होडी. मागणे बोलायचे नाही, चित्रच ते मागते.' }, art: <><path className="vratam-line" d="M-52 -50 H52 V-26 H-52 Z" />{Array.from({ length: 12 }, (_, i) => <path key={i} className="vratam-line" d={`M${-46 + i * 8.4} -26 V4`} />)}<circle className="vratam-line" cx={-28} cy={44} r={20} /><circle className="vratam-line" cx={-28} cy={44} r={14} /><circle className="vratam-line" cx={28} cy={44} r={20} /><circle className="vratam-line" cx={28} cy={44} r={14} /></> },
];

export default function WishInRice() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = SIGNS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vratam-svg" viewBox="-110 -110 220 220" aria-hidden="true">
          <rect className="vratam-earth" x={-106} y={-106} width={212} height={212} rx={10} />
          <g key={now.id}>{now.art}</g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ही चित्रे म्हणजे न लिहिलेली पत्रे. कोणते वाचायचे?' : 'These pictures are letters without writing. Which one will you read?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'चित्र निवडा' : 'Choose a picture'}>
            {SIGNS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel vratam-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="vratam-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'अवतरणातले शब्द आमचे. चित्रांचे अर्थ गावागणिक थोडे बदलतात.'
          : 'The words in quotation marks are ours. The meanings vary a little from village to village.'}
      </figcaption>
    </figure>
  );
}
