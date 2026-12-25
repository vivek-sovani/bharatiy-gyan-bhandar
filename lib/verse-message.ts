import type { Sukta } from './suktas/types';
import type { Verse } from './verses/types';
import type { Card } from './verse-cards';

type Lang = 'mr' | 'en';
export const SITE = 'vivek-sovani.github.io/bharatiy-gyan-bhandar';
type Where = { id: string; path?: string };
export const address = (v: Where) => `${SITE}${v.path ?? `/verses/${v.id}/`}`;
const link = (v: Where) => `https://${address(v)}`;

// Goes under the picture. WhatsApp cuts a long caption, so this stays short and names what the link opens.
export function shortText(v: Omit<Card, 'subhashit'>, lang: Lang, page?: { title: string; story: string } | null): string {
  const x = v[lang];
  const more = v.path
    ? (lang === 'mr'
      ? ['ऋचा आणि त्यांचा सोपा अर्थ', 'त्या काळातले जग', 'आज ते कुठे म्हणतात', 'लोकांना पडणारे प्रश्न आणि त्यांची उत्तरे']
      : ['The verses with their plain meaning', 'The world they came from', 'Where they are recited today', 'Questions people ask, with answers'])
    : lang === 'mr'
    ? [page ? `गोष्ट: ${page.story}` : 'श्लोकाशी जोडलेली एक गोष्ट', 'प्रत्येक शब्दाचा अर्थ', 'हे कोणी, कोणाला सांगितले', 'आज करून पाहता येईल असे एक छोटे काम']
    : [page ? `The story: ${page.story}` : 'A story that goes with it', 'What each word means', 'Who said it, and to whom', 'One small thing to try today'];
  return [
    `*${page?.title ?? x.title}*`, ...v.deva, '', x.meaning, `— ${x.source}`, '',
    lang === 'mr' ? '👇 *या लिंकवर आणखी वाचा:*' : '👇 *Read more at this link:*', ...more.map((m) => `• ${m}`), '',
    link(v),
  ].join('\n');
}

// Everything on the verse page, for readers who will not open a link.
export function fullText(v: Verse, lang: Lang): string {
  const x = v[lang];
  const mr = lang === 'mr';
  const part = (head: string, ...body: string[]) => ['', `*${head}*`, ...body];
  return [
    `*${x.title}*`, ...v.deva, ...(mr ? [] : v.translit), `— ${x.source}`,
    ...part(mr ? 'अर्थ' : 'Meaning', x.meaning),
    ...part(mr ? 'शब्दांचा अर्थ' : 'Word by word', ...x.words.map(([w, m]) => `• ${w}: ${m}`)),
    ...part(mr ? 'कोणी, कोणाला सांगितले?' : 'Who said it, and to whom?', x.who),
    ...part(x.storyTitle, ...x.story.map((s) => (typeof s === 'string' ? s : `${s[0]}: ${s[1]}`))),
    ...part(mr ? 'यातून काय कळते?' : 'What it tells us', x.point, ...(x.note ? [x.note] : [])),
    ...part(mr ? 'आज एवढेच करून पाहा' : 'Try this today', x.today),
    '', mr ? 'भारतीय ज्ञान भंडार' : 'Bhāratīya Jñāna Bhaṇḍāra', link(v),
  ].join('\n');
}

export function suktaCard(s: Sukta): Card {
  const of = (lang: Lang) => ({ title: s[lang].title, meaning: s[lang].parts.flatMap((p) => p.meanings)[s.cardVerse], source: s[lang].source });
  return { id: s.id, path: `/vedas/suktas/${s.id}/`, deva: s.verses[s.cardVerse].split('\n'), mr: of('mr'), en: of('en') };
}

export function suktaText(s: Sukta, lang: Lang): string {
  const x = s[lang];
  const mr = lang === 'mr';
  let n = 0;
  const around = (verse?: string, note?: { head: string; meaning: string }) => (verse && note ? ['', `*${note.head}*`, '', ...verse.split('\n'), note.meaning] : []);
  return [
    `*${x.title}*`, `— ${x.source}`, '', x.gist,
    ...around(s.before, x.before),
    ...x.parts.flatMap((p) => ['', `*${p.head}*`, ...p.meanings.flatMap((m) => {
      const lines = s.verses[n].split('\n');
      const no = s.nums?.[n] ?? n + 1;
      n++;
      return ['', ...lines, `${no.toLocaleString(mr ? 'mr-IN-u-nu-deva' : 'en')}. ${m}`];
    })]),
    ...around(s.after, x.after),
    '', `*${mr ? 'यातून काय कळते?' : 'What it tells us'}*`, ...x.says,
    '', mr ? 'भारतीय ज्ञान भंडार' : 'Bhāratīya Jñāna Bhaṇḍāra', link(suktaCard(s)),
  ].join('\n');
}

// WhatsApp folds a long message behind "Read more", so the link and a word about the rest go above the fold.
export function fullMessage(full: string, v: Where, lang: Lang): string {
  const parts = full.split('\n\n');
  const [note, open] = v.path
    ? (lang === 'mr'
      ? ['📖 ऋचा आणि त्यांचा अर्थ याच संदेशात खाली आहे. तो दिसत नसेल, तर ‘Read more’ वर टॅप करा.', '🔗 वेबसाइटवर वाचण्यासाठी:']
      : ['📖 The verses and their meaning are below in this message. If you cannot see them, tap “Read more”.', '🔗 To read them on the website:'])
    : lang === 'mr'
    ? ['📖 गोष्ट आणि बाकीचा मजकूर याच संदेशात खाली आहे. तो दिसत नसेल, तर ‘Read more’ वर टॅप करा.', '🔗 वेबसाइटवर वाचण्यासाठी:']
    : ['📖 The story and the rest are below in this message. If you cannot see them, tap “Read more”.', '🔗 To read it on the website:'];
  parts.splice(1, 0, `${note}\n${open}\n${link(v)}`);
  return parts.join('\n\n');
}
