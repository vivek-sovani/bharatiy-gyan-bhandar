import type { Verse } from './verses/types';
import { SAMPLES } from './verses/samples';

export type { Verse, VerseText } from './verses/types';

export const VERSES: Verse[] = [...SAMPLES];
