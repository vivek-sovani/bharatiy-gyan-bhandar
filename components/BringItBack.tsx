'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. Sit', 'Upright and at ease', 'Patañjali needs only two words for the posture: steady, comfortable.'],
    mr: ['१. बसा', 'ताठ, पण आरामात', 'आसनासाठी पतंजलींना दोनच शब्द पुरतात: स्थिर आणि सुखकर.'] },
  { en: ['2. Breathe', 'In … and out, longer', 'Nothing special. Just follow the breath.'],
    mr: ['२. श्वास', 'आत … आणि बाहेर, जरा लांब', 'विशेष काही नाही. फक्त श्वासाकडे लक्ष.'] },
  { en: ['3. Gone', '“Did I reply to that message?”', 'After four breaths the mind is somewhere else. It happens to everybody.'],
    mr: ['३. गेले!', '‘त्या मेसेजला उत्तर दिले का मी?’', 'चार श्वासांनंतर मन दुसरीकडे. सगळ्यांचे असेच होते.'] },
  { en: ['4. Back', 'Bring it back, without scolding', 'This is the practice. Not staying put, but coming back.'],
    mr: ['४. परत', 'न रागावता परत आणा', 'हीच खरी साधना. मन एका जागी राहणे नव्हे, तर त्याला पुन्हा पुन्हा परत आणणे.'] },
  { en: ['5. Again', 'And again', '“Wherever the restless mind wanders, from there bring it back” (Gītā 6.26). The rest is patience.'],
    mr: ['५. पुन्हा', 'आणि पुन्हा', '‘चंचल मन जिथे जिथे जाईल, तिथून तिथून त्याला परत आणावे’ (गीता ६.२६). बाकी फक्त धीर हवा.'] },
];

export default function BringItBack() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg parat-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-line" d="M20 184H260" /><g className="fg-red" transform="translate(120 182) scale(2.1)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g>
          {selected === 1 && <path className="fg-line" d="M136 104C160 96 166 116 188 106S216 98 234 108M138 114C160 108 168 126 190 116" />}
          {selected >= 2 && <path className="fg-line" opacity=".5" d="M130 94C160 70 130 40 176 44S196 20 224 32" strokeDasharray="5 5" />}
          {selected === 2 && <g><rect className="fg-ink" x="222" y="14" width="32" height="54" rx="5" /><rect className="fg-paper" x="226" y="21" width="24" height="38" /><circle className="fg-fire" cx="246" cy="22" r="6" /></g>}
          {selected === 3 && <path className="fg-redline" d="M224 50C210 96 180 104 148 104M160 94L147 104L160 114" />}
          {selected === 4 && <path className="fg-redline" d="M110 88C40 70 40 20 90 30S130 60 122 84M132 88C150 20 210 20 200 60S160 96 146 98M150 118C210 110 260 130 240 156S180 150 158 134" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'पाच पावले. चौथे सर्वांत महत्त्वाचे.' : 'Five steps. The fourth is the most important one.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'करून पाहा' : 'Try it out'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel parat-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="parat-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'योगसूत्र २.४६ आणि गीता ६.२६ नुसार. फोनचे उदाहरण आमचे.'
          : 'After Yoga-sūtra 2.46 and Gītā 6.26. The phone is ours.'}
      </figcaption>
    </figure>
  );
}
