import type { StoryFigureId } from '@/lib/topic-context';

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 } as const;
const faint = { ...line, strokeOpacity: 0.4 } as const;

function EclipseFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M10 100 Q100 -10 190 100" {...faint} strokeDasharray="3 4" />
      {[[34, 76, 14], [68, 53, 8], [100, 45, 0], [132, 53, -8], [166, 76, -14]].map(([x, y, off]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={12} fill="var(--gold)" fillOpacity={0.55} stroke="currentColor" />
          <circle cx={x + off} cy={y} r={11.5} fill="currentColor" fillOpacity={Math.abs(off) > 10 ? 0.35 : 0.8} />
        </g>
      ))}
      <line x1={10} y1={108} x2={190} y2={108} {...line} />
    </svg>
  );
}

function LineageFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(0 ${i * 21})`}>
          <rect x={22} y={10} width={156} height={15} rx={3} fill="var(--gold)" fillOpacity={0.12 + i * 0.08} stroke="currentColor" />
          <line x1={34} y1={17.5} x2={84} y2={17.5} {...faint} strokeDasharray="7 3 3 3" />
          <line x1={108} y1={17.5} x2={166} y2={17.5} {...faint} strokeDasharray="5 3 8 3" />
        </g>
      ))}
      <line x1={96} y1={2} x2={96} y2={118} {...line} />
    </svg>
  );
}

function PolygonFigure() {
  const poly = (n: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      return `${(100 + 52 * Math.cos(a)).toFixed(2)},${(60 + 52 * Math.sin(a)).toFixed(2)}`;
    }).join(' ');
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <circle cx={100} cy={60} r={52} fill="var(--gold)" fillOpacity={0.18} stroke="currentColor" strokeWidth={2} />
      <polygon points={poly(4)} {...faint} />
      <polygon points={poly(8)} {...faint} />
      <polygon points={poly(16)} {...line} />
      <line x1={48} y1={60} x2={152} y2={60} {...line} strokeDasharray="4 3" />
    </svg>
  );
}

function RediscoveryFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M100 30 Q66 12 26 24 V98 Q66 86 100 104 Q134 86 174 98 V24 Q134 12 100 30 Z" fill="var(--gold)" fillOpacity={0.18} stroke="currentColor" strokeWidth={1.5} />
      <line x1={100} y1={30} x2={100} y2={104} {...line} />
      {[40, 52, 64, 76].map((y) => (
        <g key={y}>
          <path d={`M38 ${y} Q66 ${y - 7} 90 ${y + 3}`} {...faint} />
          <path d={`M110 ${y + 3} Q134 ${y - 7} 162 ${y}`} {...faint} />
        </g>
      ))}
    </svg>
  );
}

export const STORY_FIGURES: Record<StoryFigureId, React.ComponentType> = {
  eclipse: EclipseFigure,
  lineage: LineageFigure,
  polygon: PolygonFigure,
  rediscovery: RediscoveryFigure,
};
