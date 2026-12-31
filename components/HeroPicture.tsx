'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import { picturesOn } from '@/lib/pictures';
import { Painting } from './PagePictures';

export default function HeroPicture({ src, alt, position, children }: {
  src?: string; alt: string; position?: string; children?: ReactNode;
}) {
  const { lang } = useLanguage();
  const [painting] = picturesOn(usePathname() ?? '');
  if (painting) return <div className="page-pics hero-painting"><Painting picture={painting} lang={lang} first /></div>;
  return (
    <div className="sec-hero-img-wrap">
      {src
        ? <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}${src}`} alt={alt} fetchPriority="high" style={{ objectPosition: position }} />
        : children}
    </div>
  );
}
