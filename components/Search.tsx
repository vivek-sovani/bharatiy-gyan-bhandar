'use client';

import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { enterLibrary } from '@/lib/home-mode';
import { plain, prepare, search, type Prepared, type SearchEntry, type SearchText } from '@/lib/search';
import { useQuizText } from './TodayCards';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Says why a page came up when its title does not: the matching name or question from the page.
function reason(text: SearchText, query: string): string | null {
  const ws = plain(query).split(' ').filter(Boolean);
  const hit = (s: string) => ws.some((w) => ` ${plain(s)}`.includes(` ${w}`));
  if (hit(text.title) || hit(text.about)) return null;
  return text.more.split(' · ').find(hit) ?? null;
}

export default function Search() {
  const { lang, t, n } = useQuizText();
  const [all, setAll] = useState<Prepared[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get('q') ?? '');
    inputRef.current?.focus();
    fetch(`${BASE}/search-index.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((entries: SearchEntry[]) => setAll(prepare(entries)))
      .catch(() => setFailed(true));
  }, []);

  // Keeps the words in the address, so going back from a result shows the same list.
  const change = (value: string) => {
    setQuery(value);
    const q = value.trim();
    window.history.replaceState(window.history.state, '', q ? `?q=${encodeURIComponent(q)}` : window.location.pathname);
  };

  const results = useMemo(() => (all ? search(all, deferred) : []), [all, deferred]);
  const asked = deferred.trim().length > 0;

  return (
    <section className="search shell">
      <h1>{t('search.title')}</h1>
      <form role="search" onSubmit={(e) => { e.preventDefault(); inputRef.current?.blur(); }}>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => change(e.target.value)}
          placeholder={t('search.placeholder')}
          aria-label={t('search.title')}
          autoComplete="off"
          enterKeyHint="search"
        />
      </form>
      <p className="today-note" role="status">
        {failed
          ? t('search.offline')
          : asked && !all
            ? t('search.loading')
            : asked && results.length
              ? t(results.length === 1 ? 'search.one' : 'search.count').replace('{n}', n(results.length))
              : asked
                ? t('search.none')
                : t('search.hint')}
      </p>
      {!asked && (
        <div className="today-actions">
          {t('search.examples').split('|').map((x) => (
            <button key={x} type="button" className="today-alt" onClick={() => change(x)}>{x}</button>
          ))}
        </div>
      )}
      <ul className="search-list">
        {results.map((e) => {
          const text = e[lang];
          const why = reason(text, deferred);
          return (
            <li key={e.path}>
              <Link href={e.path} onClick={() => { if (e.kind === 'concept' || e.kind === 'person') enterLibrary(); }}>
                <span className="search-kind">{t(`search.kind_${e.kind}`)}</span>
                <span className="search-title">{text.title}</span>
                <span className="search-about">{text.about}</span>
                {why && <span className="search-why">{t('search.why')} {why}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
