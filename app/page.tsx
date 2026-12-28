import Header from '@/components/Header';
import HomeStart from '@/components/HomeStart';
import { Footer } from '@/components/Frames';
import { DAY_STORIES } from '@/lib/day-stories';

export default function Home() {
  return (
    <>
      <Header />
      <HomeStart first={DAY_STORIES[0]} />
      <Footer />
    </>
  );
}
