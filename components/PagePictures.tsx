'use client';

import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import { picturesOn, type Picture } from '@/lib/pictures';

export function Painting({ picture, lang, first }: { picture: Picture; lang: 'en' | 'mr'; first?: boolean }) {
  return (
    <figure>
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/pictures/${picture.id}.webp`}
        width={1200} height={picture.h} alt=""
        {...(first ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
      />
      <figcaption>{picture[lang]} <span>{lang === 'mr' ? 'चित्र जेमिनी (एआय) वापरून तयार केले आहे.' : 'Picture made with Gemini (AI).'}</span></figcaption>
    </figure>
  );
}

// Topic pages show their first painting at the top (HeroPicture), so they ask only for the rest here.
export default function PagePictures({ rest }: { rest?: boolean }) {
  const { lang } = useLanguage();
  const list = picturesOn(usePathname() ?? '').slice(rest ? 1 : 0);
  if (!list.length) return null;
  return <div className="page-pics">{list.map((p) => <Painting key={p.id} picture={p} lang={lang} />)}</div>;
}
