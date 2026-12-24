import type { Metadata } from 'next';
import { withOg } from '@/lib/og';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import VerseList from '@/components/VerseList';
import { VERSES } from '@/lib/verses';

export const metadata: Metadata = {
  ...withOg('subhashita', { title: 'A verse for today', description: 'Pick what is on your mind and read a verse that speaks to it, with its story.' }),
  // Three sample pages for review; remove when the collection is complete.
  robots: { index: false },
};

const line = ({ title, meaning }: { title: string; meaning: string }) => ({ title, meaning });
const LISTED = VERSES.map((v) => ({ id: v.id, kind: v.kind, moods: v.moods, deva: v.deva[0], mr: line(v.mr), en: line(v.en) }));

export default function VersesPage() {
  return (
    <>
      <Header />
      <VerseList verses={LISTED} />
      <Footer />
    </>
  );
}
