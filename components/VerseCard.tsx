'use client';

import { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { useLanguage } from '@/lib/LanguageContext';
import { canShareFile, canShareText, shareFiles, shareText } from '@/lib/share-file';
import { picturesPdf, release } from '@/lib/pictures-pdf';
import { SITE, address, fullMessage, shortText } from '@/lib/verse-message';
import type { Card } from '@/lib/verse-cards';

export type CardVerse = Omit<Card, 'subhashit'>;

const W = 1080;
const H = 1350;
const DEVA = '"Tiro Devanagari Sanskrit", "Noto Serif Devanagari", serif';
const LATIN = '"Lora", Georgia, serif';

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/ (?![।॥])/)) {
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

  let big = 60;
  do { big -= 2; ctx.font = `600 ${big}px ${body}`; } while (ctx.measureText(x.title).width > W - 180);
  ctx.fillStyle = color('--gold-deep');
  ctx.fillText(x.title, W / 2, 342);

  let size = verse.deva.length > 1 ? 58 : 88;
  ctx.font = `${size}px ${DEVA}`;
  const widest = Math.max(...verse.deva.map((l) => ctx.measureText(l).width));
  if (widest > W - 180) size = Math.floor((size * (W - 180)) / widest);
  const verseGap = size * 1.65;

  let small = 42;
  let lines: string[] = [];
  const top = 390;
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
  let cite = 31;
  do { cite -= 1; ctx.font = `${cite}px ${body}`; } while (ctx.measureText(x.source).width > W - 160);
  ctx.fillText(x.source, W / 2, y + 26);

  ctx.fillStyle = color('--ink');
  ctx.font = `32px ${body}`;
  ctx.fillText(brand, W / 2, H - 122);
  ctx.font = `24px ${LATIN}`;
  ctx.fillText(SITE, W / 2, H - 82);
}

type Row = { kind: 'title' | 'head' | 'verse' | 'text' | 'gap'; text: string };
const HEIGHT = { title: 1.9, head: 1.75, verse: 1.55, text: 1.55, gap: 0.7 };
const SCALE = { title: 1.35, head: 1.15, verse: 1, text: 1, gap: 1 };

// WhatsApp cuts the text under a picture at 1024 characters, so the full text travels as pictures too.
function layText(ctx: CanvasRenderingContext2D, full: string, size: number, body: string, room: number, whole: boolean): Row[][] {
  const rows: Row[] = [];
  // The last two lines are the archive's name and the link, which every page carries in its footer.
  const all = full.split('\n').slice(0, -2);
  const source = all.findIndex((line) => line.startsWith('— '));
  all.forEach((line, i) => {
    // The card that goes first already shows the verse.
    if (i > 0 && i < source && /[\u0900-\u097F]/.test(line)) return;
    const bold = /^\*(.*)\*$/.exec(line);
    // A mantra's line can end without a danda, so look ahead to the one that closes the verse.
    const close = whole ? all.findIndex((l, k) => k >= i && (!l || l.endsWith('॥'))) : -1;
    const isVerse = /[।॥]$/.test(line) || (close >= 0 && !!all[close]);
    const kind = !line ? 'gap' : bold ? (i ? 'head' : 'title') : isVerse ? 'verse' : 'text';
    ctx.font = `${size * SCALE[kind]}px ${body}`;
    for (const text of wrap(ctx, bold ? bold[1] : line, W - 200)) rows.push({ kind, text });
  });
  const pages: Row[][] = [[]];
  let used = 0;
  rows.forEach((row, i) => {
    const need = (n: number) => rows.slice(i, i + n).reduce((sum, x) => sum + HEIGHT[x.kind] * size, 0);
    // A heading never stays behind at the foot of a page without its text.
    let together = row.kind === 'head' ? 3 : 1;
    // In a hymn each verse stays on one page with its meaning.
    if (whole && rows[i - 1]?.kind === 'gap') {
      const from = row.kind === 'head' && rows[i + 1]?.kind === 'gap' ? i + 2 : i;
      const end = rows.findIndex((x, k) => k > from && x.kind === 'gap');
      const block = (end < 0 ? rows.length : end) - i;
      if (need(block) <= room) together = block;
    }
    if (used + need(together) > room) { pages.push([]); used = 0; }
    if (row.kind === 'gap' && !used) return;
    pages[pages.length - 1].push(row);
    used += HEIGHT[row.kind] * size;
  });
  return pages.filter((page) => page.some((row) => row.kind !== 'gap'));
}

// Chrome refuses to share more than ten files at once, and the card is one of them.
const MOST = 9;

