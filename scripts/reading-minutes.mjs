// Runs after `next build`: counts the words a reader meets on each page of the export and writes
// the reading time to lib/reading-minutes.json. Commit that file when a page's text has changed;
// the site shows the numbers from the last committed run.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'out';
const FILE = 'lib/reading-minutes.json';
const WORDS_PER_MINUTE = 200;
const SKIP_TAGS = new Set(['head', 'script', 'style', 'svg', 'header', 'footer', 'nav', 'button']);
// Optional extra material stays folded on a reading path, and references are not read through.
const SKIP_CLASSES = ['gd-deeper-body', 'tw-refs'];
const VOID = new Set(['br', 'img', 'input', 'hr', 'meta', 'link', 'source', 'area', 'col', 'wbr']);

function countWords(html) {
  let words = 0;
  let skipDepth = 0;
  const stack = [];
  const body = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  for (const [, close, tag, attrs, text] of body.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|[^>"])*)>|([^<]+)/g)) {
    if (text !== undefined) {
      if (!skipDepth) words += (text.replace(/&#?\w+;/g, ' ').match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}’'-]*/gu) ?? []).length;
    } else if (close) {
      if (stack.pop()) skipDepth -= 1;
    } else if (!VOID.has(tag) && !attrs.endsWith('/')) {
      const classes = (/class="([^"]*)"/.exec(attrs)?.[1] ?? '').split(' ');
      const skip = SKIP_TAGS.has(tag) || SKIP_CLASSES.some((c) => classes.includes(c));
      stack.push(skip);
      if (skip) skipDepth += 1;
    }
  }
  return words;
}

const result = {};
for (const section of readdirSync(OUT, { withFileTypes: true })) {
  if (!section.isDirectory() || section.name.startsWith('_')) continue;
  const dir = join(OUT, section.name);
  const pages = ['', ...readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)];
  for (const page of pages) {
    const file = join(dir, page, 'index.html');
    if (!existsSync(file)) continue;
    const path = page ? `/${section.name}/${page}/` : `/${section.name}/`;
    if (/^\/(daily|journeys|map|privacy|404)\//.test(path)) continue;
    result[path] = Math.max(1, Math.round(countWords(readFileSync(file, 'utf8')) / WORDS_PER_MINUTE));
  }
}
const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => (a < b ? -1 : 1)));
writeFileSync(FILE, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`reading times: ${Object.keys(sorted).length} pages → ${FILE}`);
