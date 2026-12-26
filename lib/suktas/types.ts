import type { VerseText } from '../verses/types';

export type SuktaText = {
  title: string;
  source: string;
  gist: string;
  facts: [string, string][];
  // One meaning for each ṛc, in order, under headings that say what each group is about.
  parts: { head: string; meanings: string[] }[];
  // For the verses said before and after the hymn.
  before?: { head: string; meaning: string };
  after?: { head: string; meaning: string };
  wheel: NonNullable<VerseText['wheel']>;
  says: string[];
  world: [string, string][];
  use: string[];
  debate: [string, string][];
  // Which reading is printed; left out when it is the plain Śākala text of the Ṛgveda.
  text?: string;
  more: { label: string; path: string }[];
};

export const SUKTA_GROUPS = {
  creation: { mr: 'विश्वाची उत्पत्ती आणि गूढ प्रश्न', en: 'The universe and the big questions' },
  deity: { mr: 'देवता', en: 'The gods' },
  goddess: { mr: 'देवी', en: 'The goddesses' },
  life: { mr: 'रोजचे जगणे', en: 'Everyday life' },
  daily: { mr: 'पूजेत आणि संध्येत म्हटले जाणारे', en: 'Said in worship and daily prayer' },
  prayer: { mr: 'प्रार्थना आणि शांती', en: 'Prayer and peace' },
  atharva: { mr: 'अथर्ववेदातली सूक्ते', en: 'Hymns of the Atharvaveda' },
  stotra: { mr: 'वेदांत नसलेले, पण रोज म्हटले जाणारे', en: 'Not from the Vedas, but recited every day' },
} as const;

export type SuktaGroup = keyof typeof SUKTA_GROUPS;

export type Sukta = {
  id: string;
  group: SuktaGroup;
  name: string;
  verses: string[];
  // The verses' own numbers, when the page gives a selection.
  nums?: number[];
  // The verse on the share card, counted from 0.
  cardVerse: number;
  // Said before and after the hymn, but not part of it, so they carry no number.
  before?: string;
  after?: string;
  mr: SuktaText;
  en: SuktaText;
};
