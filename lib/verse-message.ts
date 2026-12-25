import type { Verse } from './verses/types';
import type { Card } from './verse-cards';

type Lang = 'mr' | 'en';
export const SITE = 'vivek-sovani.github.io/bharatiy-gyan-bhandar';
const link = (id: string) => `https://${SITE}/verses/${id}/`;

// Goes under the picture. WhatsApp cuts a long caption, so this stays short and names what the link opens.
export function shortText(v: Omit<Card, 'subhashit'>, lang: Lang, page?: { title: string; story: string } | null): string {
  const x = v[lang];
  const more = lang === 'mr'
    ? [page ? `गोष्ट: ${page.story}` : 'श्लोकाशी जोडलेली एक गोष्ट', 'प्रत्येक शब्दाचा अर्थ', 'हे कोणी, कोणाला सांगितले', 'आज करून पाहता येईल असे एक छोटे काम']
    : [page ? `The story: ${page.story}` : 'A story that goes with it', 'What each word means', 'Who said it, and to whom', 'One small thing to try today'];
  return [
    `*${page?.title ?? x.title}*`, ...v.deva, '', x.meaning, `— ${x.source}`, '',
    lang === 'mr' ? '👇 *या लिंकवर आणखी वाचा:*' : '👇 *Read more at this link:*', ...more.map((m) => `• ${m}`), '',
    link(v.id),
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
    '', mr ? 'भारतीय ज्ञान भंडार' : 'Bhāratīya Jñāna Bhaṇḍāra', link(v.id),
  ].join('\n');
}

// WhatsApp folds a long message behind "Read more", so the link and a word about the rest go above the fold.
export function fullMessage(full: string, id: string, lang: Lang): string {
  const parts = full.split('\n\n');
  const [note, open] = lang === 'mr'
    ? ['📖 गोष्ट आणि बाकीचा मजकूर याच संदेशात खाली आहे. तो दिसत नसेल, तर ‘Read more’ वर टॅप करा.', '🔗 वेबसाइटवर वाचण्यासाठी:']
    : ['📖 The story and the rest are below in this message. If you cannot see them, tap “Read more”.', '🔗 To read it on the website:'];
  parts.splice(1, 0, `${note}\n${open}\n${link(id)}`);
  return parts.join('\n\n');
}
