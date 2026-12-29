import type { Metadata } from 'next';
import { withOg } from '@/lib/og';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import DailyStrip from '@/components/DailyStrip';
import { TodayMore, TodayTop } from '@/components/PageTop';
import TodayCards from '@/components/TodayCards';
import TodayMahavakya from '@/components/TodayMahavakya';
import { MAHAVAKYAS } from '@/lib/mahavakya-data';
import { SUBHASHITS } from '@/lib/subhashit-data';

export const metadata: Metadata = withOg('site', {
  title: 'Today',
  description: 'A verse, five short questions and a great saying for today.',
});

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <TodayTop />
        <DailyStrip first={SUBHASHITS[0]} />
        <TodayCards />
        <TodayMahavakya first={MAHAVAKYAS[0]} />
        <TodayMore />
      </main>
      <Footer />
    </>
  );
}
