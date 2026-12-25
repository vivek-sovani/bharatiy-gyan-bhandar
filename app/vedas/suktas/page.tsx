import type { Metadata } from 'next';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import SuktaList from '@/components/SuktaList';
import { withOg } from '@/lib/og';
import { SUKTAS } from '@/lib/suktas';

export const metadata: Metadata = withOg('vedas', {
  title: 'वेदातली सूक्ते · Hymns of the Vedas',
  description: 'The major hymns of the Vedas, verse by verse, in Marathi and English.',
});

export default function Page() {
  const brief = ({ title, source, gist }: { title: string; source: string; gist: string }) => ({ title, source, gist });
  return (
    <>
      <Header />
      <SuktaList suktas={SUKTAS.map((s) => ({ id: s.id, group: s.group, deva: s.name, mr: brief(s.mr), en: brief(s.en) }))} />
      <Footer />
    </>
  );
}
