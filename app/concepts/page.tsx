import type { Metadata } from 'next';
import { withOg } from '@/lib/og';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import Concepts from '@/components/Concepts';
import { HiddenTitle } from '@/components/PageTop';

export const metadata: Metadata = withOg('site', {
  title: 'Concepts',
  description: 'The key ideas of the tradition, from dharma and karma to mokṣa.',
});

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HiddenTitle mr="संकल्पना" en="Concepts" />
        <Concepts />
      </main>
      <Footer />
    </>
  );
}
