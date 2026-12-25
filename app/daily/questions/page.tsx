import type { Metadata } from 'next';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import QuestionBank from '@/components/QuestionBank';
import { topicNames } from '@/lib/topic-names';

// A working page for the person who posts, not for readers: keep it out of search results.
export const metadata: Metadata = {
  title: 'Morning question, evening answer',
  robots: { index: false, follow: false },
};

export default function QuestionBankPage() {
  return (
    <>
      <Header />
      <QuestionBank topics={topicNames()} />
      <Footer />
    </>
  );
}
