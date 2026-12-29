'use client';

import Panchanga from './Panchanga';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

export function TodayTop() {
  const { lang } = useLanguage();
  return (
    <div className="page-top today-top shell">
      <h1>{lang === 'mr' ? 'आजसाठी थोडेसे' : 'A little for today'}</h1>
      <p><Panchanga /></p>
    </div>
  );
}

export function TodayMore() {
  const { lang } = useLanguage();
  return (
    <p className="today-more shell">
      <Link href="/verses/">{lang === 'mr' ? 'सगळी सुभाषिते आणि महावाक्ये पाहा' : 'See all the verses and great sayings'}</Link>
    </p>
  );
}

export function LibraryTop() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  return (
    <div className="page-top shell">
      <h1>{mr ? 'कोणता विषय शोधायचा आहे?' : 'Which topic are you looking for?'}</h1>
      <Link className="library-find" href="/search/">{mr ? 'नाव लिहून शोधा, जसे गीता, योग, आर्यभट' : 'Search by name, such as Gītā, yoga or Āryabhaṭa'}</Link>
    </div>
  );
}

const MORE = [
  ['/living-knowledge/', 'जिवंत ज्ञान', 'शून्यापासून योगापर्यंत, आजही उपयोगी पडणाऱ्या गोष्टी', 'Living Knowledge', 'Things still in use today, from zero to yoga'],
  ['/verses/', 'श्लोक', 'सुभाषिते आणि महावाक्ये, त्यांच्या गोष्टींसह', 'Verses', 'Wise sayings, each with its story'],
  ['/vedas/suktas/', 'मंत्र आणि सूक्ते', 'वेदांतली निवडक सूक्ते आणि प्रार्थना', 'Hymns', 'Chosen hymns and prayers from the Vedas'],
  ['/quiz/', 'आजचे पाच प्रश्न', 'रोज पाच छोटे प्रश्न सोडवा', 'Five questions a day', 'Five short questions, new every day'],
  ['/verses/cards/', 'सुभाषितांची चित्रे', 'आवडलेले सुभाषित चित्राच्या रूपात शेअर करा', 'Verse pictures', 'Share a verse you like as a picture'],
  ['/concepts/', 'संकल्पना', 'धर्म, कर्म, मोक्ष अशा मूळ कल्पना', 'Concepts', 'Dharma, karma, mokṣa and other key ideas'],
  ['/contributors/', 'योगदाते', 'ऋषी, आचार्य, कवी आणि संत', 'Contributors', 'Sages, teachers, poets and saints'],
  ['/lifestyle/', 'दिनचर्या', 'पहाटेपासून रात्रीपर्यंतचा दिवस', 'Daily routine', 'A day from dawn to night'],
  ['/map/', 'एका नजरेत', 'सगळे २८ विभाग काळानुसार पाहा', 'At a glance', 'All 28 sections in order of time'],
  ['/introduction/', 'प्रस्तावना', 'ही ज्ञानपरंपरा कशी वाढली', 'Introduction', 'How this tradition of knowledge grew'],
];

export function LibraryMore() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  return (
    <section className="library-more shell">
      <h2>{mr ? 'आणखी काय पाहता येईल?' : 'What else is here?'}</h2>
      <ul>
        {MORE.map(([href, a, b, c, d]) => (
          <li key={href}><Link href={href}><strong>{mr ? a : c}</strong><span>{mr ? b : d}</span></Link></li>
        ))}
      </ul>
    </section>
  );
}

export function HiddenTitle({ mr, en }: { mr: string; en: string }) {
  const { lang } = useLanguage();
  return <h1 className="page-hidden">{lang === 'mr' ? mr : en}</h1>;
}
