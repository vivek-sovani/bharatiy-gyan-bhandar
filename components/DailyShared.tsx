'use client';

// Links in a posted message must always point at the live site, whatever the local base path is.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vivek-sovani.github.io/bharatiy-gyan-bhandar';

export const isoToday = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

export const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

// WhatsApp formats *text* as bold and _text_ as italic; show the same in the preview.
export function Bubble({ text }: { text: string }) {
  return (
    <div className="dp-bubble">
      {text.split('\n').map((line, i) => (
        <p key={i}>
          {line.split(/(\*[^*]+\*|(?<![\w/])_[^_]+_(?![\w/]))/g).map((seg, j) =>
            seg.startsWith('*') && seg.endsWith('*') && seg.length > 1 ? <strong key={j}>{seg.slice(1, -1)}</strong>
              : seg.startsWith('_') && seg.endsWith('_') && seg.length > 1 ? <em key={j}>{seg.slice(1, -1)}</em>
              : seg,
          )}
        </p>
      ))}
    </div>
  );
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}
