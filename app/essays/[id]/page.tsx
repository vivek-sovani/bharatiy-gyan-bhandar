import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import EssayPage from '@/components/EssayPage';
import { ESSAY_PAGES } from '@/lib/essays';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ESSAY_PAGES.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const e = ESSAY_PAGES.find((x) => x.id === id);
  return e ? { title: `${e.mr.title} · ${e.en.title}`, description: e.mr.dek } : {};
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const essay = ESSAY_PAGES.find((x) => x.id === id);
  if (!essay) notFound();
  return (
    <>
      <Header />
      <EssayPage essay={essay} />
      <Footer />
    </>
  );
}
