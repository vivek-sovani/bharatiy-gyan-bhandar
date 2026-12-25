'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['The leaf', 'Green', 'No red in it.'],
    mr: ['पान', 'हिरवे', 'यात लाल रंग नाही.'] },
  { en: ['The lime', 'White', 'No red here either.'],
    mr: ['चुना', 'पांढरा', 'इथेही लाल नाही.'] },
  { en: ['Nut and catechu', 'Brown', 'Still no bright red.'],
    mr: ['सुपारी आणि कात', 'तपकिरी', 'अजूनही लालभडक नाही.'] },
  { en: ['Chew them together', 'Red!', 'Where did it come from? From nowhere else. It arose when the things came together.'],
    mr: ['एकत्र चावा', 'लाल!', 'हा आला कुठून? बाहेरून नाही. सगळे एकत्र आले, तेव्हा तो उपजला.'] },
  { en: ['And you?', 'Earth, water, fire, air', 'Nothing in them thinks. But put together as a body, they do. When the body falls apart, that ends too, says the Cārvāka.'],
    mr: ['आणि तुम्ही?', 'पृथ्वी, पाणी, तेज, वायू', 'यातले काहीच विचार करत नाही. पण ते शरीर म्हणून एकत्र आले, की विचार सुरू होतो. शरीर गेले, की विचारही संपतो, असे चार्वाक म्हणतो.'] },
];

export default function WhereDoesRedComeFrom() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vida-svg" viewBox="0 0 260 200" aria-hidden="true">
          {(selected === 0 || selected === 3) && <path className="fg-leaf" d="M130 26C196 40 212 108 130 184C48 108 64 40 130 26Z" />}{selected === 0 && <path className="vida-vein" d="M130 34V176M130 70L92 60M130 70L168 60M130 104L88 98M130 104L172 98M130 136L104 134M130 136L156 134" />}
          {selected === 1 && <g><path className="fg-wood" d="M70 96H190V168A12 12 0 0 1 178 180H82A12 12 0 0 1 70 168Z" /><ellipse className="fg-paper" cx="130" cy="96" rx="60" ry="16" /></g>}
          {selected === 2 && <g><circle className="vida-nut" cx="92" cy="112" r="40" /><path className="vida-vein" d="M62 100Q92 90 122 104M62 122Q92 112 124 126" /><path className="vida-kat" d="M150 146L160 100L200 92L216 136L190 156Z" /></g>}
          {selected === 3 && <path className="vida-red" d="M130 74C164 92 168 128 130 150C92 128 96 92 130 74ZM60 160Q84 150 100 168T150 168T206 158Q200 188 130 190T60 160Z" />}
          {selected === 4 && <g><g className="fg-ink"><circle cx="130" cy="60" r="18" /><path d="M98 176C98 112 110 90 130 90S162 112 162 176Z" /></g><path className="vida-red" d="M130 48C142 56 142 66 130 72C118 66 118 56 130 48Z" /><circle className="fg-wood" cx="40" cy="60" r="16" /><circle className="fg-water" cx="40" cy="140" r="16" /><circle className="fg-fire" cx="220" cy="60" r="16" /><circle className="fg-line" cx="220" cy="140" r="16" /><path className="fg-line" d="M60 68L92 84M60 132L92 122M200 68L168 84M200 132L168 122" /></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'नवे काही उपजते कसे? चार्वाक पानाचा डबा काढतो.' : 'How does something new arise? The Cārvāka takes out his box of pān.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'विडा लावा' : 'Make a vīḍā'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vida-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vida-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'ही उपमा चार्वाकांच्या विरोधकांच्या ग्रंथांतून आपल्यापर्यंत आली.'
          : 'The comparison is handed down in works by opponents of the Cārvākas.'}
      </figcaption>
    </figure>
  );
}
