import MEASURED from './reading-minutes.json';

// A page added since the last build has no measurement yet.
const UNMEASURED = 5;

// Measured from the built pages by scripts/reading-minutes.mjs, never typed by hand.
export const minutesFor = (path: string): number => (MEASURED as Record<string, number>)[path] ?? UNMEASURED;
