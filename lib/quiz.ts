'use client';

// Five questions a day, taken from the same bank as the WhatsApp posts. Everyone gets the same five on
// the same date, and no question returns until the whole bank has been used.

const KEY = 'bgb-quiz';
export const QUIZ_SIZE = 5;

export type QuizState = {
  day: number; // the day the answers below belong to
  answers: number[];
  streak: number;
  lastDone: number; // the last day on which all five were answered
};

export const EMPTY_QUIZ: QuizState = { day: 0, answers: [], streak: 0, lastDone: 0 };

// Days since 1970 on the reader's own calendar, so the quiz changes at their midnight.
export function dayNumber(date = new Date()): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

// Neighbouring questions in the bank share a theme, so step through it in jumps that share no factor with its size.
const JUMP = 50;
export function quizPick<T>(bank: T[], day: number): T[] {
  return Array.from({ length: QUIZ_SIZE }, (_, k) => bank[((day * QUIZ_SIZE + k) * JUMP) % bank.length]);
}

export function readQuiz(): QuizState {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && Array.isArray(s.answers)) return { ...EMPTY_QUIZ, ...s };
  } catch { /* unreadable or unavailable: start afresh */ }
  return EMPTY_QUIZ;
}

export function saveAnswers(day: number, answers: number[]): QuizState {
  const s = readQuiz();
  const next: QuizState = { ...s, day, answers };
  if (answers.length === QUIZ_SIZE && s.lastDone !== day) {
    next.streak = s.lastDone === day - 1 ? s.streak + 1 : 1;
    next.lastDone = day;
  }
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* lasts for this page view only */ }
  return next;
}

// A streak survives until a whole day has been missed.
export const liveStreak = (s: QuizState, day: number) => (s.lastDone >= day - 1 ? s.streak : 0);
