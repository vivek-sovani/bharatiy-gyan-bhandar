import { VERSES, type VerseText } from './verses';

export type DayStory = { id: string; mr: { title: string; text: string }; en: { title: string; text: string } };

const of = (v: VerseText) => ({ title: v.storyTitle, text: v.story.find((l): l is string => typeof l === 'string') ?? v.meaning });

export const DAY_STORIES: DayStory[] = VERSES.map((v) => ({ id: v.id, mr: of(v.mr), en: of(v.en) }));
