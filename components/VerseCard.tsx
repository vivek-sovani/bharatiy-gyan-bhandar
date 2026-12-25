'use client';

import { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { useLanguage } from '@/lib/LanguageContext';
import { canShareFile, canShareText, shareFile, shareText } from '@/lib/share-file';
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

export default function VerseCard({ verse }: { verse: CardVerse }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const x = verse[lang];
  const ref = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File | null>(null);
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

  const caption = shortText(verse, lang, page);

  const share = async () => {
    if (!file) return;
    try { await shareFile(file, caption); } catch { /* the reader closed the share sheet */ }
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
          ? <p>{mr ? 'चित्रासोबत श्लोक, अर्थ आणि लिंक जाते. लिंक न उघडणाऱ्यांसाठी गोष्टीसह संपूर्ण मजकूर वेगळ्या संदेशात पाठवा.' : 'The verse, its meaning and the link go with the picture. For people who will not open a link, send the full text with the story as a separate message.'}</p>
          : file && native
          ? <p>{mr ? 'चित्र पाठवण्यासाठी ॲपची नवी आवृत्ती लागते. तोपर्यंत मजकूर पाठवता येईल.' : 'Sending the picture needs the newer version of the app. Until then you can send the text.'}</p>
          : file && <p>{mr ? 'या ब्राउझरमधून चित्र आणि मजकूर एकत्र पाठवता येत नाही. चित्र जतन करून संदेशाला जोडा, आणि मजकूर कॉपी करून त्याखाली पेस्ट करा.' : 'This browser cannot send the picture and text together. Save the picture, attach it to your message, then copy the text and paste it below.'}</p>}
        <div className="verse-share-actions">
          {canShare && <button type="button" className="today-go" onClick={share}>{mr ? 'चित्र आणि थोडक्यात मजकूर' : 'Picture and short text'}</button>}
          {!native && !canShare && <button type="button" className="today-go" onClick={save} disabled={!file}>{mr ? 'चित्र जतन करा' : 'Save the picture'}</button>}
          {page && (
            <button type="button" className="verse-mood" onClick={sendFull}>
              <span aria-live="polite">{copied === 'full' ? (mr ? 'संपूर्ण मजकूर कॉपी झाला' : 'Full text copied') : sendsText ? (mr ? 'संपूर्ण मजकूर पाठवा' : 'Send the full text') : (mr ? 'संपूर्ण मजकूर कॉपी करा' : 'Copy the full text')}</span>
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
