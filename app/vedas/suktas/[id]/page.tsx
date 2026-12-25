import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import SuktaPage from '@/components/SuktaPage';
import { withOg } from '@/lib/og';
import { SUKTAS } from '@/lib/suktas';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SUKTAS.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const s = SUKTAS.find((x) => x.id === id);
  if (!s) return {};
  return withOg(`verses/${s.id}`, { title: `${s.mr.title} · ${s.en.title}`, description: s.mr.gist });
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const at = SUKTAS.findIndex((x) => x.id === id);
  if (at < 0) notFound();
  const sukta = SUKTAS[at];
  const next = SUKTAS[(at + 1) % SUKTAS.length];
  return (
    <>
      <Header />
      <SuktaPage sukta={sukta} next={{ id: next.id, mr: next.mr.title, en: next.en.title }} />
      <Footer />
    </>
  );
}
