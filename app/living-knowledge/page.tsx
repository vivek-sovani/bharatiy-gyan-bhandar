import type { Metadata } from 'next';
import { withOg } from '@/lib/og';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import LivingKnowledge from '@/components/LivingKnowledge';
import { HiddenTitle } from '@/components/PageTop';

export const metadata: Metadata = withOg('site', {
  title: 'Living Knowledge',
  description: 'Things from this tradition that are still useful today.',
});

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HiddenTitle mr="जिवंत ज्ञान" en="Living Knowledge" />
        <LivingKnowledge />
      </main>
      <Footer />
    </>
  );
}
