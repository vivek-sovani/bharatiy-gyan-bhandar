'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import PagePictures from './PagePictures';
import { Glyph } from './Ornaments';
import { useLanguage } from '@/lib/LanguageContext';
import { INTRO as INTRO_EN } from '@/lib/intro-data';
import { INTRO as INTRO_MR } from '@/lib/intro-data_mr';

const toDeva = (n: number) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]);

// "The Living Tree" — the narrative introduction to the knowledge tree.
// Modeled on SectionTabs: one tab per essay section, with a persistent
// conclusion ("four threads") and the "How to explore" guide below the tabs,
// so the takeaway and the navigation help are never hidden behind a tab.

export default function Introduction() {
  const { lang, t } = useLanguage();
  const isMr = lang === 'mr';
  const intro = isMr ? INTRO_MR : INTRO_EN;

  const [active, setActive] = useState(intro.sections[0].id);
  const idx = intro.sections.findIndex((s) => s.id === active);
  const section = intro.sections[idx] ?? intro.sections[0];
  const prevSection = intro.sections[idx - 1];
  const nextSection = intro.sections[idx + 1];
  const navRef = useRef<HTMLElement>(null);

  // Same as SectionTabs: jump back to the top of the tab strip on next/prev
  // so the new part starts from its beginning, not mid-scroll.
  function goTo(id: string) {
    setActive(id);
    navRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section id="introduction" className="frame intro-frame">
      <div className="shell">
        {/* Header — same cadence as About / the Collection */}
        <div className="title-block">
          <div className="eyebrow"><Glyph /> {isMr ? 'प्रस्तावना' : 'The introduction'}</div>
          <h2 className="intro-title">{intro.title}</h2>
          <p className="intro-subtitle">{intro.subtitle}</p>
        </div>

        <div className="intro-lede">
          {intro.lede.map((p, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </div>

        <PagePictures />

        {/* Tab strip — reuses the section-tabs styling */}
        <nav
          ref={navRef}
          className="sec-tabs-nav intro-tabs"
          style={{ gridTemplateColumns: `repeat(${intro.sections.length}, 1fr)` }}
          role="tablist"
          aria-label={intro.eyebrow}
        >
          {intro.sections.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active === s.id}
              className={`sec-tab ${active === s.id ? 'is-active' : ''}`}
              onClick={() => setActive(s.id)}
            >
              <span className="intro-tab-num mono">№ {s.number}</span>
              <span className="en intro-tab-label">{s.tabLabel}</span>
            </button>
          ))}
        </nav>

        {/* Active essay section */}
        <article className="intro-panel" key={section.id}>
          <div className="eyebrow">
            {isMr ? `भाग ${section.number} · एकूण ${toDeva(intro.sections.length)}` : `Part ${section.number} of ${intro.sections.length}`}
          </div>
          <h3 className="intro-panel-title">{section.title}</h3>
          <div className="intro-prose">
            {section.paragraphs.map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
          {section.pullQuote && (
            <blockquote className="intro-quote">{section.pullQuote}</blockquote>
          )}
        </article>

        {(prevSection || nextSection) && (
          <div className="tab-step-nav">
            {prevSection ? (
              <button type="button" className="tab-step-btn tab-step-prev" onClick={() => goTo(prevSection.id)}>
                <span className="tab-step-dir">← {t('tabnav.prev')}</span>
                <span className="tab-step-title">{prevSection.tabLabel}</span>
              </button>
            ) : <span className="tab-step-btn is-empty" aria-hidden />}
            {nextSection ? (
              <button type="button" className="tab-step-btn tab-step-next" onClick={() => goTo(nextSection.id)}>
                <span className="tab-step-dir">{t('tabnav.next')} →</span>
                <span className="tab-step-title">{nextSection.tabLabel}</span>
              </button>
            ) : <span className="tab-step-btn is-empty" aria-hidden />}
          </div>
        )}

        {/* Conclusion — the four threads, always visible */}
        <div className="intro-threads">
          <div className="eyebrow"><Glyph /> {isMr ? 'समारोप' : 'In closing'}</div>
          <h3 className="intro-threads-title">{intro.conclusion.title}</h3>
          <p className="intro-threads-lede">{intro.conclusion.intro}</p>
          <dl className="intro-thread-list">
            {intro.conclusion.threads.map((thread) => (
              <div key={thread.label} className="intro-thread">
                <dt>{thread.label}</dt>
                <dd dangerouslySetInnerHTML={{ __html: thread.text }} />
              </div>
            ))}
          </dl>
          <p className="intro-closing">{intro.closing}</p>
        </div>

        {/* How to explore — moved here from About; the essay's invitation pays
            off in concrete navigation steps. */}
        <div className="about-guide intro-guide">
          <div className="eyebrow"><Glyph /> {intro.guideEyebrow}</div>
          <p className="intro-guide-bridge">{intro.guideBridge}</p>
          <ol className={`about-steps${isMr ? ' about-steps-deva' : ''}`}>
            {isMr ? (
              <>
                <li>
                  रोज एक <Link href="/today/"><strong>महावाक्य</strong></Link> आणि एक <Link href="/today/"><strong>सुभाषित</strong></Link> वाचा. अर्थ हवा असेल, तर{' '}
                  <strong>“विवेचन पाहा”</strong> दाबा. दुसरे हवे असेल, तर <strong>“↻ दुसरे वचन”</strong>.
                </li>
                <li>
                  <Link href="/library/"><strong>संपूर्ण संग्रह</strong></Link> चाळा. वैदिक काळापासून आजपर्यंतचे सगळे २८ विभाग त्यात
                  कालक्रमाने आहेत.
                </li>
                <li>
                  हे ग्रंथ कोणी घडवले? त्या ऋषी, आचार्य आणि संतांना <Link href="/contributors/"><strong>योगदाते</strong></Link> या
                  भागात भेटा.
                </li>
                <li>
                  धर्म, मोक्ष, ऋत अशा काही कल्पना प्रत्येक काळात भेटतात. त्या{' '}
                  <Link href="/concepts/"><strong>मूलसंकल्पना</strong></Link> या भागात समजून घ्या.
                </li>
                <li>
                  शून्य, बीजगणित, ध्यान, शस्त्रक्रिया... आजही उपयोगी पडणाऱ्या ७२ गोष्टी{' '}
                  <Link href="/living-knowledge/"><strong>जिवंत ज्ञान</strong></Link> या भागात आहेत. आधी विषय निवडा, मग हवी ती गोष्ट
                  उघडा.
                </li>
                <li>
                  पहाटेपासून रात्रीपर्यंतचा दिवस कसा असावा, ते <Link href="/lifestyle/"><strong>दिनचर्येत</strong></Link> पाहा.
                </li>
                <li>
                  भाषा (<strong>English / मराठी</strong>) आणि <strong>रंगसंगती</strong> केव्हाही बदलता येते.
                  भाषा वरच्या पट्टीत आणि रंगसंगती पानाच्या तळाशी आहे.
                </li>
              </>
            ) : (
              <>
                <li>
                  Read the day’s <Link href="/today/"><strong>Mahāvākya</strong></Link> and <Link href="/today/"><strong>Subhāṣita</strong></Link>. Tap{' '}
                  <strong>“Show explanation”</strong> for the meaning, or{' '}
                  <strong>“↻ Another verse”</strong> for a new one.
                </li>
                <li>
                  Browse <Link href="/library/"><strong>the full library</strong></Link>: all 28 sections, in order of time, from the
                  Vedas to the modern age.
                </li>
                <li>
                  Meet <Link href="/contributors/"><strong>the Contributors</strong></Link>, the ṛṣis, ācāryas and saints behind the
                  texts.
                </li>
                <li>
                  Follow <Link href="/concepts/"><strong>the Concepts</strong></Link>, ideas such as dharma, mokṣa and ṛta that turn up in
                  every period.
                </li>
                <li>
                  Explore <Link href="/living-knowledge/"><strong>Living Knowledge</strong></Link>: 72 things from this tradition that are
                  still useful today, from zero and algebra to meditation and surgery. Choose a subject,
                  then open whatever interests you.
                </li>
                <li>
                  See how a day can be lived, from dawn to night, in <Link href="/lifestyle/"><strong>Dinacharya</strong></Link>.
                </li>
                <li>
                  Change the language (<strong>English / मराठी</strong>) in the top bar, or the <strong>theme</strong>
                  at the foot of the page, at any time.
                </li>
              </>
            )}
          </ol>
          <div className="intro-handoff">
            {isMr ? (
              <p>
                <strong>निघायचे?</strong> एक <Link href="/journeys/"><strong>वाचन-मार्ग</strong></Link>{' '}
                निवडा. तो तुम्हाला एकेका विषयातून क्रमाने घेऊन जाईल.
              </p>
            ) : (
              <p>
                <strong>Ready?</strong> Choose a{' '}
                <Link href="/journeys/"><strong>reading path</strong></Link>. It will take you from topic
                to topic in order.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
