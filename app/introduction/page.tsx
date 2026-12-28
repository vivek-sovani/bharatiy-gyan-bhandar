import type { Metadata } from 'next';
import { withOg } from '@/lib/og';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import About from '@/components/About';
import Introduction from '@/components/Introduction';
import { HiddenTitle } from '@/components/PageTop';

export const metadata: Metadata = withOg('site', {
  title: 'Introduction',
  description: 'How India’s knowledge grew from the Vedas to our own time.',
});

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HiddenTitle mr="प्रस्तावना" en="Introduction" />
        <About />
        <Introduction />
      </main>
      <Footer />
    </>
  );
}
