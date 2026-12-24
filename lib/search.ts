// Shared by the generated index and the search page.

export type SearchText = { title: string; about: string; more: string };
export type SearchKind = 'section' | 'topic' | 'living' | 'journey' | 'verse' | 'concept' | 'person';
export type SearchEntry = { kind: SearchKind; path: string; en: SearchText; mr: SearchText };

// People type "krishna", "geeta", "charaka" or "gyaneshwar" where the pages have Kṛṣṇa, Gītā, Caraka
// and Jñāneśvar, and Marathi spelling varies too. Both sides are reduced to the same plain form.
export function plain(text: string): string {
  return text
    .toLowerCase()
    .replace(/\u0950/g, 'om')
    .replace(/[ऀ-ॿ]+/g, (w) =>
      w.replace(/[\u093c\u0903]/g, '')
        .replace(/[ङञणनम]\u094d(?=[क-ह])/g, 'ं').replace(/ँ/g, 'ं')
        .replace(/ी/g, 'ि').replace(/ू/g, 'ु').replace(/ई/g, 'इ').replace(/ऊ/g, 'उ'))
    .replace(/ṛ/g, 'ri')
    .replace(/[^\u0900-\u097f]+/g, (w) =>
      w.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/\b(dny|gy|gny)(?=[ae])/g, 'jn')
        .replace(/sh/g, 's').replace(/ch/g, 'c').replace(/aa/g, 'a').replace(/ee/g, 'i').replace(/oo/g, 'u')
        .replace(/w/g, 'v').replace(/m(?=[kgcjtdns])/g, 'n'))
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim();
}

export type Prepared = { entry: SearchEntry; titles: string[]; about: string; more: string };

export function prepare(entries: SearchEntry[]): Prepared[] {
  return entries.map((entry) => ({
    entry,
    titles: [plain(entry.en.title), plain(entry.mr.title)],
    about: ` ${plain(entry.en.about)} ${plain(entry.mr.about)}`,
    more: ` ${plain(entry.en.more)} ${plain(entry.mr.more)}`,
  }));
}

function oneEditApart(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [ra, rb] = [a.slice(i), b.slice(i)];
  return ra.slice(1) === rb.slice(1) || ra.slice(1) === rb || ra === rb.slice(1);
}

function wordScore(p: Prepared, w: string, loose: boolean): number {
  let best = 0;
  for (const t of p.titles) {
    if (t === w) best = Math.max(best, 14);
    else if (` ${t} `.includes(` ${w} `)) best = Math.max(best, 11);
    else if (t.split(' ').some((x) => x.startsWith(w))) {
      // "upanishad" should find "Upaniṣads", but "krishna" should not put Krishnamurti first.
      const rest = Math.min(...t.split(' ').filter((x) => x.startsWith(w)).map((x) => x.length - w.length));
      best = Math.max(best, rest <= 3 ? 9 : 5);
    }
    else if (w.length > 3 && t.includes(w)) best = Math.max(best, 8);
    else if (loose && w.length > 4 && t.split(' ').some((x) => oneEditApart(x.slice(0, w.length + 1), w) || oneEditApart(x.slice(0, w.length), w))) best = Math.max(best, 5);
  }
  if (best < 6 && `${p.more} `.includes(` ${w} `)) best = 6;
  if (best < 5 && `${p.about} `.includes(` ${w} `)) best = 5;
  if (!best && `${p.more} `.includes(` ${w}`)) best = 4;
  if (!best && `${p.about} `.includes(` ${w}`)) best = 3;
  return best;
}

export function search(all: Prepared[], query: string, limit = 40): SearchEntry[] {
  const q = plain(query);
  const ws = q.split(' ').filter(Boolean);
  if (!ws.length) return [];
  const run = (loose: boolean, needAll: boolean) =>
    all
      .map((p) => {
        const scores = ws.map((w) => wordScore(p, w, loose));
        if (needAll ? scores.includes(0) : !scores.some(Boolean)) return { p, score: 0 };
        const phrase = ws.length > 1 && p.titles.some((t) => t.includes(q)) ? 12 : 0;
        // Overviews first among equals, so "Upaniṣad" opens on the section rather than on one of its books.
        const lead = p.entry.kind === 'section' ? 1.5 : p.entry.kind === 'topic' ? 0.5 : 0;
        return { p, score: scores.reduce((a, b) => a + b, 0) + phrase + lead };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((r) => r.p.entry);
  const exact = run(false, true);
  if (exact.length) return exact;
  const near = run(true, true);
  return near.length || ws.length === 1 ? near : run(true, false);
}
