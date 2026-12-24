'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { LIVING_TRY } from '@/lib/living-try';

export default function LivingTry({ id }: { id: string }) {
  const { lang } = useLanguage();
  const [selected, setSelected] = useState(0);
  const words = LIVING_TRY[id][lang === 'mr' ? 'mr' : 'en'];
  const item = words.items[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <div className="try-board" aria-hidden="true">
          <span key={selected} className={item.show.length > 13 ? 'try-show try-show-long' : 'try-show'}>{item.show}</span>
        </div>
        <div className="lotus-side">
          <p className="begam-ask">{words.ask}</p>
          <div className="lotus-keys" role="group" aria-label={words.ask}>
            {words.items.map((it, i) => (
              <button key={it.key} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{it.key}</button>
            ))}
          </div>
          <div className="wheel-panel rikami-panel" aria-live="polite">
            <h3>{item.title}</h3>
            <p className="rikami-text">{item.body}</p>
          </div>
        </div>
      </div>
      <figcaption>{words.caption}</figcaption>
    </figure>
  );
}
