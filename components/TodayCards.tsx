'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { COMPLETE_PATH_ID, JOURNEYS as JOURNEYS_EN } from '@/lib/journeys-data';
import { JOURNEYS as JOURNEYS_MR } from '@/lib/journeys-data_mr';
import { journeyStats } from '@/lib/journey-progress';
import { getLastRead, type LastRead } from '@/lib/last-read';
import { EMPTY_QUIZ, QUIZ_SIZE, dayNumber, liveStreak, readQuiz, type QuizState } from '@/lib/quiz';
import { useLanguage } from '@/lib/LanguageContext';

export default function TodayCards() {
  const { lang, t, n } = useQuizText();
  const [last, setLast] = useState<LastRead | null>(null);
  const [quiz, setQuiz] = useState<QuizState>(EMPTY_QUIZ);
  const [day, setDay] = useState(0);

  useEffect(() => {
    setLast(getLastRead());
    setQuiz(readQuiz());
    setDay(dayNumber());
  }, []);

  const path = (lang === 'mr' ? JOURNEYS_MR : JOURNEYS_EN).find((j) => j.id === COMPLETE_PATH_ID)!;
  const stats = last ? journeyStats(path) : null;
  const title = last && (path.steps.find((s) => s.path === last.path)?.title ?? last.title);
  const onPath = !!stats && stats.isStarted && !stats.isComplete;
  const next = onPath ? path.steps[stats.nextIndex] : null;

  const answered = quiz.day === day ? quiz.answers.length : 0;
  const done = day > 0 && quiz.lastDone === day;
  const streak = day ? liveStreak(quiz, day) : 0;

  return (
    <section className="today" aria-label={t('quiz.title')}>
      <div className="shell today-grid">
        {last && (
          <div className="today-card">
            <h2>{t('last.title')}</h2>
            <p>{t('last.stopped')} <strong>{title}</strong></p>
            {onPath && (
              <>
                <div className="today-bar" aria-hidden><span style={{ width: `${stats.percent}%` }} /></div>
                <p className="today-note">{t('spine.walked').replace('{n}', n(stats.visitedCount)).replace('{total}', n(stats.total))}</p>
              </>
            )}
            <div className="today-actions">
              <Link className="today-go" href={last.path}>{t('last.open')}</Link>
              {next && next.path !== last.path && (
                <Link className="today-alt" href={`${next.path}?j=${COMPLETE_PATH_ID}&s=${stats!.nextIndex}`}>
                  {t('last.next')} {next.title}
                </Link>
              )}
            </div>
          </div>
        )}
        <div className="today-card">
          <h2>{t('quiz.title')}</h2>
          <p>
            {done
              ? t('quiz.card_done')
              : answered
                ? t('quiz.card_part').replace('{n}', n(answered))
                : t('quiz.card_new')}
            {streak > 1 && <> {t('quiz.streak').replace('{n}', n(streak))}</>}
          </p>
          {answered > 0 && !done && (
            <div className="today-bar" aria-hidden><span style={{ width: `${(answered / QUIZ_SIZE) * 100}%` }} /></div>
          )}
          <div className="today-actions">
            <Link className="today-go" href="/quiz/">
              {done ? t('quiz.see') : answered ? t('quiz.resume') : t('quiz.start')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function useQuizText() {
  const { lang, t } = useLanguage();
  const n = (v: number) => (lang === 'mr' ? String(v).replace(/\d/g, (d) => '०१२३४५६७८९'[+d]) : String(v));
  return { lang, t, n };
}
