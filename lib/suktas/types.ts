import type { VerseText } from '../verses/types';

export type SuktaText = {
  title: string;
  source: string;
  gist: string;
  facts: [string, string][];
  // One meaning for each ṛc, in order, under headings that say what each group is about.
  parts: { head: string; meanings: string[] }[];
  wheel: NonNullable<VerseText['wheel']>;
  says: string[];
  world: [string, string][];
  use: string[];
  debate: [string, string][];
  text: string;
  today: string;
  more: { label: string; path: string }[];
};

export type Sukta = {
  id: string;
  veda: 'rig' | 'yajur' | 'sama' | 'atharva';
  name: string;
  verses: string[];
  mr: SuktaText;
  en: SuktaText;
};
