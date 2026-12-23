'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { SECTIONS as SECTIONS_EN } from '@/lib/data';
import { SECTIONS as SECTIONS_MR } from '@/lib/data_mr';
import { sectionPath } from '@/lib/routes';
import type { SectionDetail, SectionItem } from '@/lib/section-data';
import { SECTION_DETAILS as DETAILS_EN } from '@/lib/section-data';
import { SECTION_DETAILS as DETAILS_MR } from '@/lib/section-data_mr';
import { TOPIC_CONTEXT as CONTEXT_EN } from '@/lib/topic-context';
import { TOPIC_CONTEXT as CONTEXT_MR } from '@/lib/topic-context_mr';
import SectionTabs from './SectionTabs';
import KnownByOneImage from './KnownByOneImage';
import SaintsAtWork from './SaintsAtWork';
import StoneToImage from './StoneToImage';
import AKingsDay from './AKingsDay';
import FourPlacesToAsk from './FourPlacesToAsk';
import WhatTheSeaGaveUp from './WhatTheSeaGaveUp';
import WhoIsTellingThis from './WhoIsTellingThis';
import WhereDoesMeaningLive from './WhereDoesMeaningLive';
import ThreeSayNo from './ThreeSayNo';
import TwoCirclesOneSentence from './TwoCirclesOneSentence';
import OnePotSixQuestions from './OnePotSixQuestions';
import OneCircle from './OneCircle';
import OneVerseOnePicture from './OneVerseOnePicture';
import BetweenTwoArmies from './BetweenTwoArmies';
import TwoShelves from './TwoShelves';
import SitCloser from './SitCloser';
import OldHouse from './OldHouse';
import TempleOfSongs from './TempleOfSongs';
import ThreeAnswers from './ThreeAnswers';
import FourHelpers from './FourHelpers';
import SixLimbs from './SixLimbs';
import WhoAskedFirst from './WhoAskedFirst';
import FiveDoorsteps from './FiveDoorsteps';
import OneSquareFiveSizes from './OneSquareFiveSizes';
import WhichDoor from './WhichDoor';
import PlainToPoem from './PlainToPoem';
import ShrinkingBook from './ShrinkingBook';
import TopicWorld from './TopicWorld';
import UpanishadExplorer from './UpanishadExplorer';
import GenericExplorer from './GenericExplorer';
import SchoolsSection from './SchoolsSection';
import { GuidedDeeper } from './Guided';
import { GENERIC_EXPLORERS } from '@/lib/generic-explorer-data';
import { useLanguage } from '@/lib/LanguageContext';
import { saveScroll, useScrollRestoration } from '@/lib/scroll';

function Crumb({ items }: { items: string[] }) {
  const { t } = useLanguage();
  return (
    <div className="sec-crumb">
      {items.map((it, i) => (
        <span key={i}>
          {i === 0 ? (
            <Link href="/">{t('detail.library')}</Link>
          ) : i < items.length - 1 ? (
            <span>{it}</span>
          ) : (
            <span className="cur">{it}</span>
          )}
          {i < items.length - 1 && <span className="sep">→</span>}
        </span>
      ))}
    </div>
  );
}

function SecHero({ data, id }: { data: SectionDetail; id: string }) {
  const imgPath = `/corpus-${id}.png`;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  return (
    <section className="sec-hero">
      <div className="shell sec-hero-inner">
        <div className="sec-hero-copy">
          <Crumb items={data.crumb} />
          <span className="deva-only">{data.deva}</span>
          <h1>{data.title}</h1>
          <p className="lede">{data.lede}</p>
        </div>
        <div className="sec-hero-img-wrap">
          <img
            src={`${basePath}${imgPath}`}
            alt={data.title}
            fetchPriority="high"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>
      </div>
    </section>
  );
}

