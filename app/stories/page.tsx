import type { Metadata } from 'next';
import { withOg } from '@/lib/og';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import StoriesPage from '@/components/StoriesPage';
import { DAY_STORIES } from '@/lib/day-stories';

export const metadata: Metadata = withOg('site', {
  title: 'Stories',
  description: 'The epics, the Purāṇas, the Pañcatantra, the saints, and short stories behind the verses.',
});

export default function Page() {
  return (
    <>
      <Header />
      <StoriesPage stories={DAY_STORIES.slice(0, 12)} />
      <Footer />
    </>
  );
}
