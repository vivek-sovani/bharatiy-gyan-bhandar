'use client';

import Link from 'next/link';
import type { DayStory } from '@/lib/day-stories';
import { useLanguage } from '@/lib/LanguageContext';
import Doors, { type Door } from './Doors';

const BIG: Door[] = [
  { href: '/itihasa/ramayana/', img: 'corpus-itihasa', mr: ['रामायण', 'राम, सीता, हनुमान आणि रावण'], en: ['The Rāmāyaṇa', 'Rāma, Sītā, Hanumān and Rāvaṇa'] },
  { href: '/itihasa/mahabharata/', img: 'corpus-gita', mr: ['महाभारत', 'कौरव, पांडव आणि द्रौपदीचा प्रश्न'], en: ['The Mahābhārata', 'The Kauravas, the Pāṇḍavas and Draupadī’s question'] },
  { href: '/puranas/', img: 'corpus-puranas', mr: ['पुराणे', 'विष्णू, शिव आणि देवीच्या कथा'], en: ['The Purāṇas', 'Stories of Viṣṇu, Śiva and the Goddess'] },
  { href: '/subhashita/panchatantra/', img: 'corpus-subhashita', mr: ['पंचतंत्र', 'माकड, मगर आणि इतर प्राण्यांच्या गोष्टी'], en: ['The Pañcatantra', 'The monkey, the crocodile and other animals'] },
  { href: '/marathi-sants/', img: 'corpus-marathi-sants', mr: ['महाराष्ट्रातले संत', 'ज्ञानेश्वर, नामदेव, एकनाथ, तुकाराम आणि रामदास'], en: ['The saints of Maharashtra', 'Jñāneśvar, Nāmdev, Eknāth, Tukārām and Rāmdās'] },
  { href: '/kavya/', img: 'corpus-kavya', mr: ['काव्य आणि नाटके', 'शकुंतला, मेघदूत आणि इतर रचना'], en: ['Poems and plays', 'Śakuntalā, the Cloud Messenger and more'] },
];

export default function StoriesPage({ stories }: { stories: DayStory[] }) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  return (
    <main className="stories page-top shell">
      <h1>{mr ? 'कोणती गोष्ट वाचायची?' : 'Which story shall we read?'}</h1>
      <Doors doors={BIG} />
      <h2>{mr ? 'दोन-तीन मिनिटांच्या छोट्या गोष्टी' : 'Short stories of two or three minutes'}</h2>
      <ul className="verse-list">
        {stories.map((s) => (
          <li key={s.id}><Link href={`/verses/${s.id}/`}><span className="verse-list-title">{s[lang].title}</span></Link></li>
        ))}
      </ul>
      <p className="home-intro"><Link href="/verses/">{mr ? 'सगळे श्लोक आणि त्यांच्या गोष्टी पाहा' : 'See all the verses and their stories'}</Link></p>
    </main>
  );
}
