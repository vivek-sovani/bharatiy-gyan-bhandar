import type { Metadata } from 'next';
import { withOg } from '@/lib/og';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import { LibraryMore, LibraryTop } from '@/components/PageTop';
import SectionsGrid from '@/components/SectionsGrid';

export const metadata: Metadata = withOg('site', {
  title: 'Collection',
  description: 'All 28 sections, the verses, hymns, concepts, contributors and living knowledge.',
});

export default function Page() {
  return (
    <>
      <Header />
      <main className="library-page">
        <LibraryTop />
        <SectionsGrid />
        <LibraryMore />
      </main>
      <Footer />
    </>
  );
}
