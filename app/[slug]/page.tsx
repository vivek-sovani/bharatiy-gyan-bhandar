import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Dinacharya from '@/components/Dinacharya';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import SectionDetailView from '@/components/SectionDetail';
import { SECTION_DETAILS } from '@/lib/section-data';
import { SECTION_DETAILS as SECTION_DETAILS_MR } from '@/lib/section-data_mr';
import { SECTION_OUTLINE } from '@/lib/section-outline';
import { withOg } from '@/lib/og';
import { contextsFor } from '@/lib/topic-contexts';

export const dynamicParams = false;

// The reading path uses a short generated outline of the sections; stop the build if it has gone stale.
function checkOutline() {
  for (const [lang, details] of [['en', SECTION_DETAILS], ['mr', SECTION_DETAILS_MR]] as const) {
    const expected = Object.entries(details).map(([id, s]) => [
      id, (s.items ?? []).map((i) => ({ id: i.id, title: i.title, epithet: i.epithet })),
    ]);
    if (JSON.stringify(expected) !== JSON.stringify(Object.entries(SECTION_OUTLINE[lang]))) {
      throw new Error('lib/section-outline.ts is out of date: run node scripts/build-section-outline.cjs');
    }
  }
}

export function generateStaticParams() {
  checkOutline();
  return Object.keys(SECTION_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = SECTION_DETAILS[slug];
  if (!data) return {};
  return withOg(slug, {
    title: `${data.title} · ${data.deva}`,
    description: data.lede,
  });
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = SECTION_DETAILS[slug];
  if (!data) notFound();

  return (
    <>
      <Header />
      <SectionDetailView id={slug} data={{ en: data, mr: SECTION_DETAILS_MR[slug] ?? data }} contexts={contextsFor(slug)} />
      {slug === 'lifestyle' && <Dinacharya />}
      <Footer />
    </>
  );
}