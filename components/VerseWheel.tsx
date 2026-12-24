'use client';

import { useState } from 'react';
import type { VerseText } from '@/lib/verses';

export default function VerseWheel({ wheel, name }: { wheel: NonNullable<VerseText['wheel']>; name: string }) {
  const [selected, setSelected] = useState(0);
  const { ask, items } = wheel;
  const [, title, body] = items[selected];
  const narrow = Math.min(1, 6 / items.length);

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg" viewBox="0 0 240 220" aria-hidden="true">
          {items.map((_, i) => (
            <path key={i} className={i === selected ? 'fg-gold' : 'fg-paper'} transform={`rotate(${(i * 360) / items.length} 120 110) translate(${120 - 120 * narrow} 0) scale(${narrow} 1)`} d="M120 92C98 74 100 40 120 18C140 40 142 74 120 92Z" />
          ))}
          <circle className="fg-line" cx="120" cy="110" r="13" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{ask}</p>
          <div className="lotus-keys" role="group" aria-label={name}>
            {items.map(([label], i) => (
              <button key={label} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{label}</button>
            ))}
          </div>
          <div className="wheel-panel" aria-live="polite">
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
