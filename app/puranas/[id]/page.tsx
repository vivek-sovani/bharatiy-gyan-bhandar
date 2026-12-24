import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import PuranaDetailView from '@/components/PuranaDetail';
import { PURANAS_DETAILS } from '@/lib/puranas-data';
import { withOg } from '@/lib/og';
import { contextsFor } from '@/lib/topic-contexts';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PURANAS_DETAILS).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const data = PURANAS_DETAILS[id];
  if (!data) return {};
  return withOg('puranas', {
    title: `${data.title} · ${data.deva} · Purāṇa`,
    description: data.explanation[0],
  });
}

export default async function PuranaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = PURANAS_DETAILS[id];
  if (!data) notFound();

  return (
    <>
      <Header />
      <PuranaDetailView id={id} contexts={contextsFor(`puranas/${id}`)} />
      <Footer />
    </>
  );
}