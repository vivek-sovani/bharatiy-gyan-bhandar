import { CONCEPTS as CONCEPTS_EN } from './concepts-data';
import { CONCEPTS as CONCEPTS_MR } from './concepts-data_mr';
import { CONTRIBUTORS as CONTRIB_EN } from './contributors-data';
import { CONTRIBUTORS as CONTRIB_MR } from './contributors-data_mr';
import { SECTIONS as SECTIONS_EN } from './data';
import { SECTIONS as SECTIONS_MR } from './data_mr';
import { JOURNEYS as JOURNEYS_EN } from './journeys-data';
import { JOURNEYS as JOURNEYS_MR } from './journeys-data_mr';
import { LIVING_KNOWLEDGE as LK_EN } from './living-knowledge-data';
import { LIVING_KNOWLEDGE as LK_MR } from './living-knowledge-data_mr';
import { LIVING_TWINS } from './living-twins';
import { sectionPath } from './routes';
import { SCIENCES as SCIENCES_EN } from './sciences-data';
import { SCIENCES as SCIENCES_MR } from './sciences-data_mr';
import { SECTION_DETAILS as DETAILS_EN } from './section-data';
import { SECTION_DETAILS as DETAILS_MR } from './section-data_mr';
import { SUKTAS } from './suktas';
import { VERSES } from './verses';
import { contextsFor } from './topic-contexts';
import type { TopicContext } from './topic-context';
import type { SearchEntry, SearchText } from './search';

// Server-only: every page of the site with its names in both languages. The sitemap lists these
// pages, and /search-index.json carries them to the search page.

const words = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' · ');

// The names and questions on a topic page, without its paragraphs: enough to find it by a person,
// a book or a question, and small enough to download.
function contextWords(c?: TopicContext): string {
  if (!c) return '';
  return words(
    ...c.claims.map((x) => x.claim),
    ...(c.texts ?? []).map((x) => words(x.name, x.by)),
    ...(c.timeline?.lives ?? []).map((x) => x.name),
    ...c.forces.map((x) => x.headline),
  );
}

type Named = { id: string };
const byId = <T extends Named>(list: T[]) => new Map(list.map((x) => [x.id, x]));

export function pageEntries(): SearchEntry[] {
  const out: SearchEntry[] = [];
  const add = (kind: SearchEntry['kind'], path: string, en: SearchText, mr: SearchText, keys: string[]) => {
    const ctx = contextsFor(...keys);
    out.push({
      kind, path,
      en: { ...en, more: words(en.more, contextWords(ctx.en)) },
      mr: { ...mr, more: words(mr.more, contextWords(ctx.mr)) },
    });
  };

  const sectionsMr = byId(SECTIONS_MR);
  for (const s of SECTIONS_EN) {
    const m = sectionsMr.get(s.id) ?? s;
    add('section', sectionPath(s),
      { title: s.title, about: s.blurb, more: words(s.deva, ...s.facets) },
      { title: m.title, about: m.blurb, more: words(m.deva, ...m.facets) }, [s.id]);
  }
  for (const [id, d] of Object.entries(DETAILS_EN)) {
    if (NO_ITEM_PAGES.has(id)) continue;
    const itemsMr = byId(DETAILS_MR[id]?.items ?? []);
    for (const i of d.items ?? []) {
      const m = itemsMr.get(i.id) ?? i;
      const more = (x: typeof i) => words(x.deva, x.epithet, ...(x.meta ?? []), ...(x.aspects ?? []).map((a) => words(a.name, a.deva)));
      add('topic', `/${id}/${i.id}/`,
        { title: i.title, about: i.summary, more: more(i) },
        { title: m.title, about: m.summary, more: more(m) }, [`${id}/${i.id}`, i.id]);
    }
  }
  const sciencesMr = byId(SCIENCES_MR);
  for (const s of SCIENCES_EN) {
    if (out.some((e) => e.path === `/sciences/${s.id}/`)) continue;
    const m = sciencesMr.get(s.id) ?? s;
    add('topic', `/sciences/${s.id}/`,
      { title: s.title, about: s.tldr, more: words(s.deva, s.epithet) },
      { title: m.title, about: m.tldr, more: words(m.deva, m.epithet) }, [`sciences/${s.id}`, s.id]);
  }
  const giftsMr = byId(LK_MR);
  for (const g of LK_EN) {
    const m = giftsMr.get(g.id) ?? g;
    const twin = LIVING_TWINS[g.id];
    add('living', `/living-knowledge/${g.id}/`,
      { title: g.name, about: g.blurb, more: g.deva },
      { title: m.name, about: m.blurb, more: m.deva }, [`living-knowledge/${g.id}`, ...(twin ? [twin.key] : [])]);
  }
  const journeysMr = byId(JOURNEYS_MR);
  for (const j of JOURNEYS_EN) {
    const m = journeysMr.get(j.id) ?? j;
    add('journey', `/journeys/${j.id}/`,
      { title: j.title, about: j.tagline, more: j.deva },
      { title: m.title, about: m.tagline, more: m.deva }, []);
  }
  const plainLines = (deva: string[]) => deva.join(' ').replace(/[।॥]/g, '');
  for (const v of VERSES) {
    add('verse', `/verses/${v.id}/`,
      { title: v.en.title, about: v.en.meaning, more: words(plainLines(v.deva), v.translit.join(' '), v.en.source, v.en.storyTitle) },
      { title: v.mr.title, about: v.mr.meaning, more: words(plainLines(v.deva), v.mr.source, v.mr.storyTitle) }, []);
  }
  for (const s of SUKTAS) {
    add('topic', `/vedas/suktas/${s.id}/`,
      { title: s.en.title, about: s.en.gist, more: words(s.name, s.en.source, plainLines(s.verses)) },
      { title: s.mr.title, about: s.mr.gist, more: words(s.name, s.mr.source, plainLines(s.verses)) }, []);
  }
  return out;
}

// Concepts and contributors open as cards on their list page rather than as pages of their own.
export function cardEntries(): SearchEntry[] {
  const conceptsMr = byId(CONCEPTS_MR);
  const contribMr = byId(CONTRIB_MR);
  return [
    ...CONCEPTS_EN.map((c): SearchEntry => {
      const m = conceptsMr.get(c.id) ?? c;
      return {
        kind: 'concept', path: `/concepts/?open=${c.id}`,
        en: { title: c.name, about: c.gloss, more: words(c.deva, ...(c.tags ?? [])) },
        mr: { title: m.name, about: m.blurb, more: words(m.deva, m.gloss, ...(m.tags ?? [])) },
      };
    }),
    ...CONTRIB_EN.map((c): SearchEntry => {
      const m = contribMr.get(c.id) ?? c;
      return {
        kind: 'person', path: `/contributors/?open=${c.id}`,
        en: { title: c.name, about: c.blurb, more: words(c.deva, c.epithet, c.tradition, ...c.works) },
        mr: { title: m.name, about: m.blurb, more: words(m.deva, m.epithet, m.tradition, ...m.works) },
      };
    }),
  ];
}

const NO_ITEM_PAGES = new Set(['vedas', 'shruti-smriti']);
