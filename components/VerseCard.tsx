'use client';

import { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { useLanguage } from '@/lib/LanguageContext';
import { canShareFile, canShareText, shareFiles, shareText } from '@/lib/share-file';
import { SITE, shortText } from '@/lib/verse-message';
import type { Card } from '@/lib/verse-cards';

export type CardVerse = Omit<Card, 'subhashit'>;

const W = 1080;
const H = 1350;
const DEVA = '"Tiro Devanagari Sanskrit", "Noto Serif Devanagari", serif';
const LATIN = '"Lora", Georgia, serif';

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const longer = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(longer).width > width) { lines.push(line); line = word; } else line = longer;
  }
  return [...lines, line];
}

function drawLotus(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  for (const [count, size] of [[12, r], [8, r * 0.62]]) {
    for (let i = 0; i < count; i++) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((i * 2 * Math.PI) / count);
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.3);
      ctx.bezierCurveTo(-size * 0.3, -size * 0.5, -size * 0.18, -size * 0.8, 0, -size);
      ctx.bezierCurveTo(size * 0.18, -size * 0.8, size * 0.3, -size * 0.5, 0, -size * 0.3);
      ctx.stroke();
      ctx.restore();
    }
  }
}

function draw(canvas: HTMLCanvasElement, verse: CardVerse, lang: 'mr' | 'en', brand: string) {
  const ctx = canvas.getContext('2d')!;
  const css = getComputedStyle(document.documentElement);
  const color = (name: string) => css.getPropertyValue(name).trim();
  const x = verse[lang];
  const body = lang === 'mr' ? DEVA : LATIN;

  ctx.fillStyle = color('--paper-elev');
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = color('--gold');
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(54, 54, W - 108, H - 108);
  ctx.lineWidth = 2.5;
  drawLotus(ctx, W / 2, 178, 82);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  let size = verse.deva.length > 1 ? 58 : 88;
  ctx.font = `${size}px ${DEVA}`;
  const widest = Math.max(...verse.deva.map((l) => ctx.measureText(l).width));
  if (widest > W - 180) size = Math.floor((size * (W - 180)) / widest);
  const verseGap = size * 1.65;

  let small = 42;
  let lines: string[] = [];
  const top = 300;
  const bottom = H - 150;
  const heightOf = () => verse.deva.length * verseGap + 80 + lines.length * small * 1.55 + 70;
  do {
    small -= 2;
    ctx.font = `${small}px ${body}`;
    lines = wrap(ctx, x.meaning, W - 220);
  } while (heightOf() > bottom - top && small > 26);

  let y = top + (bottom - top - heightOf()) / 2 + size;
  ctx.fillStyle = color('--maroon');
  ctx.font = `${size}px ${DEVA}`;
  for (const l of verse.deva) { ctx.fillText(l, W / 2, y); y += verseGap; }

  ctx.beginPath();
  ctx.moveTo(W / 2 - 90, y - verseGap * 0.4);
  ctx.lineTo(W / 2 + 90, y - verseGap * 0.4);
  ctx.stroke();
  y += 80 - verseGap * 0.4 + small * 0.4;

  ctx.fillStyle = color('--ink');
  ctx.font = `${small}px ${body}`;
  for (const l of lines) { ctx.fillText(l, W / 2, y); y += small * 1.55; }

  ctx.fillStyle = color('--gold-deep');
  ctx.font = `30px ${body}`;
  ctx.fillText(x.source, W / 2, y + 26);

  ctx.fillStyle = color('--ink');
  ctx.font = `32px ${body}`;
  ctx.fillText(brand, W / 2, H - 122);
  ctx.font = `24px ${LATIN}`;
  ctx.fillText(SITE, W / 2, H - 82);
}

type Row = { kind: 'title' | 'head' | 'text' | 'gap'; text: string };
const HEIGHT = { title: 1.9, head: 1.75, text: 1.55, gap: 0.7 };
const SCALE = { title: 1.35, head: 1.15, text: 1, gap: 1 };

