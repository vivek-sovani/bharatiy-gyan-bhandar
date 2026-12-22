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

function CharmFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M62 108 C 60 80, 66 50, 62 16" {...line} />
      {[[30, -1], [30, 1], [52, -1], [52, 1], [74, -1], [74, 1]].map(([y, s]) => (
        <path key={`${y}${s}`} d={`M63 ${y + 14} q ${s * 12} ${-18} ${s * 32} ${-12} q ${s * -8} ${18} ${s * -32} ${12}`} fill="var(--gold)" fillOpacity={0.35} stroke="currentColor" />
      ))}
      <path d="M104 60 h22 m-7 -6 l7 6 l-7 6" {...line} />
      <path d="M140 66 h44 q-2 28 -22 28 t-22 -28 z" fill="var(--gold)" fillOpacity={0.35} stroke="currentColor" strokeWidth={1.5} />
      <line x1={158} y1={64} x2={178} y2={28} {...line} strokeWidth={5} strokeLinecap="round" />
      <line x1={150} y1={98} x2={174} y2={98} {...line} />
    </svg>
  );
}

function StrataFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {[[82, 160, 0.6], [56, 128, 0.38], [30, 92, 0.18]].map(([y, w, o]) => (
        <g key={y}>
          <rect x={100 - w / 2} y={y} width={w} height={24} fill="var(--gold)" fillOpacity={o} stroke="currentColor" strokeWidth={1.5} />
          <line x1={100 - w / 2 + 12} y1={y + 9} x2={100 + w / 2 - 12} y2={y + 9} {...faint} strokeDasharray="9 3 4 3" />
          <line x1={100 - w / 2 + 12} y1={y + 16} x2={100 + w / 2 - 26} y2={y + 16} {...faint} strokeDasharray="5 3 11 3" />
        </g>
      ))}
      <path d="M112 26 L136 4 q8 -2 6 6 L116 28 Z" fill="var(--gold)" stroke="currentColor" />
    </svg>
  );
}

function BalanceFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <circle cx={100} cy={42} r={32} fill="var(--ac-ethics)" fillOpacity={0.35} stroke="currentColor" />
      <circle cx={80} cy={76} r={32} fill="var(--ac-order)" fillOpacity={0.35} stroke="currentColor" />
      <circle cx={120} cy={76} r={32} fill="var(--ac-liberation)" fillOpacity={0.35} stroke="currentColor" />
      <circle cx={100} cy={65} r={6} fill="var(--gold)" stroke="currentColor" />
    </svg>
  );
}

function RoutesFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M112 84 Q 122 48 146 24" {...line} strokeDasharray="4 3" />
      <path d="M112 84 Q 84 52 48 50" {...line} strokeDasharray="4 3" />
      <path d="M112 84 Q 140 76 168 64" {...line} strokeDasharray="4 3" />
      <path d="M112 84 Q 54 108 16 22" {...line} strokeDasharray="4 3" />
      {[[146, 24], [48, 50], [168, 64], [16, 22]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={6} fill="var(--gold)" stroke="currentColor" strokeWidth={1.5} />
      ))}
      <circle cx={112} cy={84} r={14} fill="currentColor" fillOpacity={0.2} />
      <circle cx={112} cy={84} r={8} fill="currentColor" />
    </svg>
  );
}

function SurroundedFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {[[34, 28], [100, 14], [166, 28], [34, 92], [100, 106], [166, 92]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <line x1={x} y1={y} x2={x + (100 - x) * 0.55} y2={y + (60 - y) * 0.55} {...line} strokeDasharray="4 3" />
          <circle cx={x} cy={y} r={8} fill="var(--ac-order)" fillOpacity={0.6} stroke="currentColor" />
        </g>
      ))}
      <path d="M78 78 V46 h9 v7 h9 v-7 h9 v7 h9 v-7 h9 V78 Z" fill="var(--gold)" stroke="currentColor" strokeWidth={1.5} />
      <path d="M95 78 v-10 q5.5 -7 11 0 v10 Z" fill="currentColor" fillOpacity={0.7} />
    </svg>
  );
}

