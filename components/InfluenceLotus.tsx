'use client';

import { useState } from 'react';
import type { Evidence, Force, ForceId } from '@/lib/topic-context';
import { useLanguage } from '@/lib/LanguageContext';

const COLOR: Record<ForceId, string> = {
  political: 'var(--ac-order)',
  economic: 'var(--ac-knowledge)',
  social: 'var(--ac-ethics)',
  scientific: 'var(--ac-heterodox)',
  ritual: 'var(--ac-mind)',
  land: 'var(--ac-liberation)',
};

const LENGTH = { 1: 78, 2: 108, 3: 138 } as const;

const petal = (len: number) =>
  `M0 -26 C ${len * 0.36} ${-26 - len * 0.35}, ${len * 0.26} ${-26 - len * 0.78}, 0 ${-26 - len} C ${-len * 0.26} ${-26 - len * 0.78}, ${-len * 0.36} ${-26 - len * 0.35}, 0 -26 Z`;

const EVIDENCE: Record<Evidence, { en: string; mr: string }> = {
  documented: { en: 'Documented', mr: 'पुरावा आहे' },
  inferred: { en: 'Inferred', mr: 'अंदाज' },
  debated: { en: 'Debated', mr: 'मतभेद' },
};

export function EvidenceTag({ value }: { value: Evidence }) {
  const { lang } = useLanguage();
  return <span className={`ev-tag ev-${value}`}>{EVIDENCE[value][lang]}</span>;
}

export default function InfluenceLotus({ forces }: { forces: Force[] }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const strongest = forces.reduce((a, b) => (b.weight > a.weight ? b : a));
  const [selected, setSelected] = useState<ForceId>(strongest.id);
  const active = forces.find((f) => f.id === selected) ?? strongest;
  const prose = forces.every((f) => f.prose);
  const choose = (id: ForceId) => {
    setSelected(id);
    if (prose) document.getElementById(`force-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const strength = mr ? ['', 'थोडा', 'मध्यम', 'मोठा'] : ['', 'Light', 'Moderate', 'Strong'];

  return (
    <>
    <div className="lotus">
      <svg className="lotus-svg" viewBox="-172 -172 344 344" aria-hidden="true">
        {[1, 2, 3].map((w) => (
          <circle key={w} r={26 + LENGTH[w as 1 | 2 | 3]} className="lotus-ring" />
        ))}
        {forces.map((f, i) => (
          <g key={f.id} transform={`rotate(${(i * 360) / forces.length})`}>
            <path
              d={petal(LENGTH[f.weight])}
              className={`lotus-petal${f.id === active.id ? ' is-on' : ''}`}
              style={{ color: COLOR[f.id] }}
              onClick={() => choose(f.id)}
            />
          </g>
        ))}
        <circle r={24} className="lotus-core" />
      </svg>

      <div className="lotus-side">
        <div className="lotus-keys" role="group" aria-label={mr ? 'एक घटक निवडा' : 'Choose a force'}>
          {forces.map((f) => (
            <button
              key={f.id}
              type="button"
              className="lotus-key"
              aria-pressed={f.id === active.id}
              onClick={() => choose(f.id)}
              style={{ '--force': COLOR[f.id] } as React.CSSProperties}
            >
              <span className="lotus-dot" aria-hidden="true" />
              {f.label}
            </button>
          ))}
        </div>
        {!prose && <div className="lotus-panel" aria-live="polite" style={{ '--force': COLOR[active.id] } as React.CSSProperties}>
          <div className="eyebrow">
            {active.label} · {mr ? 'प्रभाव' : 'Influence'}: {strength[active.weight]}
          </div>
          <h3>{active.headline}</h3>
          <ul>
            {active.points.map((p) => (
              <li key={p.text}>
                <EvidenceTag value={p.evidence} />
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </div>}
      </div>
    </div>
    {prose && (
      <div className="force-read">
        {forces.map((f) => (
          <article key={f.id} id={`force-${f.id}`} className="tw-anchor" style={{ '--force': COLOR[f.id] } as React.CSSProperties}>
            <div className="eyebrow"><span className="lotus-dot" aria-hidden="true" /> {f.label} · {mr ? 'प्रभाव' : 'Influence'}: {strength[f.weight]}</div>
            <h3>{f.headline}</h3>
            {f.prose!.map((p) => <p key={p}>{p}</p>)}
          </article>
        ))}
      </div>
    )}
    </>
  );
}
