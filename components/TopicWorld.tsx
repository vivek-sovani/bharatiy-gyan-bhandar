'use client';

import type { ReactNode } from 'react';
import { Glyph } from './Ornaments';
import PagePictures from './PagePictures';
import InfluenceLotus, { EvidenceTag } from './InfluenceLotus';
import { STORY_FIGURES } from './figures/StoryFigures';
import type { TopicContext } from '@/lib/topic-context';
import { useLanguage } from '@/lib/LanguageContext';

function Heading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="tw-hd">
      <div className="eyebrow"><Glyph /> {eyebrow}</div>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

export default function TopicWorld({
  ctx,
  glance,
  source,
  working,
  workingLabel,
}: {
  ctx: TopicContext;
  glance?: ReactNode;
  source: ReactNode;
  working: ReactNode;
  workingLabel: string;
}) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [from, to] = ctx.timeline.range;
  const at = (year: number) => ((year - from) / (to - from)) * 100;

  const links = [
    ['story', mr ? 'गोष्ट' : 'Story'],
    ['influences', mr ? 'प्रभाव' : 'Influences'],
    ['details', workingLabel],
    ['timeline', mr ? 'कालरेषा' : 'Timeline'],
    ['questions', mr ? 'प्रश्न' : 'Questions'],
    ['sources', mr ? 'ग्रंथ व संदर्भ' : 'Texts & sources'],
  ];

  return (
    <>
      <section className="frame tw-top">
        <div className="shell">
          <nav className="tw-jump" aria-label={mr ? 'या पानावर' : 'On this page'}>
            {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          {ctx.intro && (
            <div className="tw-intro">
              <h2>{ctx.intro.title}</h2>
              {ctx.intro.paras.map((p) => <p key={p}>{p}</p>)}
            </div>
          )}
          <p className="tw-hook">{ctx.hook}</p>
          {glance}
        </div>
      </section>

      <section id="story" className="frame tw-anchor">
        <div className="shell">
          <Heading eyebrow={mr ? 'गोष्ट' : 'The story'} title={mr ? 'चार टप्प्यांत' : 'In four steps'} />
          <ol className="tw-story">
            {ctx.story.map((s) => {
              const Figure = STORY_FIGURES[s.figure];
              return (
                <li key={s.figure}>
                  <div className="tw-story-fig"><Figure /></div>
                  <div>
                    <div className="eyebrow">{s.label}</div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <PagePictures rest />
        </div>
      </section>

      <section id="influences" className="frame tw-deep tw-anchor">
        <div className="shell">
          <Heading
            eyebrow={mr ? 'पार्श्वभूमी' : 'The world behind it'}
            title={mr ? 'हे तेव्हाच आणि तिथेच का घडले?' : 'Why then, and why there?'}
            note={ctx.intro ? (mr
              ? 'कोणतीही गोष्ट एकटी घडत नाही. त्या काळचे राज्य, पैसा, समाज, ज्ञान, श्रद्धा आणि भूगोल यांचा तिच्यावर परिणाम होतो. पाकळी जितकी लांब, तितका तो प्रभाव मोठा, असे आम्हांला वाटते. खाली प्रत्येक प्रभावाची माहिती सलग दिली आहे. जिथे खात्रीचा पुरावा नाही, तिथे तसे स्पष्ट म्हटले आहे.'
              : 'Nothing comes about on its own. Government, money, society, knowledge, faith and geography all leave their mark. The longer the petal, the stronger we judge that influence to be. Each one is explained in full below, and where the evidence is uncertain, the text says so.') : mr
              ? 'पाकळी जितकी लांब, तितका त्या गोष्टीचा प्रभाव मोठा. ही लांबी मोजून काढलेली नाही, आमच्या अंदाजाने ठरवली आहे. कोणते विधान कितपत पक्के आहे, ते सोबतच्या खुणेवरून कळेल.'
              : 'The longer the petal, the stronger the influence. Lengths are our editorial judgement, not a measurement. The tag on each statement shows how well it is supported.'}
          />
          <InfluenceLotus forces={ctx.forces} />

          {ctx.chain.text && (
            <div className="tw-sum">
              <h3>{mr ? 'या सगळ्याचा अर्थ काय?' : 'What does it all add up to?'}</h3>
              <p>{ctx.chain.text}</p>
            </div>
          )}
          <div className="tw-chain">
            <div>
              <div className="eyebrow">{mr ? 'परिस्थिती काय होती' : 'What pushed'}</div>
              <ul>{ctx.chain.pressures.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <span className="tw-arrow" aria-hidden="true">→</span>
            <div className="tw-chain-idea">
              <div className="eyebrow">{mr ? 'सुचलेली कल्पना' : 'The idea'}</div>
              <p>{ctx.chain.idea}</p>
            </div>
            <span className="tw-arrow" aria-hidden="true">→</span>
            <div>
              <div className="eyebrow">{mr ? 'काय बदलले' : 'What it changed'}</div>
              <ul>{ctx.chain.changed.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <div id="details" className="tw-anchor">{working}</div>

      <section id="timeline" className="frame tw-anchor">
        <div className="shell">
          <Heading
            eyebrow={mr ? 'कालरेषा' : 'Timeline'}
            title={ctx.timeline.title}
            note={ctx.timeline.note}
          />
          <ol className="tw-lives">
            {ctx.timeline.lives.map((l) => (
              <li key={l.name}>
                <div className="tw-life-txt">
                  <strong>{l.name}</strong> <span>{l.dates}</span>
                  <em>{l.note}</em>
                </div>
                <div className="tw-track" aria-hidden="true">
                  {ctx.timeline.meanwhile.map((m) => (
                    <i key={m.year} style={{ left: `${at(m.year)}%` }} />
                  ))}
                  <b style={{ left: `${at(l.from)}%`, width: `${at(l.to) - at(l.from)}%` }} />
                </div>
              </li>
            ))}
            <li className="tw-marks" aria-hidden="true">
              <div />
              <div className="tw-track">
                {ctx.timeline.meanwhile.map((m, i) => (
                  <span key={m.year} style={{ left: `${at(m.year)}%` }}>{mr ? '१२३४५'[i] : i + 1}</span>
                ))}
              </div>
            </li>
          </ol>
          <ol className="tw-meanwhile">
            {ctx.timeline.meanwhile.map((m, i) => (
              <li key={m.year}>
                <span className="tw-num" aria-hidden="true">{mr ? '१२३४५'[i] : i + 1}</span>
                <span><strong>{m.when}</strong> {m.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="questions" className="frame tw-deep tw-anchor">
        <div className="shell">
          <Heading eyebrow={mr ? 'खरे किती, समज किती?' : 'What is really known'} title={mr ? 'नेहमी पडणारे तीन प्रश्न' : 'Three questions people ask'} />
          <div className="tw-claims">
            {ctx.claims.map((c) => (
              <article key={c.claim}>
                <EvidenceTag value={c.evidence} />
                <h3>{c.claim}</h3>
                <p>{c.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sources" className="frame tw-anchor">
        <div className="shell">
          <Heading eyebrow={mr ? 'ग्रंथ' : 'The texts'} title={mr ? 'मूळ ग्रंथ आणि संदर्भ' : 'Original works and sources'} />
          <div className="tw-refs">
            <dl className="tw-texts">
              {ctx.texts.map((x) => (
                <div key={x.name}>
                  <dt>{x.name} <span>{x.by}</span></dt>
                  <dd>{x.note}</dd>
                </div>
              ))}
            </dl>
            {source}
          </div>
          <h3 className="tw-src-hd">{mr ? 'संदर्भ आणि अधिक वाचनासाठी' : 'Sources and further reading'}</h3>
          <ul className="tw-sources">
            {ctx.sources.map((s) => (
              <li key={s.text}>
                {s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer">{s.text}</a> : s.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
