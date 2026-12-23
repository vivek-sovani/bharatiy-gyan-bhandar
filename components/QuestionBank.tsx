'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Glyph } from './Ornaments';
import { Bubble, SITE_URL, copyText, fmtDate, isoToday } from './DailyShared';
import {
  BANK_FIRST, BANK_LAST, QUESTION_BANK, bankPath, bankStep, buildBankMessage, type BankLang, type BankSlot,
} from '@/lib/question-bank';

const KEY = 'bgb-question-bank';

type LangChoice = BankLang | 'both';
// `next` is an index into the bank. It moves on when the evening post is marked as sent.
type Progress = { next: number; log: Record<string, string>; lang: LangChoice };
const EMPTY: Progress = { next: 0, log: {}, lang: 'mr' };

const LANGS: [LangChoice, string][] = [['mr', 'मराठी'], ['en', 'English'], ['both', 'Both']];
const SLOTS: { id: BankSlot; label: string }[] = [
  { id: 'morning', label: '🌅 Morning · the question' },
  { id: 'evening', label: '🌆 Evening · the answer' },
];
const logKey = (day: number, slot: BankSlot) => `${day}-${slot}`;

export default function QuestionBank() {
  const [prog, setProg] = useState<Progress | null>(null);
  const [view, setView] = useState<number | null>(null);
  const [copied, setCopied] = useState<BankSlot | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      setProg(raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY);
    } catch {
      setProg(EMPTY);
    }
  }, []);

  const save = useCallback((p: Progress) => {
    setProg(p);
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* progress then lasts for this page view only */ }
  }, []);

  if (!prog) return <section className="frame"><div className="shell"><p className="vx-lede">Loading your next question…</p></div></section>;

  const finished = prog.next >= QUESTION_BANK.length;
  const shown = view ?? Math.min(prog.next, QUESTION_BANK.length - 1);
  const entry = QUESTION_BANK[shown];
  const isNext = shown === prog.next;
  const previous = prog.next > 0 ? QUESTION_BANK[prog.next - 1] : undefined;
  const previousOn = previous && prog.log[logKey(previous.day, 'evening')];

  const message = (slot: BankSlot) =>
    prog.lang === 'both'
      ? `${buildBankMessage(entry, slot, 'mr', SITE_URL)}\n\n${buildBankMessage(entry, slot, 'en', SITE_URL)}`
      : buildBankMessage(entry, slot, prog.lang, SITE_URL);

  const copy = async (slot: BankSlot) => {
    await copyText(message(slot));
    setCopied(slot);
    window.setTimeout(() => setCopied(null), 2200);
  };

  const mark = (slot: BankSlot) => {
    const log = { ...prog.log, [logKey(entry.day, slot)]: isoToday() };
    save({ ...prog, log, next: slot === 'evening' && isNext ? prog.next + 1 : prog.next });
  };
  const unmark = (index: number, slot: BankSlot) => {
    const log = { ...prog.log };
    delete log[logKey(QUESTION_BANK[index].day, slot)];
    save({ ...prog, log, next: slot === 'evening' && index === prog.next - 1 ? index : prog.next });
  };
  const show = (index: number) => {
    setView(index === prog.next ? null : index);
    document.getElementById('qb-top')?.scrollIntoView({ block: 'start' });
  };
  const startOver = () => {
    if (window.confirm(`Start again from day ${BANK_FIRST}? The record of what you have posted will be cleared.`)) {
      save({ ...EMPTY, lang: prog.lang });
      setView(null);
    }
  };

  return (
    <section className="frame">
      <div className="shell dp">
        <div className="sec-crumb">
          <Link href="/">Collection</Link><span className="sep">→</span>
          <Link href="/daily/">Daily WhatsApp post</Link><span className="sep">→</span><span className="cur">Question and answer</span>
        </div>
        <div className="frame-hd" style={{ marginTop: '1.5rem' }}>
          <div className="title-block">
            <div className="eyebrow"><Glyph /> For the person who posts</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3vw, 2.8rem)', marginTop: '0.6rem' }}>
              Morning question, evening answer
            </h1>
          </div>
        </div>
        <p className="vx-lede">
          Days {BANK_FIRST} to {BANK_LAST}. In the morning, send the question. In the evening, send the answer with a new question
          that the day’s page answers.
        </p>

        <div className="dp-langs" id="qb-top" role="group" aria-label="Language of the message">
          {LANGS.map(([id, label]) => (
            <button key={id} type="button" className={`dp-btn${prog.lang === id ? ' is-primary' : ''}`} aria-pressed={prog.lang === id}
              onClick={() => save({ ...prog, lang: id })}>{label}</button>
          ))}
        </div>

        <div className="dp-meta">
          <span className="dp-day">{isNext ? 'Your next question' : 'Previewing'} · Day {entry.day}</span>
          <span>{bankStep(entry.day).title}</span>
          <span>{bankStep(entry.day).minutes} min read</span>
        </div>
        {finished && view === null && (
          <p className="dp-preview-note">You have posted the whole bank. Pick any day below to send it again.</p>
        )}
        {!isNext && !(finished && view === null) && (
          <p className="dp-preview-note">
            This is not your next question.{' '}
            {!finished && <button type="button" className="dp-link" onClick={() => setView(null)}>Back to day {QUESTION_BANK[prog.next].day}</button>}
            {' '}<button type="button" className="dp-link" onClick={() => { save({ ...prog, next: shown }); setView(null); }}>Make this my next</button>
          </p>
        )}

        {SLOTS.map(({ id, label }) => {
          const postedOn = prog.log[logKey(entry.day, id)];
          return (
            <div key={id} className="dp-slot">
              <h2>{label}</h2>
              <div className="dp-grid">
                <Bubble text={message(id)} />
                <div className="dp-actions">
                  <button type="button" className="dp-btn" onClick={() => copy(id)}>{copied === id ? 'Copied ✓' : 'Copy message'}</button>
                  <a className="dp-btn" href={`https://wa.me/?text=${encodeURIComponent(message(id))}`} target="_blank" rel="noopener noreferrer">
                    Send on WhatsApp ↗
                  </a>
                  {postedOn ? (
                    <p className="dp-note">
                      ✓ Posted on {fmtDate(postedOn)}. <button type="button" className="dp-link" onClick={() => unmark(shown, id)}>Undo</button>
                    </p>
                  ) : (
                    <button type="button" className="dp-btn is-primary" onClick={() => mark(id)}>
                      {id === 'evening' && isNext ? 'Mark as posted ✓ — move to next day' : 'Mark as posted ✓'}
                    </button>
                  )}
                  <Link className="dp-btn" href={bankPath(entry.day)}>Preview the link →</Link>
                  {id === 'morning' && (
                    <p className="dp-note">The morning message has no link, so that people reply first. The link goes out with the answer.</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <p className="dp-last">
          {previous && previousOn ? (
            <>
              Last completed: day {previous.day} on {fmtDate(previousOn)}.{' '}
              <button type="button" className="dp-link" onClick={() => { unmark(prog.next - 1, 'evening'); setView(null); }}>Undo</button>
            </>
          ) : 'Mark both posts as you send them. The next day appears after the evening post.'}
        </p>

        <h2 className="dp-bank-hd">All {QUESTION_BANK.length} days</h2>
        <ol className="dp-schedule">
          {QUESTION_BANK.map((d, i) => {
            const m = prog.log[logKey(d.day, 'morning')];
            const e = prog.log[logKey(d.day, 'evening')];
            return (
              <li key={d.day} className={i === shown ? 'is-today' : ''}>
                <button type="button" onClick={() => show(i)}>
                  <span className="dp-s-n">{d.day}</span>
                  <span className="dp-s-t">{d.emoji} {bankStep(d.day).title}</span>
                  <span className="dp-s-d">{m && e ? 'both posted' : m ? 'question posted' : e ? 'answer posted' : i === prog.next ? 'next' : ''}</span>
                  <span className="dp-s-m">{m && e ? '✓✓' : m || e ? '✓' : ''}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="dp-note">
          Your progress is saved in this browser only, separately from the longer daily posts.{' '}
          <button type="button" className="dp-link" onClick={startOver}>Start over from day {BANK_FIRST}</button>
        </p>
      </div>
    </section>
  );
}