function drawText(full: string, verse: CardVerse, lang: 'mr' | 'en', brand: string): (() => HTMLCanvasElement)[] {
  const css = getComputedStyle(document.documentElement);
  const color = (name: string) => css.getPropertyValue(name).trim();
  const body = lang === 'mr' ? DEVA : `"Lora", ${DEVA}`;
  const top = 90;
  const room = H - 190 - top;
  const probe = document.createElement('canvas').getContext('2d')!;
  let size = 34;
  let pages = layText(probe, full, size, body, room, !!verse.path);
  while (pages.length > MOST && size > 24) pages = layText(probe, full, --size, body, room, !!verse.path);
  // Too long for one set even in the smallest letters: use an easy size and share it in parts.
  const inParts = pages.length > MOST;
  if (inParts) { size = 30; pages = layText(probe, full, size, body, room, !!verse.path); }
  for (let bigger = size + 1; !inParts && bigger <= 42; bigger++) {
    const next = layText(probe, full, bigger, body, room, !!verse.path);
    if (next.length > pages.length) break;
    size = bigger;
    pages = next;
  }
  return pages.map((rows, n) => () => {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = color('--paper-elev');
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = color('--gold');
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.textAlign = 'left';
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
    ctx.fillText(address(verse).replace(/\/$/, ''), W / 2, H - 82);
    return canvas;
  });
}

