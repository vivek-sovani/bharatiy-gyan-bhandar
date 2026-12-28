'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { EMPTY_QUIZ, QUIZ_SIZE, dayNumber, liveStreak, readQuiz, type QuizState } from '@/lib/quiz';
import { useLanguage } from '@/lib/LanguageContext';

export default function TodayCards() {
  const { t, n } = useQuizText();
  const [quiz, setQuiz] = useState<QuizState>(EMPTY_QUIZ);
  const [day, setDay] = useState(0);

  useEffect(() => {
    setQuiz(readQuiz());
    setDay(dayNumber());
  }, []);

  const answered = quiz.day === day ? quiz.answers.length : 0;
  const done = day > 0 && quiz.lastDone === day;
  const streak = day ? liveStreak(quiz, day) : 0;

  return (
    <section className="today" aria-label={t('quiz.title')}>
      <div className="shell today-grid">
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
