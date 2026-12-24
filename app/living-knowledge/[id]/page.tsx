import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import LivingKnowledgeDetail from '@/components/LivingKnowledgeDetail';
import { LIVING_KNOWLEDGE, LK_DOMAIN_META } from '@/lib/living-knowledge-data';
import { LIVING_KNOWLEDGE as LIVING_KNOWLEDGE_MR, LK_DOMAIN_META as LK_DOMAIN_META_MR } from '@/lib/living-knowledge-data_mr';
import { LIVING_TRY } from '@/lib/living-try';
import { LIVING_TWINS } from '@/lib/living-twins';
import { withOg } from '@/lib/og';
import { contextsFor } from '@/lib/topic-contexts';

export const dynamicParams = false;

export function generateStaticParams() {
  return LIVING_KNOWLEDGE.map((g) => ({ id: g.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const gift = LIVING_KNOWLEDGE.find((g) => g.id === id);
  if (!gift) return {};
  return withOg(`lk-${gift.domain}`, {
    title: `${gift.name} · ${gift.deva} · Living Knowledge`,
    description: gift.blurb,
  });
}

export default async function LivingKnowledgePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const gift = LIVING_KNOWLEDGE.find((g) => g.id === id);
  if (!gift) notFound();

  const giftMr = LIVING_KNOWLEDGE_MR.find((g) => g.id === id) ?? gift;
  const data = {
    en: { gift, domain: LK_DOMAIN_META.find((d) => d.id === gift.domain) },
    mr: { gift: giftMr, domain: LK_DOMAIN_META_MR.find((d) => d.id === giftMr.domain) },
  };

  return (
    <>
      <Header />
      <LivingKnowledgeDetail
        id={id}
        data={data}
        contexts={contextsFor(LIVING_TWINS[id]?.key ?? `living-knowledge/${id}`)}
        tryWords={LIVING_TRY[id]}
      />
      <Footer />
    </>
  );
}
