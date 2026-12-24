import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import VersePage from '@/components/VersePage';
import { withOg } from '@/lib/og';
import { VERSES } from '@/lib/verses';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => VERSES.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const v = VERSES.find((x) => x.id === id);
  if (!v) return {};
  return {
    ...withOg(v.kind === 'mahavakya' ? 'upanishads' : 'subhashita', { title: `${v.mr.title} · ${v.en.title}`, description: v.mr.meaning }),
    robots: { index: false },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const i = VERSES.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const next = VERSES[(i + 1) % VERSES.length];
  return (
    <>
      <Header />
      <VersePage verse={VERSES[i]} next={{ id: next.id, mr: next.mr.title, en: next.en.title }} />
      <Footer />
    </>
  );
}
