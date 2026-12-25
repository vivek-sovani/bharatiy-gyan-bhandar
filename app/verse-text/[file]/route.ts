import { SUKTAS } from '@/lib/suktas';
import { VERSES } from '@/lib/verses';
import { fullText, suktaCard, suktaText } from '@/lib/verse-message';

// Published as /verse-text/<id>.json: what the share window needs from a verse page, fetched only when it opens.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [...VERSES, ...SUKTAS].map((v) => ({ file: `${v.id}.json` }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const s = SUKTAS.find((x) => `${x.id}.json` === file);
  if (s) {
    const say = (lang: 'mr' | 'en') => ({ title: s[lang].title, story: '', full: suktaText(s, lang) });
    return Response.json({ mr: say('mr'), en: say('en'), path: suktaCard(s).path });
  }
  const v = VERSES.find((x) => `${x.id}.json` === file)!;
  const of = (lang: 'mr' | 'en') => ({ title: v[lang].title, story: v[lang].storyTitle, full: fullText(v, lang) });
  return Response.json({ mr: of('mr'), en: of('en') });
}
