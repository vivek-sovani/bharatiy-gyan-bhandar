import type { BankDay } from '../question-bank';

export type TopicDay = Omit<BankDay, 'topic'> & { topic: string };
