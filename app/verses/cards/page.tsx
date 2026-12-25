import type { Metadata } from 'next';
import { withOg } from '@/lib/og';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import CardPicker from '@/components/CardPicker';

export const metadata: Metadata = {
  ...withOg('subhashita', { title: 'Verse cards to share', description: 'Clear, short verses of good counsel as pictures you can share.' }),

};

export default function CardsPage() {
  return (
    <>
      <Header />
      <CardPicker />
      <Footer />
    </>
  );
}
