import type { Metadata } from 'next';
import { withOg } from '@/lib/og';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import Contributors from '@/components/Contributors';
import { HiddenTitle } from '@/components/PageTop';

export const metadata: Metadata = withOg('site', {
  title: 'Contributors',
  description: 'The sages, teachers, poets, scientists and saints behind the texts.',
});

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HiddenTitle mr="योगदाते" en="Contributors" />
        <Contributors />
      </main>
      <Footer />
    </>
  );
}
