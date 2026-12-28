'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { DayStory } from '@/lib/day-stories';
import { COMPLETE_PATH_ID, JOURNEYS as JOURNEYS_EN } from '@/lib/journeys-data';
import { JOURNEYS as JOURNEYS_MR } from '@/lib/journeys-data_mr';
import { getLastRead, type LastRead } from '@/lib/last-read';
import { useLanguage } from '@/lib/LanguageContext';
import { useDailyVerse } from '@/lib/useRandomVerse';
import Doors, { type Door } from './Doors';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const loadAll = (): Promise<DayStory[]> => fetch(`${BASE}/today-stories.json`).then((r) => r.json());

const DOORS: Door[] = [
  { href: '/today/', img: 'corpus-subhashita',
    mr: ['दोन मिनिटे आहेत', 'आजचे सुभाषित आणि पाच छोटे प्रश्न'],
    en: ['I have two minutes', 'Today’s verse and five short questions'] },
  { href: '/stories/', img: 'corpus-itihasa',
    mr: ['गोष्टी वाचायच्या आहेत', 'रामायण, महाभारत, पुराणे आणि संतांच्या कथा'],
    en: ['I want to read stories', 'The Rāmāyaṇa, the Mahābhārata, the Purāṇas and the saints'] },
  { href: '/journeys/', img: 'corpus-vedas',
    mr: ['क्रमाने शिकायचे आहे', 'कुठून सुरुवात करायची आणि पुढे काय वाचायचे, ते इथे कळेल'],
    en: ['I want to learn step by step', 'Where to begin, and what to read next'] },
  { href: '/library/', img: 'corpus-language-philosophy',
    mr: ['एखादा विषय शोधायचा आहे', 'नाव लिहून शोधा, किंवा सगळे २८ विभाग पाहा'],
    en: ['I am looking for a topic', 'Search by name, or see all 28 sections'] },
];

// Addresses from the time when the whole library was one long home page.
const MOVED: Record<string, string> = {
  sections: '/library/', library: '/library/', map: '/map/', concepts: '/concepts/', contributors: '/contributors/',
  'living-knowledge': '/living-knowledge/', introduction: '/introduction/', about: '/introduction/',
  journeys: '/journeys/', daily: '/today/', dinacharya: '/lifestyle/',
};

export default function HomeStart({ first }: { first: DayStory }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const router = useRouter();
  const { verse } = useDailyVerse(first, loadAll);
  const [last, setLast] = useState<LastRead | null>(null);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    const to = id.startsWith('era-') ? `/library/#${id}` : id.startsWith('lk-domain-') ? `/living-knowledge/#${id}` : MOVED[id];
    if (to) router.replace(to.includes('#') ? to : to + window.location.search);
    else setLast(getLastRead());
  }, [router]);

  const story = verse[lang];
  const storyPath = `/verses/${verse.id}/`;
  const steps = (mr ? JOURNEYS_MR : JOURNEYS_EN).find((j) => j.id === COMPLETE_PATH_ID)!.steps;
  const lastTitle = last && (steps.find((s) => s.path === last.path)?.title ?? last.title);

  return (
    <main className="home shell">
      <div className="home-top">
        <div>
          <h1>{mr ? 'भारतीय ज्ञानपरंपरेचे सर्वांसाठी खुले ग्रंथालय' : 'An open library of India’s knowledge traditions'}</h1>
          <p className="home-line">{mr
            ? 'वेदांपासून आजपर्यंतचे ग्रंथ, शास्त्रे आणि गोष्टी इथे सोप्या भाषेत वाचता येतात.'
            : 'Texts, sciences and stories from the Vedas to our own time, told in plain language.'}</p>
          <div className="home-story">
            {last ? (
              <>
                <p className="home-story-kind">{mr ? 'तुम्ही इथे थांबला होतात' : 'You stopped here'}</p>
                <h2>{lastTitle}</h2>
                <Link className="home-read" href={last.path}>{mr ? 'पुढे वाचा' : 'Continue reading'}</Link>
                <p className="home-or">{mr ? 'आजची गोष्ट: ' : 'Today’s story: '}<Link href={storyPath}>{story.title}</Link></p>
              </>
            ) : (
              <>
                <p className="home-story-kind">{mr ? 'आजची गोष्ट' : 'Today’s story'}</p>
                <h2>{story.title}</h2>
                <p className="home-story-text">{story.text}</p>
                <Link className="home-read" href={storyPath}>{mr ? 'गोष्ट वाचा' : 'Read the story'}</Link>
              </>
            )}
          </div>
        </div>
        <div className="home-pic">
          <img src={`${BASE}/hero-manuscript.webp`} fetchPriority="high"
            alt={mr ? 'कदंबाच्या झाडाखाली बासरी वाजवणारा कृष्ण, भोवती गाई आणि गोप-गोपी' : 'Kṛṣṇa playing the flute under a kadamba tree, with cows, cowherds and gopīs around him'} />
        </div>
      </div>
      <section className="home-doors">
        <h2>{mr ? 'आज काय करायचे आहे?' : 'What would you like to do?'}</h2>
        <Doors doors={DOORS} />
      </section>
      <p className="home-intro">{mr ? 'पहिल्यांदाच आला आहात? ' : 'Is this your first visit? '}
        <Link href="/introduction/">{mr ? 'ही ज्ञानपरंपरा कशी वाढली, ते वाचा' : 'Read how this tradition of knowledge grew'}</Link></p>
    </main>
  );
}
