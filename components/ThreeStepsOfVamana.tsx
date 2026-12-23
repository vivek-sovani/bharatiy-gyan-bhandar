'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['A small boy', '“Three steps of land, please.”', 'King Bali is known never to say no. He laughs: “Only three?”'],
    mr: ['छोटा बटू', '‘तीन पावले जमीन द्या.’', 'बळीराजा कोणालाच नाही म्हणत नाही, अशी त्याची ख्याती. तो हसतो: ‘तीनच?’'] },
  { en: ['1', 'The whole earth', 'The boy grows, and grows.'],
    mr: ['१', 'सगळी पृथ्वी', 'बटू वाढतो, वाढतच जातो.'] },
  { en: ['2', 'The whole sky', 'Nothing is left for the third step.'],
    mr: ['२', 'सगळे आकाश', 'तिसऱ्या पावलाला जागाच उरत नाही.'] },
  { en: ['3', '“Put it on my head.”', 'Bali keeps his word. Vāmana is so moved that he becomes his gatekeeper.'],
    mr: ['३', '‘माझ्या डोक्यावर ठेव.’', 'बळी शब्द पाळतो. वामन इतका प्रसन्न होतो, की त्याचा द्वारपाल होतो.'] },
  { en: ['Every year', '“May sorrow go, may Bali’s kingdom come”', 'In Kerala Bali is welcomed at Onam, in Maharashtra on Balipratipadā. The one who lost is still loved.'],
    mr: ['दर वर्षी', '‘इडा पिडा टळो, बळीचे राज्य येवो’', 'केरळात ओणमला, महाराष्ट्रात बलिप्रतिपदेला बळीचे स्वागत होते. हरलेला राजाच आजही लाडका आहे.'] },
];

export default function ThreeStepsOfVamana() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg trivikram-svg" viewBox="0 0 280 210" aria-hidden="true">
          <path className="fg-line" d="M6 196H274" />
          {selected === 0 && <g><g className="fg-gold"><circle cx="90" cy="152" r="9" /><path d="M78 196C78 172 82 163 90 163S102 172 102 196Z" /><path className="fg-line" d="M58 134C70 118 106 118 118 134Z" /><path className="fg-line" d="M88 126V152" /></g><g className="fg-red"><circle cx="196" cy="106" r="14" /><path d="M168 196C168 142 180 122 196 122S224 142 224 196ZM182 94L186 78L196 88L206 78L210 94Z" /></g></g>}
          {(selected === 1 || selected === 2) && <g><path className="fg-leaf" d="M6 196C60 172 220 172 274 196V206H6Z" />{selected === 2 && <g className="trivikram-star">{[[30, 24], [70, 12], [116, 22], [230, 30], [256, 12], [196, 14]].map(([x, y]) => <path key={x} d={`M${x} ${y - 6}L${x + 2} ${y - 1}L${x + 7} ${y}L${x + 2} ${y + 2}L${x} ${y + 7}L${x - 2} ${y + 2}L${x - 7} ${y}L${x - 2} ${y - 1}Z`} />)}</g>}<g className="trivikram-body"><circle cx="140" cy="46" r="15" /><path d="M122 116V78C122 66 128 62 140 62S158 66 158 78V116Z" /></g><path className="trivikram-limb" d={selected === 1 ? 'M132 112L110 186M150 112L186 184' : 'M132 112V188M150 108L196 84L246 44'} /></g>}
          {selected === 3 && <g><g className="fg-red"><circle cx="140" cy="140" r="14" /><path d="M102 196C102 168 120 156 140 156S178 168 178 196Z" /></g><path className="trivikram-foot" d="M100 116C100 104 118 104 130 92L138 10H172L170 92C172 106 178 118 166 122H108C102 122 100 120 100 116Z" /></g>}
          {selected === 4 && <g><path className="fg-red" d="M98 72H182L176 84H104ZM138 72C120 62 120 38 140 28C160 38 160 62 142 72Z" />{['fg-gold', 'fg-leaf', 'fg-red', 'fg-gold'].map((c, i) => <ellipse key={i} className={c} cx="140" cy="172" rx={112 - i * 28} ry={24 - i * 6} />)}<path className="fg-line" d="M104 84V142M176 84V142" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'वामन आणि बळीराजा.' : 'Vāmana and King Bali.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'तीन पावले' : 'Three steps'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel trivikram-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="trivikram-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'भागवतपुराण, स्कंध ८ नुसार. शेवटची ओळ दिवाळीतली.'
          : 'After the Bhāgavata-purāṇa, book 8. The refrain is from Marathi homes at Dīvāḷī.'}
      </figcaption>
    </figure>
  );
}
