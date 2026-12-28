'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

export type Door = { href: string; img: string; mr: [string, string]; en: [string, string] };

export default function Doors({ doors }: { doors: Door[] }) {
  const { lang } = useLanguage();
  return (
    <div className="door-grid">
      {doors.map((d) => (
        <Link key={d.href} className="door" href={d.href}>
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/${d.img}.webp`} alt="" loading="lazy" />
          <span><strong>{d[lang][0]}</strong><em>{d[lang][1]}</em></span>
        </Link>
      ))}
    </div>
  );
}
