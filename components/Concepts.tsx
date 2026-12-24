'use client';

import { useState } from 'react';
import { CornerOrn, Glyph, Emblem } from './Ornaments';
import { CONCEPTS as CONCEPTS_EN, CONCEPT_DOMAINS, type Concept } from '@/lib/concepts-data';
import { CONCEPTS as CONCEPTS_MR } from '@/lib/concepts-data_mr';
import { useLanguage } from '@/lib/LanguageContext';
import { useOpenFromLink } from '@/lib/useOpenFromLink';
import ConceptModal from './ConceptModal';

interface DomainMeta {
  id: Concept['domain'];
  label: string;
  deva: string;
  gloss: string;
  glossDeva: string;
}

const DOMAINS_META: DomainMeta[] = [
  {
    id: 'order',
    label: 'Cosmic & metaphysical order',
    deva: 'वैश्विक व तात्त्विक व्यवस्था',
    gloss: 'The structure of reality — from the cosmic order of ṛta to the ultimate ground of Brahman and the self.',
    glossDeva: 'जग कोणत्या नियमाने चालते आणि त्याच्या मुळाशी काय आहे, याचा विचार. त्यात ऋत, सत्य, ब्रह्म आणि आत्मा येतात.',
  },
  {
    id: 'ethics',
    label: 'Action, ethics & society',
    deva: 'कर्म, नीती व समाज',
    gloss: 'How one ought to live — duty, the law of action, and the balanced aims of a human life.',
    glossDeva: 'माणसाने कसे जगावे याचा विचार. त्यात कर्तव्य, कर्माचा नियम आणि आयुष्याची चार उद्दिष्टे येतात.',
  },
  {
    id: 'liberation',
    label: 'Bondage & liberation',
    deva: 'बंधन व मुक्ती',
    gloss: 'The cycle of rebirth and the disciplines by which it is brought to an end.',
    glossDeva: 'जन्म आणि मृत्यूचे चक्र कसे चालते, आणि त्यातून सुटण्याचे कोणते मार्ग सांगितले आहेत.',
  },
  {
    id: 'mind',
    label: 'Mind, matter & cosmos',
    deva: 'मन, द्रव्य व विश्व',
    gloss: 'The analysis of nature — consciousness and matter, the three strands, the elements, and cyclic time.',
    glossDeva: 'निसर्ग कशाचा बनला आहे याचा विचार. त्यात जाणीव आणि जड वस्तू, तीन गुण, पाच भूते आणि फिरत राहणारा काळ येतात.',
  },
  {
    id: 'knowledge',
    label: 'Knowledge & epistemology',
    deva: 'ज्ञान व ज्ञानमीमांसा',
    gloss: 'How we know what we know — the valid means of knowledge shared across the schools.',
    glossDeva: 'एखादी गोष्ट खरी आहे हे आपल्याला कसे कळते, आणि कोणत्या साधनांवर विश्वास ठेवावा, याचा विचार.',
  },
  {
    id: 'heterodox',
    label: 'Heterodox concepts — Bauddha & Jaina',
    deva: 'नास्तिक संकल्पना — बौद्ध व जैन',
    gloss: 'Ideas from the schools that stand outside Vedic authority — suffering, no-self, emptiness, non-harm.',
    glossDeva: 'वेदांना अंतिम पुरावा न मानणाऱ्या बौद्ध आणि जैन परंपरांच्या कल्पना. त्यात दुःख, अनात्म, शून्यता आणि अहिंसा येतात.',
  },
  {
    id: 'aesthetics',
    label: 'Aesthetics & language',
    deva: 'सौंदर्यशास्त्र व भाषा',
    gloss: 'The theory of art and meaning — aesthetic flavour and the power of poetic suggestion.',
    glossDeva: 'कलेतून आनंद कसा मिळतो, आणि कविता न सांगता बरेच काही कसे सुचवते, याचा विचार.',
  },
];

function DomainHeader({ domain, lang }: { domain: DomainMeta; lang: string }) {
  const gloss = lang === 'mr' ? domain.glossDeva : domain.gloss;

  return (
    <div className="era-banner" aria-label={domain.label}>
      <Emblem name={domain.id} className="era-banner-emblem" size={92} />
      <div className="era-banner-row">
        <Emblem name={domain.id} className="era-banner-mark" size={30} />
        <h3 className="era-banner-title">
          {lang === 'mr' ? (
            <span className="deva-only">{domain.deva}</span>
          ) : (
            <>
              <span>{domain.label}</span>
              <span className="era-banner-sep">·</span>
              <span className="deva-only">{domain.deva}</span>
            </>
          )}
        </h3>
      </div>
      <p className="era-banner-gloss">{gloss}</p>
    </div>
  );
}

function ConceptCard({
  c,
  lang,
  onOpen,
}: {
  c: Concept;
  lang: string;
  onOpen: (c: Concept) => void;
}) {
  return (
    <button
      type="button"
      className="person is-link"
      onClick={() => onOpen(c)}
    >
      <CornerOrn className="tl" />
      <CornerOrn className="tr" />
      <CornerOrn className="bl" />
      <CornerOrn className="br" />

      <div className="person-row">
        <span className="person-seal" aria-hidden>
          <Emblem name={c.domain} size={26} />
        </span>
        <div className="person-id">
          <span className="person-dates">{c.gloss}</span>
          {lang === 'mr' ? (
            <h4 className="person-name deva-only">{c.name}</h4>
          ) : (
            <>
              <h4 className="person-name">{c.name}</h4>
              {c.name !== c.deva && (
                <div className="person-deva deva-only">{c.deva}</div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="person-tradition">{c.source}</div>
      <p className="person-blurb">{c.blurb}</p>

      <div className="person-works">
        {c.tags.map((w) => (
          <span key={w} className="person-work">{w}</span>
        ))}
      </div>
    </button>
  );
}

export default function Concepts() {
  const { lang, t } = useLanguage();
  const CONCEPTS = lang === 'mr' ? CONCEPTS_MR : CONCEPTS_EN;
  const total = CONCEPTS.length;
  const [selected, setSelected] = useState<Concept | null>(null);
  useOpenFromLink('concepts', CONCEPTS, setSelected);
  // Looked up again so that an open card follows a change of language.
  const shown = selected && (CONCEPTS.find((c) => c.id === selected.id) ?? selected);

  return (
    <section id="concepts" className="frame">
      <div className="shell">
        <div className="frame-hd">
          <div className="title-block">
            <div className="eyebrow"><Glyph /> {t('concepts.eyebrow')}</div>
            <h2>{t('concepts.title')}</h2>
          </div>
          <div className="meta">
            {t('concepts.meta').replace('{count}', total.toString())}
          </div>
        </div>

        <p className="contrib-prompt">{t('concepts.prompt')}</p>

        {CONCEPT_DOMAINS.map((domainId) => {
          const domain = DOMAINS_META.find((d) => d.id === domainId);
          if (!domain) return null;
          const items = CONCEPTS.filter((c) => c.domain === domainId);
          if (items.length === 0) return null;

          return (
            <div
              key={domainId}
              style={{ marginTop: '2.5rem', '--accent': `var(--ac-${domainId})` } as React.CSSProperties}
            >
              <DomainHeader domain={domain} lang={lang} />
              <div className="people">
                {items.map((c) => (
                  <ConceptCard key={c.id} c={c} lang={lang} onOpen={setSelected} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <ConceptModal concept={shown} onClose={() => setSelected(null)} />
    </section>
  );
}
