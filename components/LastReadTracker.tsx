'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import { saveLastRead } from '@/lib/last-read';

const NOT_READING = /^\/(concepts|contributors|daily|introduction|journeys|library|living-knowledge\/?$|map|privacy|quiz|search|stories|today|verses)?(\/|$)/;

export default function LastReadTracker() {
  const pathname = usePathname();
  const { lang } = useLanguage();

  useEffect(() => {
    if (NOT_READING.test(pathname)) return;
    // A page that is only passed through does not count as the place where the reader stopped.
    const timer = window.setTimeout(() => {
      const title = document.querySelector('h1')?.textContent?.trim();
      if (title) saveLastRead({ path: pathname.endsWith('/') ? pathname : `${pathname}/`, title });
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [pathname, lang]);

  return null;
}