async function textPages(full: string, verse: CardVerse, lang: 'mr' | 'en', brand: string): Promise<(() => HTMLCanvasElement)[]> {
  await Promise.all([
    document.fonts.load(`40px ${DEVA}`, full + verse.deva.join('') + brand + '०१२३४५६७८९/·'),
    document.fonts.load(`40px ${LATIN}`, full + brand + SITE),
  ]).catch(() => {});
  return drawText(full, verse, lang, brand);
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
  const [pdf, setPdf] = useState<'busy' | 'failed' | null>(null);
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
        document.fonts.load(`40px ${DEVA}`, verse.deva.join('') + x.title + x.meaning + x.source + brand),
        document.fonts.load(`40px ${LATIN}`, x.title + x.meaning + SITE),
        document.fonts.load(`600 40px ${mr ? DEVA : LATIN}`, x.title),
      ]).catch(() => {});
      const canvas = ref.current;
      if (!live || !canvas) return;
      draw(canvas, verse, lang, brand);
      canvas.toBlob((b) => {
        if (!live || !b) return;
        const f = new File([b], `${verse.id}-${lang}-1.png`, { type: 'image/png' });
        setFile(f);
        setCanShare(canShareFile(f));
      }, 'image/png');
    };
    paint();
    const watch = new MutationObserver(paint);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { live = false; watch.disconnect(); };
  }, [verse, x, lang, brand]);

  // The card is file 1 and the pages follow it, because some apps sort the pictures by name.
  // Drawn ahead of the tap: a browser opens the share sheet only right after one.
  useEffect(() => {
    if (!page || !canShare) return;
    let live = true;
    const paint = async () => {
      setTextFiles([]);
      const pages = await textPages(page.full, verse, lang, brand);
      if (!live) return;
      const files: File[] = [];
      for (const [i, page] of pages.entries()) {
        const canvas = page();
        const made = await toFile(canvas, `${verse.id}-${lang}-${String(i + 2).padStart(pages.length > MOST ? 2 : 1, '0')}.png`);
        release(canvas);
        if (!live || !made) return;
        files.push(made);
      }
      setTextFiles(files);
    };
    paint();
    const watch = new MutationObserver(paint);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { live = false; watch.disconnect(); };
  }, [page, canShare, verse, lang, brand]);

  const caption = shortText(verse, lang, page);

  const sets = [textFiles.slice(0, MOST)];
  for (let i = MOST; i < textFiles.length; i += MOST + 1) sets.push(textFiles.slice(i, i + MOST + 1));
  const digits = (n: number) => n.toLocaleString(mr ? 'mr-IN-u-nu-deva' : 'en');

  const share = async (extra: File[], first = true) => {
    if (!file) return;
    // WhatsApp drops the pictures when several come with text, so a set goes alone and the text waits on the clipboard.
    if (extra.length) copy('short');
    try { await shareFiles(first ? [file, ...extra] : extra, extra.length ? undefined : caption); } catch { /* the reader closed the share sheet */ }
  };
  const copy = async (which: 'short' | 'full') => {
    try {
      await navigator.clipboard.writeText(which === 'full' ? fullMessage(page!.full, verse, lang) : caption);
      setCopied(which);
      setTimeout(() => setCopied(null), 2500);
    } catch { /* clipboard unavailable */ }
  };
  const sendFull = async () => {
    if (!sendsText) { copy('full'); return; }
    try { await shareText(fullMessage(page!.full, verse, lang)); } catch { /* the reader closed the share sheet */ }
  };
  const download = (f: File) => {
    const url = URL.createObjectURL(f);
    const a = document.createElement('a');
    a.href = url;
    a.download = f.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };
  const save = () => { if (file) download(file); };
  const savePdf = async () => {
    const card = ref.current;
    if (!card || !page) return;
    setPdf('busy');
    let made: File;
    try {
      const blob = await picturesPdf([() => card, ...await textPages(page.full, verse, lang, brand)], x.title);
      made = new File([blob], `${verse.id}-${lang}.pdf`, { type: 'application/pdf' });
    } catch { setPdf('failed'); return; }
    setPdf(null);
    if (!native) { download(made); return; }
    // The app's web view cannot download, so Android's share sheet offers Files, Drive or WhatsApp.
    try { await shareFiles([made]); } catch { /* the reader closed the share sheet */ }
  };
  const whatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(caption)}`, '_blank', 'noopener');

  return (
    <section className="verse-share">
      <canvas ref={ref} width={W} height={H} role="img" aria-label={`${x.title}. ${x.meaning}`} />
      <div>
        <h2>{mr ? 'शेअर करा' : 'Share'}</h2>
        {canShare
          ? <p>{mr ? (verse.path ? '‘चित्ररूपी मजकूर’ निवडल्यास ऋचेचे चित्र आणि ऋचांचा अर्थ चित्रांच्या रूपात शेअर होतो.' : '‘चित्ररूपी मजकूर’ निवडल्यास श्लोकाचे चित्र आणि गोष्टीसह सगळा मजकूर चित्रांच्या रूपात शेअर होतो.') + ' त्याच वेळी थोडक्यात मजकूर आणि लिंक कॉपी होते. ती चित्रांखाली पेस्ट करा.' : (verse.path ? '“Text as pictures” shares the verse card and the verses with their meaning as pictures.' : '“Text as pictures” shares the verse card and the whole text, with its story, as pictures.') + ' The short text and link are copied at the same time, so you can paste them under the pictures.'}</p>
          : file && native
          ? <p>{mr ? 'चित्र शेअर करण्यासाठी ॲपची नवी आवृत्ती लागते. तोपर्यंत मजकूर शेअर करता येईल.' : 'Sharing the picture needs the newer version of the app. Until then you can share the text.'}</p>
          : file && <p>{mr ? 'या ब्राउझरमधून चित्र आणि मजकूर एकत्र शेअर करता येत नाही. चित्र जतन करून संदेशाला जोडा, आणि मजकूर कॉपी करून त्याखाली पेस्ट करा.' : 'This browser cannot share the picture and text together. Save the picture, attach it to your message, then copy the text and paste it below.'}</p>}
        {canShare && sets.length > 1 && <p>{mr ? `एका वेळी दहाच चित्रे शेअर करता येतात. म्हणून हा मजकूर ${digits(sets.length)} भागांत दिला आहे. सगळी चित्रे एकत्र हवी असतील, तर PDF वापरा.` : `Only ten pictures can be shared at a time, so the text comes in ${sets.length} parts. If you want all the pictures together, use the PDF.`}</p>}
        <div className="verse-share-actions">
          {canShare && page && sets.map((set, i) => (
            <button key={i} type="button" className="today-go" onClick={() => share(set, i === 0)} disabled={!textFiles.length}>
              {mr ? 'चित्ररूपी मजकूर' : 'Text as pictures'}{sets.length > 1 && (mr ? `: भाग ${digits(i + 1)}/${digits(sets.length)}` : `: part ${i + 1} of ${sets.length}`)}
            </button>
          ))}
          {canShare && <button type="button" className={page ? 'verse-mood' : 'today-go'} onClick={() => share([])}>{mr ? 'चित्र आणि थोडक्यात मजकूर' : 'Picture and short text'}</button>}
          {!native && !canShare && <button type="button" className="today-go" onClick={save} disabled={!file}>{mr ? 'चित्र जतन करा' : 'Save the picture'}</button>}
          {page && file && (!native || canShare) && (
            <button type="button" className="verse-mood" onClick={savePdf} disabled={pdf === 'busy'}>
              <span aria-live="polite">{pdf === 'busy' ? (mr ? 'PDF तयार होत आहे' : 'Preparing the PDF') : pdf === 'failed' ? (mr ? 'PDF तयार झाली नाही. पुन्हा प्रयत्न करा' : 'The PDF was not made. Try again') : native ? (mr ? 'PDF जतन किंवा शेअर करा' : 'Save or share the PDF') : (mr ? 'चित्ररूपी मजकूर PDF मध्ये डाउनलोड करा' : 'Download the pictures as a PDF')}</span>
            </button>
          )}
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