// WhatsApp cuts the text under a picture at 1024 characters, so the full text travels as pictures too.
function layText(ctx: CanvasRenderingContext2D, full: string, size: number, body: string, room: number): Row[][] {
  const rows: Row[] = [];
  // The last two lines are the archive's name and the link, which every page carries in its footer.
  full.split('\n').slice(0, -2).forEach((line, i) => {
    const bold = /^\*(.*)\*$/.exec(line);
    const kind = !line ? 'gap' : bold ? (i ? 'head' : 'title') : 'text';
    ctx.font = `${size * SCALE[kind]}px ${body}`;
    for (const text of wrap(ctx, bold ? bold[1] : line, W - 200)) rows.push({ kind, text });
  });
  const pages: Row[][] = [[]];
  let used = 0;
  rows.forEach((row, i) => {
    const need = (n: number) => rows.slice(i, i + n).reduce((sum, x) => sum + HEIGHT[x.kind] * size, 0);
    // A heading never stays behind at the foot of a page without its text.
    if (used + need(row.kind === 'head' ? 3 : 1) > room) { pages.push([]); used = 0; }
    if (row.kind === 'gap' && !used) return;
    pages[pages.length - 1].push(row);
    used += HEIGHT[row.kind] * size;
  });
  return pages.filter((page) => page.some((row) => row.kind !== 'gap'));
}

function drawText(full: string, id: string, lang: 'mr' | 'en', brand: string): HTMLCanvasElement[] {
  const css = getComputedStyle(document.documentElement);
  const color = (name: string) => css.getPropertyValue(name).trim();
  const body = lang === 'mr' ? DEVA : `"Lora", ${DEVA}`;
  const top = 100;
  const room = H - 190 - top;
  const probe = document.createElement('canvas').getContext('2d')!;
  let size = 34;
  let pages = layText(probe, full, size, body, room);
  for (let bigger = size + 1; bigger <= 42; bigger++) {
    const next = layText(probe, full, bigger, body, room);
    if (next.length > pages.length) break;
    size = bigger;
    pages = next;
  }
  return pages.map((rows, n) => {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = color('--paper-elev');
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = color('--gold');
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, W - 80, H - 80);
    let y = top;
    for (const row of rows) {
      y += HEIGHT[row.kind] * size;
      ctx.fillStyle = color(row.kind === 'text' ? '--ink' : '--maroon');
      ctx.font = `${size * SCALE[row.kind]}px ${body}`;
      ctx.fillText(row.text, 100, y - size * 0.4);
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = color('--gold-deep');
    ctx.font = `28px ${body}`;
    const digits = (v: number) => v.toLocaleString(lang === 'mr' ? 'mr-IN-u-nu-deva' : 'en');
    ctx.fillText(`${brand} · ${digits(n + 1)}/${digits(pages.length)}`, W / 2, H - 122);
    ctx.font = `22px ${LATIN}`;
    ctx.fillText(`${SITE}/verses/${id}`, W / 2, H - 82);
    return canvas;
  });
}

const toFile = (canvas: HTMLCanvasElement, name: string) => new Promise<File | null>((done) => {
  canvas.toBlob((b) => done(b && new File([b], name, { type: 'image/png' })), 'image/png');
});