function GridLayout({ items, sectionId }: { items: SectionItem[]; sectionId: string }) {
  const isLink =
    sectionId === 'vedangas' ||
    sectionId === 'upanishads' ||
    sectionId === 'lifestyle' ||
    sectionId === 'sciences' ||
    sectionId === 'modern';

  return (
    <div className="sec-grid">
      {items.map((it, i) => {
        const content = (
          <article className={`sec-grid-item ${isLink ? 'is-link' : ''}`}>
            <div className="ord">
              <span>№ {String(i + 1).padStart(2, '0')}</span>
              {isLink && <span className="arrow" style={{ color: 'var(--maroon)' }}>→</span>}
            </div>
            <h3>{it.title}</h3>
            {it.title !== it.deva && <div className="deva-name deva-only">{it.deva}</div>}
            {it.epithet && <div className="epithet">{it.epithet}</div>}
            <p>{it.summary}</p>
            {it.facets && (
              <div className="sec-facets">
                {it.facets.map((f) => (
                  <span key={f} className="facet">{f}</span>
                ))}
              </div>
            )}
            {it.meta && (
              <div className="meta-strip">
                {it.meta.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            )}
          </article>
        );

        if (isLink) {
          return (
            <Link
              key={it.id}
              href={`/${sectionId}/${it.id}/`}
              style={{ display: 'contents', color: 'inherit' }}
              onClick={() => saveScroll(`section:${sectionId}`)}
            >
              {content}
            </Link>
          );
        }

        return <div key={it.id} style={{ display: 'contents' }}>{content}</div>;
      })}
    </div>
  );
}

function PrimerLayout() {
  const { lang } = useLanguage();
  return (
    <>
      <div className="primer-grid">
        {lang === 'mr' ? (
          <div className="primer-col">
            <div className="marker">श्</div>
            <span className="deva-only">श्रुति</span>
            <h2>श्रुती</h2>
            <div className="gloss">“जे ऐकले गेले”</div>
            <p>ऋषींना खोल ध्यानात जे ऐकू आले, ते. परंपरेनुसार त्याला कोणी लेखक नाही, ते <em>अपौरुषेय</em> आहे. म्हणूनच शेवटचा शब्द त्याचा.</p>
            <ul>
              <li><b>चार वेद</b>: ऋग्वेद, यजुर्वेद, सामवेद, अथर्ववेद. प्रत्येकात संहिता, ब्राह्मणे आणि आरण्यके.</li>
              <li><b>मुख्य उपनिषदे</b>: वेदांच्या शेवटी येणारे संवाद.</li>
              <li><b>अधिकार</b>: सर्वांत वरचा. दुसऱ्या कशाशी विरोध आला, तर श्रुतीचेच मानायचे.</li>
            </ul>
          </div>
        ) : (
          <div className="primer-col">
            <div className="marker">श्</div>
            <span className="deva-only">श्रुति</span>
            <h2>Śruti</h2>
            <div className="gloss">“That which was heard”</div>
            <p>The eternal body of knowledge that the ṛṣis received in deep contemplation — held by tradition to be <em>apauruṣeya</em>, unauthored, eternally co-present with reality and merely received by ṛṣis. Receives the highest canonical authority.</p>
            <ul>
              <li><b>The four Vedas</b> — Ṛg, Yajur, Sāma, Atharva, including their Saṃhitā, Brāhmaṇa and Āraṇyaka strata.</li>
              <li><b>The principal Upaniṣads</b> — closing dialogues of each Veda.</li>
              <li><b>Authority</b> — final. Where śruti and any other source disagree, śruti wins.</li>
            </ul>
          </div>
        )}

        {lang === 'mr' ? (
          <div className="primer-col">
            <div className="marker">स्म्</div>
            <span className="deva-only">स्मृति</span>
            <h2>स्मृती</h2>
            <div className="gloss">“जे आठवले गेले”</div>
            <p>श्रुतीच्या आधाराने माणसांनी रचलेले ग्रंथ. रोजच्या जगण्याला लागणारे सगळे इथे येते: व्याकरण, वैद्यक, महाकाव्ये, आचार आणि तत्त्वज्ञान.</p>
            <ul>
              <li><b>सहा वेदांगे</b>: शिक्षा, कल्प, व्याकरण, निरुक्त, छंद, ज्योतिष.</li>
              <li><b>चार उपवेद</b>: आयुर्वेद, धनुर्वेद, गांधर्ववेद, स्थापत्यवेद.</li>
              <li><b>बाकीचे ग्रंथ</b>: इतिहास, पुराणे, दर्शनांची सूत्रे आणि धर्मशास्त्रे.</li>
              <li><b>अधिकार</b>: श्रुतीच्या खालोखाल. श्रुतीशी विरोध नसेल, तोवर मान्य.</li>
            </ul>
          </div>
        ) : (
          <div className="primer-col">
            <div className="marker">स्म्</div>
            <span className="deva-only">स्मृति</span>
            <h2>Smṛti</h2>
            <div className="gloss">“That which is remembered”</div>
            <p>Composed by named authors, drawing on and applying śruti. Includes everything that organises the practical life of the tradition — its grammar, its medicine, its epics, its codes of conduct, its philosophy.</p>
            <ul>
              <li><b>The six Vedāṅgas</b> — phonetics, ritual, grammar, etymology, prosody, astronomy.</li>
              <li><b>The four Upavedas</b> — Āyurveda, Dhanurveda, Gāndharvaveda, Sthāpatyaveda.</li>
              <li><b>Itihāsa, Purāṇas, Darśana-sūtras, Dharma-śāstras</b> — the rest of the canon.</li>
              <li><b>Authority</b> — derived. Holds, except where contradicted by śruti.</li>
            </ul>
          </div>
        )}
      </div>

      <div className="primer-table">
        {lang === 'mr' ? (
          <>
            <div className="row"><div>परंपरा काय म्हणते?</div><div>श्रुती</div><div>स्मृती</div></div>
            <div className="row"><div>स्वरूप</div><div>लेखक नाही · कायमची</div><div>माणसांनी रचलेली · त्या त्या काळाची</div></div>
            <div className="row"><div>शब्दाचा अर्थ</div><div className="with-de"><span>“जे ऐकले गेले”</span><span className="deva">श्रुति</span></div><div className="with-de"><span>“जे आठवले गेले”</span><span className="deva">स्मृति</span></div></div>
            <div className="row"><div>कोणते ग्रंथ?</div><div>४ वेद · १० (१०८) उपनिषदे</div><div>वेदांगे · उपवेद · इतिहास · पुराणे · दर्शने · धर्मशास्त्रे</div></div>
            <div className="row"><div>अधिकार</div><div>सर्वांत वरचा</div><div>श्रुतीवर अवलंबून</div></div>
            <div className="row"><div>मतभेद झाला, तर</div><div>हिचेच मानायचे</div><div>माघार घेते</div></div>
            <div className="row"><div>कशी जपली?</div><div>ऐकून आणि म्हणून</div><div>लिहून, वाचून, नकला करून</div></div>
          </>
        ) : (
          <>
            <div className="row"><div>Tradition cites itself</div><div>Śruti</div><div>Smṛti</div></div>
            <div className="row"><div>Status</div><div>Unauthored · eternal</div><div>Human authorship · datable</div></div>
            <div className="row"><div>Sanskrit name</div><div className="with-de"><span>“That which is heard”</span><span className="deva">श्रुति</span></div><div className="with-de"><span>“That which is remembered”</span><span className="deva">स्मृति</span></div></div>
            <div className="row"><div>Comprises</div><div>4 Vedas · 10 (108) Upaniṣads</div><div>Vedāṅgas · Upavedas · Itihāsa · Purāṇas · Darśanas · Dharma-śāstras</div></div>
            <div className="row"><div>Authority</div><div>Final (apauruṣeya)</div><div>Derived (pauruṣeya)</div></div>
            <div className="row"><div>On disagreement</div><div>Takes precedence</div><div>Gives way</div></div>
            <div className="row"><div>Mode</div><div>Recited, preserved by ear</div><div>Read, composed, copied</div></div>
          </>
        )}
      </div>
    </>
  );
}

function SeeAlso({ currentId }: { currentId: string }) {
  const { lang, t } = useLanguage();
  const SECTIONS = lang === 'mr' ? SECTIONS_MR : SECTIONS_EN;
  const others = SECTIONS.filter((s) => s.id !== currentId).slice(0, 6);

  return (
    <section className="see-also">
      <div className="shell">
        <h4>{t('detail.continue')}</h4>
        <div className="see-grid">
          {others.map((s) => (
            <Link key={s.id} className="see-link" href={sectionPath(s)}>
              <span>
                <span className="ttl">{s.title}</span>
                <br />
                <span className="ttl-de deva-only">{s.deva}</span>
              </span>
              <span className="arrow">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const SECTION_GLANCES: Record<string, ReactNode> = {
  kamashastra: <ShrinkingBook />,
  kavya: <PlainToPoem />,
  'kavya-poets': <KnownByOneImage />,
  bhakti: <SaintsAtWork />,
  agamas: <StoneToImage />,
  arthashastra: <AKingsDay />,
  dharmashastra: <FourPlacesToAsk />,
  puranas: <WhatTheSeaGaveUp />,
  itihasa: <WhoIsTellingThis />,
  'language-philosophy': <WhereDoesMeaningLive />,
  'nastika-darshanas': <ThreeSayNo />,
  'vedanta-schools': <TwoCirclesOneSentence />,
  darshanas: <OnePotSixQuestions />,
  lifestyle: <OneCircle />,
  subhashita: <OneVerseOnePicture />,
  gita: <BetweenTwoArmies />,
  'shruti-smriti': <TwoShelves />,
  upanishads: <SitCloser />,
  modern: <OldHouse />,
  'marathi-sants': <TempleOfSongs />,
  parallel: <ThreeAnswers />,
  upavedas: <FourHelpers />,
  vedangas: <SixLimbs />,
  sciences: <WhoAskedFirst />,
  rangoli: <FiveDoorsteps />,
  yantra: <OneSquareFiveSizes />,
  'tantra-texts': <WhichDoor />,
};

const SECTION_LABELS: Record<string, { en: string; mr: string }> = {
  kamashastra: { en: 'Main texts', mr: 'मुख्य ग्रंथ' },
  kavya: { en: 'Four forms', mr: 'चार प्रकार' },
  'kavya-poets': { en: 'The poets', mr: 'कवी' },
  bhakti: { en: 'Four streams', mr: 'चार प्रवाह' },
  agamas: { en: 'Three streams', mr: 'तीन प्रवाह' },
  arthashastra: { en: 'Sixteen parts', mr: 'सोळा भाग' },
  dharmashastra: { en: 'How do I know?', mr: 'कसे कळायचे?' },
  puranas: { en: 'One story, right away', mr: 'आधी एक गोष्ट' },
  itihasa: { en: 'Stories within stories', mr: 'गोष्टीत गोष्ट' },
  'language-philosophy': { en: 'A small puzzle', mr: 'एक छोटे कोडे' },
  'nastika-darshanas': { en: 'Three schools', mr: 'तीन दर्शने' },
  'vedanta-schools': { en: 'Five teachers', mr: 'पाच आचार्य' },
  darshanas: { en: 'Six schools', mr: 'सहा दर्शने' },
  lifestyle: { en: 'Four rhythms', mr: 'चार ताल' },
  subhashita: { en: 'Four collections', mr: 'चार संग्रह' },
  gita: { en: 'Four gateways', mr: 'चार वाटा' },
  'shruti-smriti': { en: 'Side by side', mr: 'शेजारी शेजारी' },
  upanishads: { en: 'Ten Upaniṣads', mr: 'दहा उपनिषदे' },
  modern: { en: 'An old house', mr: 'एक जुना वाडा' },
  'marathi-sants': { en: 'A temple of songs', mr: 'अभंगांचे मंदिर' },
  parallel: { en: 'Three answers', mr: 'तीन उत्तरे' },
  upavedas: { en: 'Who helps?', mr: 'कोण मदत करेल?' },
  vedangas: { en: 'Six limbs', mr: 'सहा अंगे' },
  sciences: { en: 'Who asked first?', mr: 'प्रश्न कोणाचा?' },
  rangoli: { en: 'Five hands and one doorstep', mr: 'पाच हात, एक उंबरठा' },
  yantra: { en: 'Six diagrams', mr: 'सहा आकृत्या' },
  'tantra-texts': { en: 'Six books', mr: 'सहा ग्रंथ' },
};

export default function SectionDetailView({ id, data: fallbackData }: { id: string; data: SectionDetail }) {
  const { lang } = useLanguage();
  const data = lang === 'mr' ? DETAILS_MR[id] : DETAILS_EN[id];
  const finalData = data || fallbackData;

  const context = (lang === 'mr' ? CONTEXT_MR : CONTEXT_EN)[id];

  // Restore scroll position if the user is returning from a detail page
  useScrollRestoration(`section:${id}`);

  return (
    <>
      <SecHero data={finalData} id={id} />

      {context ? (
        <>
          <TopicWorld
            ctx={context}
            glance={SECTION_GLANCES[id]}
            source={null}
            workingLabel={(SECTION_LABELS[id] ?? SECTION_LABELS.kamashastra)[lang]}
            working={id === 'upanishads' ? <UpanishadExplorer /> : (
              <>
              <section className="frame">
                <div className="shell">
                  {finalData.items ? <SectionTabs items={finalData.items} sectionId={id} /> : <PrimerLayout />}
                </div>
              </section>
              {id === 'darshanas' && <SchoolsSection />}
              </>
            )}
          />
          <SeeAlso currentId={id} />
        </>
      ) : (
        <>
          {id === 'upanishads' && <UpanishadExplorer />}
          {GENERIC_EXPLORERS[id] && <GenericExplorer sectionId={id} />}
          {id === 'darshanas' && <SchoolsSection />}

          {finalData.layout === 'primer' ? (
            <section className="frame">
              <div className="shell"><PrimerLayout /></div>
            </section>
          ) : (
            <GuidedDeeper>
              <section className="frame">
                <div className="shell">
                  {finalData.layout === 'tabs' && finalData.items && <SectionTabs items={finalData.items} sectionId={id} />}
                  {finalData.layout === 'grid' && finalData.items && <GridLayout items={finalData.items} sectionId={id} />}
                </div>
              </section>
            </GuidedDeeper>
          )}

          <SeeAlso currentId={id} />
        </>
      )}
    </>
  );
}
