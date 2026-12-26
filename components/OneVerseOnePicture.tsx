'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const BIRD = 'M-22 -4C-16 -20 6 -22 14 -16C18 -26 32 -24 32 -15L40 -11L31 -8C28 4 10 10 -2 8L-4 14H-8L-8 7L-34 12Z';

const ITEMS = [
  { en: ['Crow and cuckoo', '“When spring comes …”', 'Both are black. How do you tell them apart? Wait for spring. Then the crow is a crow and the cuckoo a cuckoo.'],
    mr: ['कावळा आणि कोकीळ', '‘वसंत आला, की …’', 'दोघेही काळेच. मग फरक कसा कळणार? वसंताची वाट पाहा. तेव्हा कावळा तो कावळा, आणि कोकीळ ती कोकीळ.'] },
  { en: ['The laden tree', '“Trees with fruit bend”', 'The fuller the branches, the lower they hang. A dry stick doesn’t bend. It breaks.'],
    mr: ['फळांनी वाकलेले झाड', '‘फळे आली, की झाड वाकते’', 'जितकी जास्त फळे, तितक्या फांद्या खाली. सुकलेली काठी वाकत नाही. ती मोडते.'] },
  { en: ['The treasure nobody can steal', 'Learning', 'No thief takes it, no king, no brother asks for his share. And if you spend it, it grows.'],
    mr: ['न चोरता येणारा ठेवा', 'विद्या', 'चोर नेत नाही, राजा नेत नाही, भाऊ वाटणी मागत नाही. आणि खर्च केली, की वाढते!'] },
  { en: ['The small and the wide', '“The whole earth is a family”', '“This one is ours, that one a stranger,” is how the small-minded count. For the generous the whole earth is a family.'],
    mr: ['छोटे मन, मोठे मन', '‘वसुधैव कुटुम्बकम्’', '‘हा आपला, तो परका’, असा भेद छोट्या मनाची माणसे करतात. उदार माणसाला सगळी पृथ्वीच कुटुंब वाटते.'] },
];

export default function OneVerseOnePicture() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg olee-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-line" d="M14 178H266" />
          {selected === 0 && <g><path className="fg-wood" d="M20 128H260V136H20Z" /><g className="fg-ink"><path transform="translate(82 118) scale(1.2)" d={BIRD} /><path transform="translate(200 118) scale(-1.2 1.2)" d={BIRD} /></g><path className="fg-leaf" d="M168 60C180 44 196 48 198 60C186 70 174 70 168 60ZM206 48C216 36 230 40 232 50C222 58 212 56 206 48Z" /><path className="fg-redline" d="M146 74C140 80 140 90 146 96M136 68C126 78 126 94 136 104" /></g>}
          {selected === 1 && <g><path className="fg-wood" d="M66 178C70 120 74 70 110 48C160 34 214 74 226 124L218 126C202 86 160 54 118 62C90 80 86 130 84 178Z" /><path className="fg-leaf" d="M78 60C70 24 130 6 158 30C200 22 244 70 232 112C204 74 150 52 112 66C100 72 86 74 78 60Z" />{[[150, 84], [178, 98], [202, 120], [222, 142], [128, 82]].map(([x, y]) => <circle key={x} className="fg-gold" cx={x} cy={y} r="10" />)}</g>}
          {selected === 2 && <g><path className="fg-wood" d="M70 96H210V178H70ZM70 90C70 56 210 56 210 90Z" /><path className="fg-paper" d="M96 34H184V82H96Z" /><path className="fg-line" d="M108 48H172M108 58H172M108 68H152" /><rect className="fg-gold" x="130" y="104" width="20" height="24" rx="3" /></g>}
          {selected === 3 && <g><circle className="fg-water" cx="140" cy="96" r="70" /><path className="fg-leaf" d="M92 60C116 40 136 52 128 74C118 96 96 98 88 84ZM146 84C174 66 202 80 196 108C184 136 154 134 150 116ZM104 122C122 116 134 130 124 146C112 150 102 138 104 122Z" /><path className="fg-redline" d="M82 170C100 186 180 186 198 170" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'दोन ओळी, एक चित्र, आणि ते कधीच विसरले जात नाही.' : 'Two lines, one picture, and you never forget it.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'श्लोक निवडा' : 'Choose a verse'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel olee-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="olee-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'प्रसिद्ध सुभाषिते, आमच्या शब्दांत. असे श्लोक अनेक संग्रहांत येतात, बहुतेक वेळा कवीच्या नावाशिवाय.'
          : 'Well-known subhāṣitas, retold. Such verses appear in many collections, often without a name.'}
      </figcaption>
    </figure>
  );
}
