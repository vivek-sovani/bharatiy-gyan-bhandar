import type { Verse } from './verses/types';
import { M1 } from './verses/m1';
import { M2 } from './verses/m2';
import { M3 } from './verses/m3';
import { M4 } from './verses/m4';
import { M5 } from './verses/m5';
import { N1 } from './verses/n1';
import { S1 } from './verses/s1';
import { S2 } from './verses/s2';
import { SAMPLES } from './verses/samples';

export type { Verse, VerseText } from './verses/types';

export const VERSES: Verse[] = [...SAMPLES, ...M1, ...M2, ...M3, ...M4, ...M5, ...S1, ...S2, ...N1];
