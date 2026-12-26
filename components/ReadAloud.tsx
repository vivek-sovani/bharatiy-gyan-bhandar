'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const BLOCKS = 'h1, h2, h3, h4, p, li, dt, dd';
const SKIP = [
  '[lang="sa"]', '[aria-hidden="true"]', '[data-silent]', 'nav', 'header', 'button', 'figure', 'svg', 'canvas', 'form',
  '.shell > footer', '.ftr', '.deva-only', '.verse-translit', '.verse-words:not(.sukta-facts)', '.verse-share', '.verse-more',
  '.sukta-hear', '.lotus', '.ev-tag', '#listen', '#timeline', '#sources', '.eyebrow',
].join(',');
const SPEEDS = [0.8, 1, 1.2];
const SPEED_KEY = 'bgb-read-speed';

type Problem = 'none' | 'unsupported' | 'silent';

// Voices stumble over IAST, so words with diacritics are respelt the way an English reader would say them.
function forEnglishVoice(text: string) {
  return text.replace(/[\p{L}\p{M}]+/gu, (word) => (/[āīūṛṝḷṃṁḥṅñṭḍṇśṣ]/i.test(word)
    ? word.normalize('NFC')
      .replace(/ch/g, 'chh').replace(/c(?!h)/g, 'ch').replace(/C(?!h)/g, 'Ch')
      .replace(/[śṣ]/g, 'sh').replace(/[ŚṢ]/g, 'Sh')
      .replace(/ṛ/g, 'ri').replace(/Ṛ/g, 'Ri').replace(/jñ/g, 'gy').replace(/Jñ/g, 'Gy')
      .replace(/ḥ/g, 'h').replace(/[ṃṁ]/g, 'm')
      .normalize('NFD').replace(/\p{M}/gu, '')
    : word));
}

function spoken(el: Element, lang: string) {
  const copy = el.cloneNode(true) as Element;
  copy.querySelectorAll(SKIP).forEach((x) => x.remove());
  const text = (copy.textContent || '').replace(/\s+/g, ' ').trim();
  return lang === 'mr' ? text : forEnglishVoice(text);
}

