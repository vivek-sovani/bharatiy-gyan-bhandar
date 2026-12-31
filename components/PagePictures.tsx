'use client';

import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import { picturesOn } from '@/lib/pictures';

export default function PagePictures() {
  const { lang } = useLanguage();
  const list = picturesOn(usePathname() ?? '');
  if (!list.length) return null;
  return (
    <div className={list.length > 1 ? 'page-pics page-pics-two' : 'page-pics'}>
      {list.map((p) => (
        <figure key={p.id}>
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/pictures/${p.id}.webp`} width={1200} height={p.h} alt="" loading="lazy" />
          <figcaption>{p[lang]} <span>{lang === 'mr' ? 'चित्र जेमिनी (एआय) वापरून तयार केले आहे.' : 'Picture made with Gemini (AI).'}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}
