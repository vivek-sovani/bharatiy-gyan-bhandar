'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { BankDay } from '@/lib/question-bank';
import type { TopicNames } from '@/lib/topic-names';
import { JOURNEYS as JOURNEYS_MR } from '@/lib/journeys-data_mr';
import { COMPLETE_PATH_ID, JOURNEYS } from '@/lib/journeys-data';
import { EMPTY_QUIZ, QUIZ_SIZE, dayNumber, liveStreak, quizPick, readQuiz, saveAnswers, type QuizState } from '@/lib/quiz';
import { useQuizText } from './TodayCards';

type Bank = typeof import('@/lib/question-bank');

// Extra rounds use sets that are at least two weeks away, so tomorrow's five stay unseen.
const EXTRA_AHEAD = 14;

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n+/).map((line, i) => (
        <p key={i}>{line.split('*').map((part, k) => (k % 2 ? <strong key={k}>{part}</strong> : part))}</p>
      ))}
    </>
  );
}

export default function Quiz({ topics }: { topics: TopicNames }) {
  const { lang, t, n } = useQuizText();
  const [bank, setBank] = useState<Bank | null>(null);
  const [failed, setFailed] = useState(false);
  const [day, setDay] = useState(0);
  const [extra, setExtra] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState<QuizState>(EMPTY_QUIZ);
  const headRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    const today = dayNumber();
    const s = readQuiz();
    const mine = s.day === today ? s.answers : [];
    setDay(today);
    setSaved(s);
    setAnswers(mine);
    setIndex(mine.length);
    import('@/lib/question-bank').then(setBank).catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    if (!moved.current) return;
    headRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [index, extra]);

  if (!bank || !day) {
    return (
      <section className="quiz shell">
        <h1>{t('quiz.title')}</h1>
        <p role="status">{failed ? t('quiz.offline') : t('quiz.loading')}</p>
      </section>
    );
  }

  const set: BankDay[] = quizPick(bank.QUESTION_BANK, extra ? day + EXTRA_AHEAD + extra : day);
  const steps = (lang === 'mr' ? JOURNEYS_MR : JOURNEYS).find((j) => j.id === COMPLETE_PATH_ID)!.steps;
  const titleOf = (q: BankDay) => (q.topic ? topics[q.topic][lang] : steps[q.day - 1].title);
  const go = (i: number) => { moved.current = true; setIndex(i); };

  const answer = (i: number) => {
    const next = [...answers.slice(0, index), i];
    setAnswers(next);
    if (!extra) setSaved(saveAnswers(day, next));
  };

  const more = () => { setAnswers([]); setExtra(extra + 1); go(0); };

  if (index >= QUIZ_SIZE) {
    const right = set.filter((q, i) => answers[i] === q.answer).length;
    const streak = liveStreak(saved, day);
    return (
      <section className="quiz shell">
        <h1 ref={headRef} tabIndex={-1}>{t(right < 2 ? 'quiz.res_low' : right < 4 ? 'quiz.res_mid' : 'quiz.res_high')}</h1>
        <p className="quiz-score">{n(right)} / {n(QUIZ_SIZE)}</p>
        {!extra && streak > 1 && <p>{t('quiz.streak').replace('{n}', n(streak))}</p>}
        <ul className="quiz-list">
          {set.map((q, i) => (
            <li key={q.day}>
              <span>
                <span aria-label={answers[i] === q.answer ? t('quiz.right') : t('quiz.wrong')} role="img">{answers[i] === q.answer ? '✓' : '✕'}</span> {titleOf(q)}
              </span>
              <Link href={bank.bankPage(q.day)}>{t('quiz.read')}</Link>
            </li>
          ))}
        </ul>
        <p className="today-note">{t(extra ? 'quiz.extra_note' : 'quiz.tomorrow')}</p>
        <div className="today-actions">
          <button type="button" className="today-go" onClick={more}>{t('quiz.more')}</button>
          <Link className="today-alt" href="/">{t('quiz.home')}</Link>
        </div>
      </section>
    );
  }

  const q = set[index];
  const text = q[lang];
  const picked: number | undefined = answers[index];
  const open = picked === undefined;

  return (
    <section className="quiz shell">
      <h1 ref={headRef} tabIndex={-1}>{t(extra ? 'quiz.extra_title' : 'quiz.title')}</h1>
      <p className="today-note">{t('quiz.count').replace('{n}', n(index + 1)).replace('{total}', n(QUIZ_SIZE))}</p>
      <div className="today-bar" aria-hidden><span style={{ width: `${((index + (open ? 0 : 1)) / QUIZ_SIZE) * 100}%` }} /></div>
      <div className="quiz-ask"><Rich text={text.ask} /></div>
      <div className="quiz-options">
        {text.options.map((o, i) => {
          const isRight = i + 1 === q.answer;
          const state = open ? '' : isRight ? ' is-right' : i + 1 === picked ? ' is-wrong' : '';
          return (
            <button key={i} type="button" className={`quiz-option${state}`} disabled={!open} onClick={() => answer(i + 1)}>
              <span>{o.replace(/\*/g, '')}</span>
              {state && <span aria-hidden>{isRight ? '✓' : '✕'}</span>}
            </button>
          );
        })}
      </div>
      <div role="status">
        {!open && (
          <div className="today-card">
            <h2>{t(picked === q.answer ? 'quiz.right' : 'quiz.wrong')}</h2>
            <p>{t('quiz.answer_is')} <strong>{text.options[q.answer - 1].replace(/\*/g, '')}</strong></p>
            <Rich text={text.reveal} />
            <Rich text={`*${t('quiz.tease')}* ${text.tease.replace(/\n+/g, ' ')}`} />
          </div>
        )}
      </div>
      {!open && (
        <div className="today-actions">
          <button type="button" className="today-go" onClick={() => go(index + 1)}>
            {t(index < QUIZ_SIZE - 1 ? 'quiz.next' : 'quiz.finish')}
          </button>
          <Link className="today-alt" href={bank.bankPage(q.day)}>{t('quiz.read')}: {titleOf(q)}</Link>
        </div>
      )}
    </section>
  );
}
