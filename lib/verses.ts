import type { Verse } from './verses/types';
import { M1 } from './verses/m1';
import { M2 } from './verses/m2';
import { M3 } from './verses/m3';
import { M4 } from './verses/m4';
import { M5 } from './verses/m5';
import { M6 } from './verses/m6';
import { M7 } from './verses/m7';
import { M8 } from './verses/m8';
import { M9 } from './verses/m9';
import { M10 } from './verses/m10';
import { M11 } from './verses/m11';
import { N1 } from './verses/n1';
import { N2 } from './verses/n2';
import { N3 } from './verses/n3';
import { S1 } from './verses/s1';
import { S2 } from './verses/s2';
import { S3 } from './verses/s3';
import { S4 } from './verses/s4';
import { S5 } from './verses/s5';
import { S6 } from './verses/s6';
import { S7 } from './verses/s7';
import { S8 } from './verses/s8';
import { S9 } from './verses/s9';
import { SAMPLES } from './verses/samples';

export type { Verse, VerseText } from './verses/types';

export const VERSES: Verse[] = [...SAMPLES, ...M1, ...M2, ...M3, ...M4, ...M5, ...M6, ...M7, ...M8, ...M9, ...M10, ...M11, ...N1, ...N2, ...N3, ...S1, ...S2, ...S3, ...S4, ...S5, ...S6, ...S7, ...S8, ...S9];
