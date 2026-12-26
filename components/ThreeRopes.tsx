'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Tamas', '“Five more minutes …”', 'Heavy, dark, sluggish. Sleep pulls the blanket over the head. And the rope? Laziness, not wanting to look.'],
    mr: ['तम', '‘आणखी पाच मिनिटे …’', 'जड, अंधुक, सुस्त. पांघरूण डोक्यावर ओढून पुन्हा झोपावेसे वाटते. आणि दोरी कोणती? आळसाची, न बघण्याची.'] },
  { en: ['Rajas', '“Where’s my phone?!”', 'Up at once, three things at a time, already annoyed. The rope: wanting and more wanting.'],
    mr: ['रज', '‘फोन कुठे आहे?!’', 'झटक्यात उठणे, एका वेळी तीन कामे, आणि चिडचिड सुरू. दोरी: हे हवे, आणखी हवे.'] },
  { en: ['Sattva', '“How bright it is today”', 'Clear, light, calm. But this too is a rope, says the Gītā: one clings to feeling good and to knowing.'],
    mr: ['सत्त्व', '‘आज किती छान उजेड आहे’', 'स्वच्छ, हलके, शांत. पण गीता म्हणते, हीसुद्धा दोरीच! सुखाला आणि ज्ञानाला माणूस चिकटतो.'] },
  { en: ['The one who watches', '“Ah, there’s rajas again”', 'Who notices the three? That one isn’t tied. The Gītā calls this one kṣetrajña, “the knower of the field”.'],
    mr: ['पाहणारा', '‘हं, रज आला वाटते’', 'या तिन्हींकडे पाहणारा कोण? तो बांधलेला नाही. गीता त्याला ‘क्षेत्रज्ञ’ म्हणते, म्हणजे शेत जाणणारा.'] },
];

export default function ThreeRopes() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dori-svg" viewBox="0 0 280 200" aria-hidden="true">
          <rect className={['ommkar-night', 'dori-red', 'ommkar-day', 'fg-paper'][selected]} x="6" y="6" width="268" height="188" rx="8" />
          <g className={selected === 0 ? 'dori-pale' : 'fg-ink'} transform="translate(140 172) scale(2.1)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g>
          {selected < 3 && <path className={`dori-rope dori-rope-${selected}`} d="M106 124C126 136 154 136 174 124M106 138C126 150 154 150 174 138M106 152C126 164 154 164 174 152M174 124C214 110 230 90 262 88M106 152C70 166 44 160 18 172" />}
          {selected === 3 && <g><path className="fg-line" d="M16 178C60 170 90 184 124 178M264 178C226 170 196 184 160 178" /><circle className="fg-gold" cx="140" cy="126" r="8" /><path className="fg-line" d="M118 40C128 28 152 28 162 40C152 52 128 52 118 40Z" /><circle className="fg-ink" cx="140" cy="40" r="5" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'गजर वाजला. कोणती दोरी ओढते आहे?' : 'The alarm rings. Which rope is pulling?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'निवडा' : 'Choose'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel dori-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="dori-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'तीन गुण गीता १४.५–९ वरून. गजराचे उदाहरण आमचे!'
          : 'The three guṇas after Gītā 14.5–9. The alarm clock is ours.'}
      </figcaption>
    </figure>
  );
}