function LimbsFigure() {
  const at = (i: number) => {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
    return [Number((100 + 44 * Math.cos(a)).toFixed(2)), Number((60 + 44 * Math.sin(a)).toFixed(2))];
  };
  const parts = [0, 1, 2, 3, 4, 5, 6].map(at);
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {parts.map(([x, y], i) => parts.slice(i + 1).map(([u, v]) => <line key={`${x}${u}${v}`} x1={x} y1={y} x2={u} y2={v} {...faint} />))}
      {parts.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i ? 10 : 12} fill={i ? 'var(--paper-elev)' : 'var(--gold)'} stroke="currentColor" strokeWidth={1.5} />
      ))}
    </svg>
  );
}

function RoadsFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {[[12, 36], [62, 24], [100, 18]].map(([y, h]) => (
        <g key={y}>
          <rect x={14} y={y - 6} width={172} height={h} fill="var(--gold)" fillOpacity={0.3} />
          <line x1={14} y1={y - 6} x2={186} y2={y - 6} {...line} />
          <line x1={14} y1={y - 6 + h} x2={186} y2={y - 6 + h} {...line} />
          <line x1={14} y1={y - 6 + h / 2} x2={186} y2={y - 6 + h / 2} {...faint} strokeDasharray="8 6" />
        </g>
      ))}
      <path d="M140 34 v-13 l13 -9 l13 9 v13 Z" fill="var(--paper-elev)" stroke="currentColor" strokeWidth={1.5} />
      <path d="M150 34 v-8 h6 v8 Z" fill="currentColor" fillOpacity={0.7} />
    </svg>
  );
}

function SealedFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M48 10 h104 v92 q-26 10 -52 0 t-52 0 Z" fill="var(--gold)" fillOpacity={0.2} stroke="currentColor" strokeWidth={1.5} />
      {[26, 38, 50, 62].map((y, i) => <line key={y} x1={62} y1={y} x2={i === 3 ? 104 : 138} y2={y} {...faint} />)}
      <circle cx={126} cy={80} r={15} fill="currentColor" fillOpacity={0.75} stroke="currentColor" />
      <circle cx={126} cy={80} r={9} fill="none" stroke="var(--paper-elev)" strokeWidth={1.5} strokeDasharray="3 2" />
      <path d="M62 84 q8 -12 13 0 t13 -2 t10 0" {...line} />
    </svg>
  );
}

function FishFigure() {
  const fish = (x: number, y: number, s: number, fill: string) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 0 Q-6 -26 28 -3 L46 -16 V16 L28 3 Q-6 26 -34 0 Z" fill={fill} fillOpacity={0.55} stroke="currentColor" strokeWidth={1.5 / s} />
      <circle cx={-18} cy={-4} r={2.6} fill="currentColor" />
      <path d="M-34 0 L-22 4" stroke="currentColor" strokeWidth={1.5 / s} />
    </g>
  );
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {fish(132, 60, 1.25, 'var(--ac-order)')}
      {fish(58, 58, 0.6, 'var(--gold)')}
      {fish(19, 62, 0.28, 'var(--gold)')}
      <path d="M10 108 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" {...faint} />
    </svg>
  );
}

function ScalesFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M100 14 V106 M76 106 H124 M44 30 L156 18" {...line} />
      <path d="M44 30 L24 76 H64 Z M156 18 L136 60 H176 Z" {...faint} />
      <path d="M24 76 q20 18 40 0 Z M136 60 q20 18 40 0 Z" fill="var(--gold)" fillOpacity={0.5} stroke="currentColor" strokeWidth={1.5} />
      <path d="M32 76 V62 l6 6 l6 -10 l6 10 l6 -6 V76 Z" fill="currentColor" fillOpacity={0.75} />
      <circle cx={156} cy={54} r={6} fill="var(--paper-elev)" stroke="currentColor" />
      <circle cx={100} cy={24} r={4} fill="var(--gold)" stroke="currentColor" />
    </svg>
  );
}

function FourAimsFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M20 104 H180" {...line} />
      {[[36, 70], [78, 70], [120, 70]].map(([x, h], i) => (
        <rect key={x} x={x - 12} y={104 - h} width={24} height={h} fill={i === 2 ? 'var(--maroon)' : 'var(--gold)'} fillOpacity={i === 2 ? 0.75 : 0.35} stroke="currentColor" />
      ))}
      <path d="M20 34 H138" {...line} />
      <circle cx={164} cy={26} r={13} fill="var(--gold)" fillOpacity={0.35} stroke="currentColor" strokeDasharray="4 3" />
      <path d="M164 104 V44" {...faint} strokeDasharray="3 4" />
    </svg>
  );
}

function CityFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M22 106 V56 h34 V106 M56 106 V34 h44 V106 M100 106 V64 h38 V106 M138 106 V46 h38 V106 Z" fill="var(--gold)" fillOpacity={0.25} stroke="currentColor" strokeWidth={1.5} />
      <path d="M52 34 q26 -24 52 0 Z M134 46 q23 -20 46 0 Z" fill="var(--maroon)" fillOpacity={0.5} stroke="currentColor" />
      {[[66, 48], [82, 48], [66, 68], [82, 68], [32, 68], [110, 76], [148, 58], [160, 58]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y + 11} v-7 q4 -5 8 0 v7 Z`} fill="currentColor" fillOpacity={0.55} />
      ))}
      <path d="M12 106 H188" {...line} />
    </svg>
  );
}

function PrintedNamesFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <rect x={58} y={10} width={84} height={100} rx={3} fill="var(--gold)" fillOpacity={0.25} stroke="currentColor" strokeWidth={1.5} />
      <path d="M68 10 V110" {...faint} />
      <path d="M82 32 H130 M90 42 H122" {...line} />
      <path d="M86 72 H126 M86 84 H126 M86 96 H126" {...faint} strokeDasharray="4 4" />
    </svg>
  );
}

function LuteFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M30 14 H170" {...line} />
      <path d="M92 14 v8 h10" {...line} />
      <g transform="rotate(24 100 24)">
        <path d="M96 24 h8 v46 h-8 Z" fill="var(--gold)" fillOpacity={0.5} stroke="currentColor" strokeWidth={1.5} />
        <ellipse cx={100} cy={82} rx={19} ry={17} fill="var(--gold)" fillOpacity={0.5} stroke="currentColor" strokeWidth={1.5} />
        <path d="M98 26 V92 M102 26 V92" {...faint} />
        <circle cx={100} cy={82} r={4} fill="currentColor" fillOpacity={0.7} />
      </g>
      <path d="M126 14 q12 34 30 0" {...line} strokeDasharray="1 6" strokeWidth={6} strokeLinecap="round" />
      <path d="M24 106 H176" {...line} />
      <path d="M136 106 v-14 h36 v14" fill="var(--maroon)" fillOpacity={0.35} stroke="currentColor" />
    </svg>
  );
}

function SensesFigure() {
  const petals = [0, 1, 2, 3, 4].map((i) => (i * 72));
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {petals.map((d) => (
        <path key={d} d="M100 60 C84 44 86 18 100 8 C114 18 116 44 100 60 Z" transform={`rotate(${d} 100 60)`} fill="var(--gold)" fillOpacity={0.35} stroke="currentColor" strokeWidth={1.5} />
      ))}
      <circle cx={100} cy={60} r={11} fill="var(--maroon)" fillOpacity={0.75} stroke="currentColor" />
    </svg>
  );
}

function MarginFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <rect x={24} y={10} width={152} height={100} fill="var(--gold)" fillOpacity={0.14} stroke="currentColor" strokeWidth={1.5} />
      {[22, 32, 42, 78, 88, 98].map((y) => <path key={y} d={`M36 ${y} H164`} {...faint} />)}
      <rect x={66} y={51} width={68} height={18} fill="var(--maroon)" fillOpacity={0.75} />
      <path d="M76 60 H124" stroke="var(--paper-elev)" strokeWidth={3} />
      <path d="M36 55 H58 M36 65 H58 M142 55 H164 M142 65 H164" {...faint} />
    </svg>
  );
}

function PenFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M34 88 H166" {...line} />
      <path d="M44 74 C58 62 66 86 80 74 C92 64 98 82 110 72" {...line} />
      <path d="M110 72 L118 52 L158 12 L168 22 L128 62 Z" fill="var(--gold)" fillOpacity={0.45} stroke="currentColor" strokeWidth={1.5} />
      <path d="M118 52 L128 62" {...line} />
      <path d="M34 100 H120" {...faint} />
    </svg>
  );
}

function StageFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M26 16 H174 V28 H26 Z" fill="var(--gold)" fillOpacity={0.5} stroke="currentColor" strokeWidth={1.5} />
      <path d="M30 28 C36 60 34 84 30 98 H52 C58 76 60 50 58 28 Z M170 28 C164 60 166 84 170 98 H148 C142 76 140 50 142 28 Z" fill="var(--maroon)" fillOpacity={0.55} stroke="currentColor" strokeWidth={1.5} />
      <path d="M20 98 H180 V108 H20 Z" fill="var(--gold)" fillOpacity={0.3} stroke="currentColor" strokeWidth={1.5} />
      <circle cx={88} cy={56} r={7} fill="var(--gold)" stroke="currentColor" strokeWidth={1.5} />
      <path d="M88 63 L78 98 H98 Z M88 70 L102 60" {...line} />
      <circle cx={116} cy={62} r={7} fill="var(--gold)" stroke="currentColor" strokeWidth={1.5} />
      <path d="M116 69 L108 98 H126 Z" {...line} />
    </svg>
  );
}

function SeedFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M20 98 H180" {...line} />
      <ellipse cx={44} cy={90} rx={9} ry={6} fill="var(--maroon)" fillOpacity={0.75} stroke="currentColor" />
      <path d="M66 88 H88 M82 82 L89 88 L82 94" {...line} />
      <path d="M136 98 V56 M136 78 L118 62 M136 70 L154 54" {...line} strokeWidth={3} />
      <circle cx={136} cy={38} r={22} fill="var(--gold)" fillOpacity={0.45} stroke="currentColor" />
      <circle cx={112} cy={52} r={15} fill="var(--gold)" fillOpacity={0.45} stroke="currentColor" />
      <circle cx={160} cy={48} r={16} fill="var(--gold)" fillOpacity={0.45} stroke="currentColor" />
    </svg>
  );
}

function ClimbFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M16 106 L74 44 L96 66 L138 16 L186 106 Z" fill="var(--gold)" fillOpacity={0.3} stroke="currentColor" strokeWidth={1.5} />
      <path d="M126 30 L138 16 L146 31 L138 36 Z" fill="var(--paper-elev)" stroke="currentColor" />
      <path d="M34 104 H64 V90 H92 V76 H110 V56 H130 V40" {...line} strokeWidth={2.5} strokeDasharray="5 4" />
    </svg>
  );
}

function MasksFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M36 24 C54 14 78 14 96 24 C98 62 88 88 66 98 C44 88 34 62 36 24 Z" fill="var(--gold)" fillOpacity={0.45} stroke="currentColor" strokeWidth={1.5} />
      <path d="M46 44 q8 -8 16 0 M72 44 q8 -8 16 0 M48 64 q18 20 36 0" {...line} />
      <path d="M108 32 C126 22 150 22 168 32 C170 70 160 96 138 106 C116 96 106 70 108 32 Z" fill="var(--maroon)" fillOpacity={0.3} stroke="currentColor" strokeWidth={1.5} />
      <path d="M118 54 q8 6 16 -2 M144 52 q8 8 16 2 M122 84 q16 -16 32 0" {...line} />
    </svg>
  );
}

function CloudFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M70 58 C50 58 50 34 70 34 C74 14 104 12 112 28 C128 16 150 30 144 44 C162 46 160 62 144 58 Z" fill="var(--gold)" fillOpacity={0.4} stroke="currentColor" strokeWidth={1.5} />
      <path d="M78 68 l-5 12 M98 68 l-5 12 M118 68 l-5 12 M138 68 l-5 12" {...faint} />
      <path d="M16 106 L46 78 L70 100 L92 88 L124 106 Z" fill="var(--maroon)" fillOpacity={0.3} stroke="currentColor" strokeWidth={1.5} />
      <circle cx={46} cy={62} r={5} fill="currentColor" />
      <path d="M46 67 V80 M46 70 L56 60" {...line} />
    </svg>
  );
}

function DropFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M100 10 C84 38 72 52 72 72 A28 28 0 0 0 128 72 C128 52 116 38 100 10 Z" fill="var(--gold)" fillOpacity={0.35} stroke="currentColor" strokeWidth={1.5} />
      <path d="M80 82 L92 66 L100 76 L110 60 L120 82" {...line} />
      <circle cx={92} cy={54} r={4} fill="var(--maroon)" />
      <path d="M52 108 H148 M64 114 H136" {...faint} />
    </svg>
  );
}

function FableFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M44 96 L52 52 L42 28 L62 40 H80 L100 28 L90 52 L98 96 Z" fill="var(--gold)" fillOpacity={0.4} stroke="currentColor" strokeWidth={1.5} />
      <path d="M60 58 h4 M78 58 h4 M71 68 l-5 -5 h10 Z" {...line} />
      <path d="M112 24 H176 V62 H140 L122 78 V62 H112 Z" fill="var(--maroon)" fillOpacity={0.2} stroke="currentColor" strokeWidth={1.5} />
      <path d="M122 36 H166 M122 49 H152" {...line} />
      <path d="M24 98 H176" {...faint} />
    </svg>
  );
}

function CourtFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M28 104 H172 M36 104 V36 M164 104 V36 M28 36 H172 L156 18 H44 Z" {...line} />
      <path d="M116 104 V76 H148 V104 M120 76 V58 H144 V76" fill="var(--gold)" fillOpacity={0.4} stroke="currentColor" strokeWidth={1.5} />
      <circle cx={132} cy={50} r={6} fill="currentColor" />
      <circle cx={68} cy={62} r={6} fill="var(--maroon)" />
      <path d="M68 68 V88 M56 104 L68 88 L80 104 M68 74 L88 64" {...line} />
      <path d="M92 52 q6 -5 12 0 M92 60 q4 -3 8 0" {...faint} />
    </svg>
  );
}

function GarlandFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M16 22 C40 110 160 110 184 22" {...line} />
      {[[20, 36], [30, 56], [46, 72], [66, 83], [88, 88], [112, 88], [134, 83], [154, 72], [170, 56], [180, 36]].map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={9} fill={i % 2 ? 'var(--maroon)' : 'var(--gold)'} fillOpacity={0.55} stroke="currentColor" strokeWidth={1.5} />
      ))}
      <path d="M100 98 V112 M94 112 H106" {...line} />
    </svg>
  );
}

function MirrorFigure() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      {[62, 138].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={46} rx={28} ry={34} fill={i ? 'var(--gold)' : 'var(--maroon)'} fillOpacity={0.3} stroke="currentColor" strokeWidth={2} />
          <path d={`M${x} 80 V108 M${x - 14} 40 L${x + 2} 24 M${x - 8} 52 L${x + 12} 32`} {...line} />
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
  charm: CharmFigure,
  strata: StrataFigure,
  balance: BalanceFigure,
  routes: RoutesFigure,
  surrounded: SurroundedFigure,
  limbs: LimbsFigure,
  roads: RoadsFigure,
  sealed: SealedFigure,
  fish: FishFigure,
  scales: ScalesFigure,
  aims: FourAimsFigure,
  city: CityFigure,
  names: PrintedNamesFigure,
  lute: LuteFigure,
  senses: SensesFigure,
  margin: MarginFigure,
  pen: PenFigure,
  stage: StageFigure,
  seed: SeedFigure,
  climb: ClimbFigure,
  masks: MasksFigure,
  cloud: CloudFigure,
  drop: DropFigure,
  fable: FableFigure,
  court: CourtFigure,
  garland: GarlandFigure,
  mirror: MirrorFigure,
};