export default function VerseCard({ verse }: { verse: CardVerse }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const x = verse[lang];
  const ref = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [textFiles, setTextFiles] = useState<File[]>([]);
  const [canShare, setCanShare] = useState(false);
  const [native, setNative] = useState(false);
  const [copied, setCopied] = useState<'short' | 'full' | null>(null);
  const [page, setPage] = useState<{ title: string; story: string; full: string } | null>(null);
  const [sendsText, setSendsText] = useState(false);
  const brand = mr ? 'भारतीय ज्ञान भंडार' : 'Bhāratīya Jñāna Bhaṇḍāra';

  useEffect(() => {
    setNative(Capacitor.isNativePlatform());
    setSendsText(canShareText());
  }, []);

  useEffect(() => {
    let live = true;
    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/verse-text/${verse.id}.json`)
      .then((r) => r.json())
      .then((all) => { if (live) setPage(all[lang]); })
      .catch(() => { /* offline: only the short message can be sent */ });
    return () => { live = false; };
  }, [verse.id, lang]);

  useEffect(() => {
    let live = true;
    const paint = async () => {
      // The Devanagari font loads in pieces, only for letters asked for, so ask with the real text.
      await Promise.all([
        document.fonts.load(`40px ${DEVA}`, verse.deva.join('') + x.meaning + x.source + brand),
        document.fonts.load(`40px ${LATIN}`, x.meaning + SITE),
      ]).catch(() => {});
      const canvas = ref.current;
      if (!live || !canvas) return;
      draw(canvas, verse, lang, brand);
      canvas.toBlob((b) => {
        if (!live || !b) return;
        const f = new File([b], `${verse.id}-${lang}.png`, { type: 'image/png' });
        setFile(f);
        setCanShare(canShareFile(f));
      }, 'image/png');
    };
    paint();
    const watch = new MutationObserver(paint);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { live = false; watch.disconnect(); };
  }, [verse, x, lang, brand]);

  // Drawn ahead of the tap: a browser opens the share sheet only right after one.
  useEffect(() => {
    if (!page || !canShare) return;
    let live = true;
    const paint = async () => {
      setTextFiles([]);
      await Promise.all([
        document.fonts.load(`40px ${DEVA}`, page.full + brand + '०१२३४५६७८९/·'),
        document.fonts.load(`40px ${LATIN}`, page.full + brand + SITE),
      ]).catch(() => {});
      if (!live) return;
      const files = await Promise.all(drawText(page.full, verse.id, lang, brand).map((c, i) => toFile(c, `${verse.id}-${lang}-${i + 1}.png`)));
      if (live && files.every((f) => f !== null)) setTextFiles(files);
    };
    paint();
    const watch = new MutationObserver(paint);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { live = false; watch.disconnect(); };
  }, [page, canShare, verse.id, lang, brand]);

  const caption = shortText(verse, lang, page);

  const share = async (extra: File[]) => {
    if (!file) return;
    try { await shareFiles([file, ...extra], caption); } catch { /* the reader closed the share sheet */ }
  };
  const copy = async (which: 'short' | 'full') => {
    try {
      await navigator.clipboard.writeText(which === 'full' ? page!.full : caption);
      setCopied(which);
      setTimeout(() => setCopied(null), 2500);
    } catch { /* clipboard unavailable */ }
  };
  const sendFull = async () => {
    if (!sendsText) { copy('full'); return; }
    try { await shareText(page!.full); } catch { /* the reader closed the share sheet */ }
  };
  const save = () => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const whatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(caption)}`, '_blank', 'noopener');

  return (
    <section className="verse-share">
      <canvas ref={ref} width={W} height={H} role="img" aria-label={`${x.title}. ${x.meaning}`} />
      <div>
        <h2>{mr ? 'कोणाला तरी पाठवा' : 'Send it to someone'}</h2>
        {canShare
          ? <p>{mr ? 'WhatsApp चित्राखालचा लांब मजकूर कापते. म्हणून गोष्टीसह संपूर्ण मजकूर चित्रांच्या पानांवर जातो, आणि सोबत थोडक्यात मजकूर व लिंक जाते.' : 'WhatsApp cuts long text under a picture. So the full text, with its story, goes as picture pages, along with the short text and the link.'}</p>
          : file && native
          ? <p>{mr ? 'चित्र पाठवण्यासाठी ॲपची नवी आवृत्ती लागते. तोपर्यंत मजकूर पाठवता येईल.' : 'Sending the picture needs the newer version of the app. Until then you can send the text.'}</p>
          : file && <p>{mr ? 'या ब्राउझरमधून चित्र आणि मजकूर एकत्र पाठवता येत नाही. चित्र जतन करून संदेशाला जोडा, आणि मजकूर कॉपी करून त्याखाली पेस्ट करा.' : 'This browser cannot send the picture and text together. Save the picture, attach it to your message, then copy the text and paste it below.'}</p>}
        <div className="verse-share-actions">
          {canShare && page && <button type="button" className="today-go" onClick={() => share(textFiles)} disabled={!textFiles.length}>{mr ? 'चित्र आणि संपूर्ण मजकूर' : 'Picture and full text'}</button>}
          {canShare && <button type="button" className={page ? 'verse-mood' : 'today-go'} onClick={() => share([])}>{mr ? 'चित्र आणि थोडक्यात मजकूर' : 'Picture and short text'}</button>}
          {!native && !canShare && <button type="button" className="today-go" onClick={save} disabled={!file}>{mr ? 'चित्र जतन करा' : 'Save the picture'}</button>}
          {page && (
            <button type="button" className="verse-mood" onClick={sendFull}>
              <span aria-live="polite">{copied === 'full' ? (mr ? 'संपूर्ण मजकूर कॉपी झाला' : 'Full text copied') : sendsText ? (mr ? 'फक्त संपूर्ण मजकूर' : 'Only the full text') : (mr ? 'संपूर्ण मजकूर कॉपी करा' : 'Copy the full text')}</span>
            </button>
          )}
          {!canShare && <button type="button" className="verse-mood" onClick={whatsapp}>{mr ? 'WhatsApp वर थोडक्यात मजकूर' : 'Short text on WhatsApp'}</button>}
          <button type="button" className="verse-mood" onClick={() => copy('short')}><span aria-live="polite">{copied === 'short' ? (mr ? 'मजकूर कॉपी झाला' : 'Text copied') : (mr ? 'थोडक्यात मजकूर कॉपी करा' : 'Copy the short text')}</span></button>
          {!native && canShare && <button type="button" className="verse-mood" onClick={save}>{mr ? 'चित्र जतन करा' : 'Save the picture'}</button>}
        </div>
      </div>
    </section>
  );
}
