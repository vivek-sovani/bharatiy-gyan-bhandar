import type { Metadata } from 'next';
import Header from '@/components/Header';
import { Footer } from '@/components/Frames';
import Quiz from '@/components/Quiz';

export const metadata: Metadata = {
  title: 'Today’s five questions',
  description: 'Five short questions a day on India’s knowledge traditions, with the answer and its story straight away.',
};

export default function QuizPage() {
  return (
    <>
      <Header />
      <Quiz />
      <Footer />
    </>
  );
}
