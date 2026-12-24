import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import ItemDetailView, { type ItemPageData } from '@/components/ItemDetailView';
import { SECTION_DETAILS } from '@/lib/section-data';
import { SECTION_DETAILS as SECTION_DETAILS_MR } from '@/lib/section-data_mr';
import { withOg } from '@/lib/og';
import { contextsFor } from '@/lib/topic-contexts';

// These sections have their own dedicated /app/[section]/[id]/ routes.
// The generic handler below should NOT generate params for them.
const DEDICATED_SECTIONS = new Set([
  'agamas',
  'darshanas',
  'itihasa',
  'nastika-darshanas',
  'puranas',
  'sciences',
  'upanishads',
  'upavedas',
  'vedangas',
  // No item-level pages needed for these:
  'vedas',
  'shruti-smriti',
]);

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { slug: string; id: string }[] = [];

  for (const [slug, section] of Object.entries(SECTION_DETAILS)) {
    if (DEDICATED_SECTIONS.has(slug)) continue;
    if (!section.items) continue;
    for (const item of section.items) {
      params.push({ slug, id: item.id });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}): Promise<Metadata> {
  const { slug, id } = await params;
  const section = SECTION_DETAILS[slug];
  if (!section) return {};
  const item = section.items?.find((i) => i.id === id);
  if (!item) return {};
  return withOg(slug, {
    title: `${item.title} · ${item.deva} · ${section.title}`,
    description: item.summary.slice(0, 160),
  });
}

// Only this item in full, plus the handful of neighbours the page links to. A section or item
// without a Marathi version falls back to English.
function itemPageData(slug: string, id: string, lang: 'en' | 'mr'): ItemPageData {
  const en = SECTION_DETAILS[slug];
  const section = (lang === 'mr' && SECTION_DETAILS_MR[slug]) || en;
  const items = section.items || en.items || [];
  return {
    sectionTitle: section.title,
    item: (items.find((i) => i.id === id) || en.items?.find((i) => i.id === id))!,
    others: items.filter((i) => i.id !== id).slice(0, 6)
      .map(({ id, title, deva }) => ({ id, title, deva })),
  };
}

export default async function ItemPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;

  if (DEDICATED_SECTIONS.has(slug)) notFound();

  const section = SECTION_DETAILS[slug];
  if (!section) notFound();

  const item = section.items?.find((i) => i.id === id);
  if (!item) notFound();

  return (
    <>
      <Header />
      <ItemDetailView
        slug={slug}
        id={id}
        data={{ en: itemPageData(slug, id, 'en'), mr: itemPageData(slug, id, 'mr') }}
        contexts={contextsFor(`${slug}/${id}`)}
      />
      <Footer />
    </>
  );
}