// Some voices fall silent after about fifteen seconds of one utterance, so a paragraph is spoken in short pieces.
function pieces(text: string) {
  const out: string[] = [];
  for (const s of text.match(/.+?[.!?।]["”’)]*(?=\s|$)|.+$/g) || []) {
    const last = out.length - 1;
    if (last >= 0 && out[last].length + s.length < 160) out[last] += s;
    else out.push(s);
  }
  return out;
}

function blocks(lang: string) {
  const root = document.querySelector('main') || document.body;
  const all = [...root.querySelectorAll<HTMLElement>(BLOCKS)].filter((el) => !el.closest(SKIP)
    && !el.querySelector(BLOCKS) && el.getClientRects().length > 0 && /[\p{L}]{2}/u.test(spoken(el, lang)));
  // A heading whose content is not read would hang in the air.
  return all.filter((el, i) => {
    const level = Number(el.tagName.match(/^H([1-6])$/)?.[1]);
    const next = Number(all[i + 1]?.tagName.match(/^H([1-6])$/)?.[1]);
    return !level || (i + 1 < all.length && !(next <= level) && !el.nextElementSibling?.matches(SKIP.replace('.eyebrow', '.x')));
  });
}

function voices(): Promise<SpeechSynthesisVoice[]> {
  const now = speechSynthesis.getVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((done) => {
    const finish = () => done(speechSynthesis.getVoices());
    speechSynthesis.addEventListener('voiceschanged', finish, { once: true });
    setTimeout(finish, 1200);
  });
}

function choose(all: SpeechSynthesisVoice[], lang: string) {
  const find = (code: string) => {
    const same = all.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(code));
    return same.find((v) => /natural|neural|google|premium|enhanced/i.test(v.name)) || same[0];
  };
  return lang === 'mr' ? find('mr') || find('hi') : find('en-in') || find('en-gb') || find('en');
}

export default function ReadAloud() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [speed, setSpeed] = useState(1);
  const [problem, setProblem] = useState<Problem>('none');
  const [hindi, setHindi] = useState(false);
  const run = useRef(0);
  const place = useRef({ block: 0, piece: 0 });
  const list = useRef<HTMLElement[]>([]);
  const voice = useRef<SpeechSynthesisVoice | undefined>(undefined);
  const rate = useRef(1);
  const speaking = useRef<SpeechSynthesisUtterance | null>(null);

  const quiet = () => {
    run.current += 1;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  };
  const unmark = () => document.querySelectorAll('.ra-now').forEach((el) => el.classList.remove('ra-now'));

  const stop = () => {
    quiet();
    unmark();
    document.body.classList.remove('ra-on');
    place.current = { block: 0, piece: 0 };
    setState('idle');
  };

  const speak = () => {
    const el = list.current[place.current.block];
    if (!el) { stop(); return; }
    const parts = pieces(spoken(el, lang));
    const part = parts[place.current.piece];
    if (part === undefined) {
      place.current = { block: place.current.block + 1, piece: 0 };
      speak();
      return;
    }
    if (!el.classList.contains('ra-now')) {
      unmark();
      el.classList.add('ra-now');
      const { top, bottom } = el.getBoundingClientRect();
      if (top < 90 || bottom > innerHeight - 110) {
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ block: bottom - top > innerHeight - 220 ? 'start' : 'center', behavior: calm ? 'auto' : 'smooth' });
      }
    }
    const mine = run.current;
    const u = new SpeechSynthesisUtterance(part);
    if (voice.current) u.voice = voice.current;
    u.lang = voice.current?.lang || (mr ? 'mr-IN' : 'en-IN');
    u.rate = rate.current;
    u.onend = () => {
      if (mine !== run.current) return;
      place.current.piece += 1;
      speak();
    };
    u.onerror = () => {
      if (mine !== run.current) return;
      stop();
      setProblem('silent');
    };
    speaking.current = u;
    speechSynthesis.speak(u);
  };

  const play = async () => {
    if (!('speechSynthesis' in window)) { setProblem('unsupported'); return; }
    setProblem('none');
    quiet();
    const mine = run.current;
    if (state === 'idle') {
      const all = await voices();
      if (mine !== run.current) return;
      voice.current = choose(all, lang);
      if (all.length && !voice.current) { setProblem('silent'); return; }
      setHindi(mr && !!voice.current?.lang.toLowerCase().startsWith('hi'));
      list.current = blocks(lang);
      document.body.classList.add('ra-on');
    }
    setState('playing');
    speak();
  };

  const pause = () => { quiet(); setState('paused'); };

  const changeSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    setSpeed(next);
    rate.current = next;
    try { localStorage.setItem(SPEED_KEY, String(next)); } catch {}
    if (state === 'playing') { quiet(); speak(); }
  };

  useEffect(() => {
    let saved = 0;
    try { saved = Number(localStorage.getItem(SPEED_KEY)); } catch {}
    if (SPEEDS.includes(saved)) { setSpeed(saved); rate.current = saved; }
  }, []);

  useEffect(() => stop, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (state === 'idle') return;
    const jump = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest('a, button, summary, input')) return;
      const i = list.current.findIndex((el) => el.contains(target));
      if (i < 0) return;
      quiet();
      place.current = { block: i, piece: 0 };
      setState('playing');
      speak();
    };
    document.addEventListener('click', jump);
    return () => document.removeEventListener('click', jump);
  }, [state, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const number = speed.toLocaleString(mr ? 'mr-IN-u-nu-deva' : 'en');

  return (
    <div className="ra" data-silent>
      {state === 'idle' && (
        <button type="button" className="ra-start" onClick={play}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path className="ra-wave" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" /></svg>
          {mr ? 'वाचून दाखवा' : 'Read aloud'}
        </button>
      )}
      {problem !== 'none' && (
        <p className="ra-help" role="status">
          {problem === 'unsupported'
            ? (mr ? 'इथे वाचून दाखवण्याची सोय नाही. हे पान Chrome किंवा Safari मध्ये उघडून पाहा.' : 'Reading aloud does not work here. Please open this page in Chrome or Safari.')
            : (mr
              ? 'या फोनवर किंवा संगणकावर मराठी आवाज मिळाला नाही. Android फोनवर Settings मध्ये ‘Text-to-speech’ शोधा, Google चा आवाज निवडा आणि मराठी डाउनलोड करा. मग हे पान पुन्हा उघडा.'
              : 'No English voice was found on this device. On an Android phone, search for “Text-to-speech” in Settings and download an English voice. Then open this page again.')}
        </p>
      )}
      {state !== 'idle' && (
        <div className="ra-bar" role="group" aria-label={mr ? 'वाचन' : 'Read aloud'}>
          <div className="ra-keys">
            {state === 'playing'
              ? <button type="button" onClick={pause}>{mr ? 'थांबवा' : 'Pause'}</button>
              : <button type="button" onClick={play}>{mr ? 'पुढे वाचा' : 'Continue'}</button>}
            <button type="button" onClick={changeSpeed} aria-label={mr ? `वाचनाचा वेग ${number}` : `Reading speed ${number}`}>{mr ? 'वेग' : 'Speed'} {number}×</button>
            <button type="button" onClick={stop}>{mr ? 'बंद करा' : 'Stop'}</button>
          </div>
          <p>{hindi
            ? 'या फोनवर मराठी आवाज नाही, म्हणून हिंदी आवाज वाचत आहे.'
            : (mr ? 'कोणत्याही परिच्छेदावर टिचकी मारली, की तिथून वाचन सुरू होते.' : 'Tap any paragraph to hear it from there.')}</p>
        </div>
      )}
    </div>
  );
}
