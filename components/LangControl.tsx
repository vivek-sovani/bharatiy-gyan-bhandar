'use client';

import { useLanguage } from '@/lib/LanguageContext';

export default function LangControl() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="prefs" role="group" aria-label="Language preferences">
      <div className="pref-group">
        <button
          type="button"
          className="pref-btn" lang="en" aria-label="English"
          aria-pressed={lang === 'en'}
          onClick={() => setLang('en')}
          style={{ letterSpacing: '0.08em', fontSize: '11px', fontWeight: 600 }}
        >
          EN
        </button>
        <button
          type="button"
          className="pref-btn pref-deva" lang="mr"
          aria-pressed={lang === 'mr'}
          onClick={() => setLang('mr')}
          style={{ fontSize: '13px' }}
        >
          मराठी
        </button>
      </div>
    </div>
  );
}
